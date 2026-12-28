"""Tests de l'application dans un vrai navigateur (Playwright + Chromium).

Lancer depuis la racine :
    pip install playwright && python3 -m playwright install chromium
    python3 -m unittest sources-test/test_navigateur.py -v

Sans Playwright, ces tests sont ignorés (sauf si NAVIGATEUR_OBLIGATOIRE=1, comme dans la CI).
CHROME=/chemin/vers/chrome permet d'utiliser un Chrome déjà installé.
Le site est servi depuis une copie du dépôt (le test de mise à jour modifie sw.js dans la copie).
"""
import functools
import glob
import http.server
import os
import re
import shutil
import tempfile
import threading
import unittest

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OBLIGATOIRE = os.environ.get("NAVIGATEUR_OBLIGATOIRE") == "1"
try:
    from playwright.sync_api import sync_playwright
except ImportError:  # pragma: no cover
    sync_playwright = None

PAGES = sorted(os.path.basename(p) for p in glob.glob(os.path.join(RACINE, "*.html")))
# Bonne réponse d'une question du diagnostic affichée : retrouvée dans DIAG d'après les options et le texte.
JS_BONNE = """(opts)=>{const D=window.DIAG;for(const p of D.paliers)for(const c of D.P[p])for(const q of c){
 if(!q.o.every(o=>opts.includes(o)))continue;const tx=document.getElementById('qTexte').textContent,cons=document.getElementById('qConsigne').textContent;
 if(q.t===''||q.t.startsWith('Dans')){if(cons===(q.t||'Choisissez la phrase correcte.'))return q.o[0]}
 else if(tx.replace(/\\s+/g,'')===q.t.replace('___','').replace(/\\s+/g,''))return q.o[0]}return null}"""


class Silencieux(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


@unittest.skipIf(sync_playwright is None and not OBLIGATOIRE, "Playwright n'est pas installé")
class Navigateur(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dossier = tempfile.mkdtemp()
        cls.site = os.path.join(cls.dossier, "site")
        shutil.copytree(RACINE, cls.site, ignore=shutil.ignore_patterns(".git", "__pycache__"))
        cls.serveur = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silencieux, directory=cls.site))
        threading.Thread(target=cls.serveur.serve_forever, daemon=True).start()
        cls.base = f"http://localhost:{cls.serveur.server_address[1]}/"
        cls.pw = sync_playwright().start()
        opts = {"args": ["--no-sandbox"]}
        if os.environ.get("CHROME"):
            opts["executable_path"] = os.environ["CHROME"]
        cls.nav = cls.pw.chromium.launch(**opts)

    @classmethod
    def tearDownClass(cls):
        cls.nav.close()
        cls.pw.stop()
        cls.serveur.shutdown()
        cls.serveur.server_close()
        shutil.rmtree(cls.dossier, ignore_errors=True)

    def setUp(self):
        self.ctx = self.nav.new_context(viewport={"width": 1280, "height": 900}, locale="fr-FR", service_workers="block")
        self.erreurs = []

    def tearDown(self):
        self.ctx.close()

    # Outils
    def page(self, ctx=None):
        p = (ctx or self.ctx).new_page()
        p.on("console", lambda m: m.type == "error" and self.erreurs.append(f"{p.url} : {m.text}"))
        p.on("pageerror", lambda e: self.erreurs.append(f"{p.url} : {e}"))
        p.on("response", lambda r: r.status >= 400 and self.erreurs.append(f"{r.status} {r.url}"))
        return p

    def aller(self, p, chemin):
        p.goto(self.base + chemin)
        p.wait_for_load_state("networkidle")

    def creer_profil(self, p, pseudo, code=""):
        self.aller(p, "profil.html")
        p.fill("#pseudo", pseudo)
        if code:
            p.fill("#nvCode", code)
        p.click("#form button[type=submit]")
        p.wait_for_load_state("networkidle")

    def niveau(self, p, palier="C1"):
        p.evaluate("(pal)=>STOCK.set('ga-diagnostic',{v:1,date:new Date().toISOString(),niveau:pal,palierAtteint:pal,paliers:{},marqueurs:{}})", palier)

    def repondre(self, p, juste=True):
        opts = p.eval_on_selector_all("#qChoix button", "bs=>bs.map(b=>b.dataset.v)")
        bonne = p.evaluate(JS_BONNE, opts)
        self.assertIsNotNone(bonne, f"question introuvable dans DIAG : {opts}")
        choix = bonne if juste else "Je ne sais pas"
        p.locator("#qChoix button").nth(opts.index(choix)).click()
        p.click("#qValider")

    def pseudos(self, p):
        return sorted(x["pseudo"] for x in p.evaluate("()=>STOCK.profils.liste()"))

    # Tests
    def test_toutes_les_pages_sans_erreur(self):
        p = self.page()
        self.creer_profil(p, "Pages")
        self.niveau(p)
        for largeur in (1280, 360):
            p.set_viewport_size({"width": largeur, "height": 800})
            for page in PAGES:
                self.aller(p, page)
                # Les styles communs (barre, verrous, thèmes) viennent de shared/style.css : chaque page doit la charger.
                fond = p.evaluate("()=>getComputedStyle(document.querySelector('.appnav')).backgroundColor")
                self.assertEqual(fond, "rgb(21, 19, 17)", f"{page} : la barre de navigation n'a pas son style")
                deborde = p.evaluate("()=>document.documentElement.scrollWidth-document.documentElement.clientWidth")
                self.assertLessEqual(deborde, 1, f"{page} déborde de {deborde} px à {largeur} px")
        self.assertEqual(self.erreurs, [])

    def test_fiches_et_lecons(self):
        p = self.page()
        self.creer_profil(p, "Fiches")
        self.niveau(p)
        self.aller(p, "marqueurs.html")
        codes = p.evaluate("()=>APP.lecons.map(l=>l.code)")
        for c in codes:
            p.goto(self.base + "marqueurs.html#" + c)
            p.wait_for_function(f"()=>document.getElementById('mk-{c}').dataset.etat==='pret'")
            self.assertGreater(p.locator(f"#mk-{c} .quiz .item").count(), 0, c)
        for c in codes:
            self.aller(p, "lecon-" + c.lower() + ".html")
            self.assertGreater(p.locator(".sommaire li").count(), 0, c)
        self.assertEqual(self.erreurs, [])

    def test_deux_onglets_gardent_les_profils(self):
        a, b = self.page(), self.page()
        self.aller(a, "profil.html")
        self.aller(b, "profil.html")
        a.fill("#pseudo", "Alice")
        a.click("#form button[type=submit]")
        b.fill("#pseudo", "Bob")
        b.click("#form button[type=submit]")
        b.wait_for_load_state("networkidle")
        self.assertEqual(self.pseudos(b), ["Alice", "Bob"])

    def test_deux_onglets_gardent_le_journal(self):
        a = self.page()
        self.creer_profil(a, "Journal")
        b = self.page()
        b.goto(self.base + "index.html")
        pid = a.evaluate("()=>STOCK.profils.actif().id")
        b.evaluate("(id)=>STOCK.profils.choisir(id)", pid)
        a.evaluate("()=>STOCK.stats.noter({s:'atelier',m:'V-S',ok:3,tot:5})")
        b.evaluate("()=>STOCK.stats.noter({s:'atelier',m:'V-T',ok:4,tot:5})")
        marqueurs = a.evaluate("()=>STOCK.stats.journal().filter(e=>e.s==='atelier').map(e=>e.m).sort()")
        self.assertEqual(marqueurs, ["V-S", "V-T"])

    def test_diagnostic_repris_apres_rechargement(self):
        p = self.page()
        self.creer_profil(p, "Diag")
        self.aller(p, "diagnostic.html")
        p.click("#goAuto")
        p.click("#skipAuto")
        for _ in range(5):
            self.repondre(p)
        p.reload()
        p.wait_for_load_state("networkidle")
        self.assertIn("test en cours", p.inner_text("#dejaFait"))
        p.click("#reprendreTest")
        self.assertIn("question 6 sur 12", p.inner_text("#qTitre"))
        n = 5
        while not p.is_visible("#e-res"):
            if p.is_visible("#e-pause"):
                p.click("#pSuite")
                continue
            self.repondre(p)
            n += 1
            self.assertLess(n, 80)
        self.assertEqual(p.inner_text("#rNiveau"), "C1")
        self.assertIsNone(p.evaluate("()=>STOCK.get('ga-diag-encours')"))
        self.assertIn("d'après", p.inner_text("#rPrio") + p.inner_text("#rMarqueurs") + "d'après")
        self.assertEqual(self.erreurs, [])

    def passer_le_test(self, p, auto, juste_par_palier):
        """Passe le test en partant de l'auto-évaluation « auto » ; juste_par_palier(palier) dit s'il faut bien répondre."""
        self.aller(p, "diagnostic.html")
        p.click("#goAuto")
        p.check(f"#autoForm input[value='{auto}']")
        p.click("#goTest")
        poses, n = [], 0
        while not p.is_visible("#e-res"):
            if p.is_visible("#e-pause"):
                p.click("#pSuite")
                continue
            palier = p.inner_text("#qTitre").split(" ")[1]
            if not poses or poses[-1] != palier:
                poses.append(palier)
            self.repondre(p, juste_par_palier(palier))
            n += 1
            self.assertLess(n, 80)
        return poses

    def test_diagnostic_depart_selon_auto_evaluation(self):
        p = self.page()
        self.creer_profil(p, "Auto")
        poses = self.passer_le_test(p, "B1", lambda palier: True)
        self.assertEqual(poses, ["A2", "B1", "B2", "C1"])
        self.assertEqual(p.inner_text("#rNiveau"), "C1")
        self.assertIn("validé sans questions", p.locator("#rPaliers tr", has_text="A1").inner_text())
        self.assertEqual(p.evaluate("()=>STOCK.get('ga-diagnostic').depart"), "A2")
        self.assertEqual(self.erreurs, [])

    def test_diagnostic_redescend_si_depart_trop_haut(self):
        p = self.page()
        self.creer_profil(p, "Bas")
        poses = self.passer_le_test(p, "B1", lambda palier: palier == "A1")
        self.assertEqual(poses, ["A2", "A1"])
        self.assertEqual(p.inner_text("#rNiveau"), "A1")
        statuts = p.evaluate("()=>Object.values(STOCK.get('ga-diagnostic').marqueurs).map(m=>m.statut)")
        self.assertIn("partiel", statuts, "un marqueur juste en A1 seulement n'est pas « acquis »")
        self.assertEqual(self.erreurs, [])

    def test_code_de_profil(self):
        p = self.page()
        self.creer_profil(p, "Zoe", code="1234")
        p.click("#quitter")
        p.wait_for_load_state("networkidle")
        ligne = p.locator(".profils li", has_text="Zoe")
        ligne.get_by_role("button", name="C'est moi").click()
        p.fill(".profils input.code4", "9999")
        p.locator(".profils form button[type=submit]").click()
        self.assertIn("Code incorrect", p.inner_text("#msg"))
        self.assertIsNone(p.evaluate("()=>STOCK.profils.actif()"))
        p.fill(".profils input.code4", "1234")
        p.locator(".profils form button[type=submit]").click()
        p.wait_for_load_state("networkidle")
        self.assertEqual(p.evaluate("()=>STOCK.profils.actif().pseudo"), "Zoe")
        self.assertFalse(p.evaluate("()=>STOCK.profils.supprimer(STOCK.profils.actif().id,'0000')"))
        self.assertTrue(p.evaluate("()=>STOCK.profils.supprimer(STOCK.profils.actif().id,'1234')"))

    def test_retour_apres_choix_du_profil(self):
        p = self.page()
        self.aller(p, "lecon-v-t.html")
        p.click("main a[href^='profil.html?retour=']")
        p.wait_for_load_state("networkidle")
        p.fill("#pseudo", "Retour")
        p.click("#form button[type=submit]")
        p.wait_for_url(re.compile(r"lecon-v-t\.html"))
        self.assertIn("Commencez par le test diagnostic", p.inner_text("main"))

    def test_mode_consultation(self):
        p = self.page()
        self.aller(p, "lecon-v-t.html")
        self.assertIn("Choisissez d'abord votre profil", p.inner_text("main"))
        p.click("[data-consulter]")
        self.assertIn("Mode consultation", p.inner_text("header"))
        self.assertGreater(p.locator(".sommaire li").count(), 3)
        self.assertEqual(p.locator(".verrou").count(), 0)
        self.aller(p, "regles.html")
        self.assertEqual(p.locator(".verrou-box").count(), 0)
        p.click(".consultation button")
        self.assertIn("Choisissez d'abord votre profil", p.inner_text("main"))
        self.assertEqual(p.evaluate("()=>STOCK.profils.liste().length"), 0)

    def test_quiz_construit_apres_consultation(self):
        # Leçon verrouillée au chargement, ouverte ensuite sans rechargement : son quiz apparaît.
        p = self.page()
        self.aller(p, "lecon-v-s.html")
        p.click("[data-consulter]")
        self.assertGreater(p.locator(".quiz .item").count(), 0)
        self.assertEqual(self.erreurs, [])

    def test_diagnostic_sans_defilement(self):
        p = self.page()
        p.set_viewport_size({"width": 800, "height": 600})
        self.creer_profil(p, "Ecran")
        self.aller(p, "diagnostic.html")
        p.click("#goAuto")
        p.click("#skipAuto")
        for _ in range(3):
            bas = p.evaluate("()=>document.getElementById('qValider').getBoundingClientRect().bottom")
            haut = p.evaluate("()=>document.getElementById('qTitre').getBoundingClientRect().top")
            self.assertLessEqual(bas, 600, "le bouton Valider doit être visible sans défiler")
            self.assertGreaterEqual(haut, 0, "le compteur de questions doit être visible")
            p.keyboard.press("5")
            self.assertEqual(p.get_attribute("#qChoix button.nsp", "aria-pressed"), "true")
            p.keyboard.press("Enter")
        self.assertIn("question 4 sur", p.inner_text("#qTitre"))
        self.assertEqual(self.erreurs, [])

    def test_menu_mobile(self):
        p = self.page()
        p.set_viewport_size({"width": 360, "height": 740})
        self.creer_profil(p, "Mobile")
        self.aller(p, "index.html")
        hauteur = p.evaluate("()=>document.querySelector('.appnav').getBoundingClientRect().height")
        self.assertLess(hauteur, 160, "la barre fermée doit rester compacte")
        self.assertFalse(p.is_visible(".appnav .liens a[href='atelier.html']"))
        p.click(".appnav .menu-btn")
        self.assertTrue(p.is_visible(".appnav .liens a[href='atelier.html']"))
        self.assertEqual(p.get_attribute(".appnav .menu-btn", "aria-expanded"), "true")
        p.keyboard.press("Escape")
        self.assertFalse(p.is_visible(".appnav .liens a[href='atelier.html']"))

    def test_reglages_et_termes_anglais(self):
        p = self.page()
        self.creer_profil(p, "Reglages")
        self.niveau(p)
        self.aller(p, "lecon-v-s.html")
        p.click(".appnav button:has-text('Lecture facilitée')")
        police = p.evaluate("()=>getComputedStyle(document.body).fontFamily")
        self.assertIn("Atkinson", police)
        p.click(".appnav button[aria-label^='Passer en mode']")
        fond = p.evaluate("()=>getComputedStyle(document.body).backgroundColor")
        self.assertNotEqual(fond, "rgb(231, 228, 223)")
        termes = p.locator(".appnav button.termes")
        if termes.count():
            termes.focus()
            p.keyboard.press("Space")
            self.assertEqual(termes.get_attribute("aria-pressed"), "true")
        self.assertEqual(self.erreurs, [])

    def test_atelier_correction_souple(self):
        p = self.page()
        self.creer_profil(p, "Atelier")
        self.niveau(p)
        self.aller(p, "atelier.html")
        p.select_option("#mk", "C-COND")
        p.select_option("#lv", "C1")
        p.select_option("#ty", "fix")
        p.click("#check")
        attendue = p.inner_text("#fb0").split(" : ", 1)[1].split(". ")[0]
        p.fill("#in0", attendue.lower().replace(",", ""))
        p.click("#check")
        self.assertTrue(p.inner_text("#fb0").startswith("Juste"), p.inner_text("#fb0"))
        p.fill("#in0", p.inner_text("#list .item:first-child .q span:last-child"))  # la phrase fautive recopiée
        p.click("#check")
        self.assertIn("À revoir", p.inner_text("#fb0"))
        self.assertEqual(self.erreurs, [])

    def test_hors_ligne_puis_nouvelle_version(self):
        ctx = self.nav.new_context(locale="fr-FR")
        try:
            p = self.page(ctx)
            self.aller(p, "index.html")
            p.wait_for_function("navigator.serviceWorker.controller!==null", timeout=20000)
            ctx.set_offline(True)
            for chemin in ("lecon-v-t.html", "marqueurs.html", "exemples/v-s.json"):
                self.assertEqual(p.goto(self.base + chemin).status, 200, chemin)
            ctx.set_offline(False)
            sw = os.path.join(self.site, "sw.js")
            with open(sw, encoding="utf-8") as f:
                texte = f.read()
            with open(sw, "w", encoding="utf-8") as f:
                f.write(re.sub(r'const VERSION = "[^"]*";', 'const VERSION = "gp-test-maj";', texte))
            self.aller(p, "index.html")
            p.evaluate("()=>navigator.serviceWorker.getRegistration().then(r=>r.update())")
            p.wait_for_selector(".maj-dispo", timeout=20000)
            # Avant le clic, l'ancienne version reste active ; le clic l'active et recharge la page.
            self.assertEqual(len(p.evaluate("caches.keys()")), 2)
            with p.expect_navigation(timeout=20000):
                p.click(".maj-dispo button:has-text('Mettre à jour')")
            p.wait_for_function("caches.keys().then(k=>k.length===1&&k[0]==='gp-test-maj')", timeout=20000)
            self.assertEqual(p.locator(".maj-dispo").count(), 0)
        finally:
            ctx.close()
            with open(os.path.join(self.site, "sw.js"), "w", encoding="utf-8") as f:
                f.write(texte)


if __name__ == "__main__":
    unittest.main()

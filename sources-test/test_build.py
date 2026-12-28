"""Tests du build et des contrôles de cohérence (bibliothèque standard uniquement).

Chaque test copie le dépôt dans un dossier temporaire, y introduit une erreur (ou un simple
changement de mise en forme), puis vérifie la réaction du build.
Lancer depuis la racine :  python3 -m unittest discover -s sources-test -v
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
sys.path.insert(0, ICI)
import coherence  # noqa: E402


class Base(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.depot = os.path.join(self.tmp, "depot")
        shutil.copytree(RACINE, self.depot, ignore=shutil.ignore_patterns(".git", "__pycache__"))

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def chemin(self, rel):
        return os.path.join(self.depot, rel)

    def lire(self, rel):
        with open(self.chemin(rel), encoding="utf-8") as f:
            return f.read()

    def ecrire(self, rel, texte):
        with open(self.chemin(rel), "w", encoding="utf-8") as f:
            f.write(texte)

    def remplacer(self, rel, avant, apres):
        s = self.lire(rel)
        self.assertIn(avant, s, f"texte introuvable dans {rel}")
        self.ecrire(rel, s.replace(avant, apres, 1))

    def erreurs(self):
        return coherence.controler(self.depot)

    def build(self, *args):
        return subprocess.run([sys.executable, os.path.join(self.depot, "sources-test", "build_lecons.py"), *args],
                              capture_output=True, text=True)

    def assertErreur(self, fragment):
        err = self.erreurs()
        self.assertTrue(any(fragment in e for e in err), f"« {fragment} » attendu dans : {err}")


class EtatActuel(Base):
    def test_depot_coherent_et_a_jour(self):
        self.assertEqual(self.erreurs(), [])
        r = self.build("--verifier")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)


class Liens(Base):
    def test_fiche_lien_depuis_la_racine_accepte(self):
        # Une fiche est insérée dans marqueurs.html : « lecon-v-t.html » est le bon chemin.
        self.assertIn('href="lecon-v-t.html"', self.lire("marqueurs/v-t.html"))
        self.assertEqual(self.erreurs(), [])

    def test_fiche_lien_parent_refuse(self):
        self.remplacer("marqueurs/v-t.html", 'href="lecon-v-t.html"', 'href="../lecon-v-t.html"')
        self.assertErreur("marqueurs/v-t.html : lien ../lecon-v-t.html")

    def test_fiche_lien_casse(self):
        self.remplacer("marqueurs/v-t.html", 'href="lecon-v-t.html"', 'href="lecon-v-x.html"')
        self.assertErreur("marqueurs/v-t.html : lien vers lecon-v-x.html")

    def test_lien_hors_du_depot(self):
        self.remplacer("acquis.html", 'href="bibliographie.html"', 'href="../bibliographie.html"')
        self.assertErreur("acquis.html : lien vers ../bibliographie.html")


class Gabarit(Base):
    def test_guillemet_dans_la_description_refuse(self):
        self.remplacer("sources-lecons/contenus/lecon-v-t.html", "<!-- DESCRIPTION: Leçon", '<!-- DESCRIPTION: Leçon "test"')
        r = self.build()
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("DESCRIPTION contient", r.stdout + r.stderr)

    def test_entites_non_doublees(self):
        # La description de V-T contient &#x27; : elle doit être recopiée telle quelle.
        self.assertIn("&#x27;", self.lire("lecon-v-t.html"))
        self.assertNotIn("&amp;#x27;", self.lire("lecon-v-t.html"))

    def test_une_seule_passe(self):
        self.remplacer("sources-lecons/contenus/lecon-v-t.html", "<main data-sommaire>", "<main data-sommaire><p>{{TITLE}}</p>")
        self.assertEqual(self.build().returncode, 0)
        self.assertIn("<p>{{TITLE}}</p>", self.lire("lecon-v-t.html"))


class Ordre(Base):
    def test_lien_casse_dans_une_source_bloque_le_build_sans_rien_ecrire(self):
        avant = self.lire("lecon-v-t.html")
        self.remplacer("sources-lecons/contenus/lecon-v-t.html", "</main>", '<a href="inexistant.html">x</a></main>')
        r = self.build()
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("lecon-v-t.html : lien vers inexistant.html", r.stdout)
        self.assertEqual(self.lire("lecon-v-t.html"), avant)


class Lecture(Base):
    def test_mise_en_forme_libre(self):
        self.remplacer("shared/registre.js", '{code: "V-T",', '{ code :  "V-T" ,')
        self.remplacer("shared/atelier-regles.js", "const R={", "const R = {")
        s = self.lire("shared/questions.js")
        i = s.index("\n[", s.index("s2: ["))
        self.ecrire("shared/questions.js", s[:i] + "\n[\n  " + s[i + 2:])  # une question sur deux lignes
        self.ecrire("shared/diagnostic-donnees.js", self.lire("shared/diagnostic-donnees.js") + "/* fin ; */\n")
        self.assertEqual(self.erreurs(), [])

    def test_registre_illisible_ne_passe_pas_a_vide(self):
        self.remplacer("shared/registre.js", "lecons: [", "lessons: [")
        self.assertErreur("tableau lecons introuvable")

    def test_json_casse_nomme_le_fichier(self):
        self.remplacer("marqueurs/v-t.html", 'data-quiz="V-T">[', 'data-quiz="V-T">[[')
        self.assertErreur("marqueurs/v-t.html [V-T] : questions illisibles")

    def test_reponse_absente(self):
        lignes = self.lire("shared/questions.js").split("\n")
        i = lignes.index("s1: [") + 1
        q = json.loads(lignes[i].rstrip(","))
        q[2] = "réponse absente"
        lignes[i] = json.dumps(q, ensure_ascii=False) + ","
        self.ecrire("shared/questions.js", "\n".join(lignes))
        self.assertErreur("shared/questions.js [s1], question 1 : la bonne réponse « réponse absente »")

    def test_marqueur_sans_regle(self):
        self.remplacer("regles.html", 'id="V-T"', 'id="V-T-old"')
        self.assertErreur("regles.html : pas de règle V-T")


class Exemples(Base):
    CSV = "sources-exemples/exemples.csv"
    ENTETE = "id;code;niveau;statut;phrase;cible;gutenberg;titre;auteur;deces;note\n"

    def banque(self, *lignes):
        self.ecrire(self.CSV, self.ENTETE + "".join(l + "\n" for l in lignes))

    def test_valide_publie_candidat_non(self):
        self.banque("a1;C-COND;B2;valide;If I had known, I would have come.;If I had known … I would have come;296;T;A;1899;",
                    "a2;C-COND;B1;candidat;If I were you, I would stay.;If I were;296;T;A;1899;")
        r = self.build()
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        publies = json.loads(self.lire("exemples/c-cond.json"))
        self.assertEqual([e["id"] for e in publies], ["a1"])
        self.assertEqual(publies[0]["cible"], ["If I had known", "I would have come"])
        self.assertEqual(json.loads(self.lire("exemples/index.json"))["C-COND"], 1)
        self.assertIn('"exemples/c-cond.json"', self.lire("sw.js"))

    def test_csv_modifie_sans_build_detecte(self):
        self.banque("a1;C-COND;B2;valide;If I had known, I would have come.;If I had known;296;T;A;1899;")
        self.assertNotEqual(self.build("--verifier").returncode, 0)

    def test_cible_absente(self):
        self.banque("a1;V-ASP;B1;valide;She was reading a book.;is reading;1;T;A;;")
        self.assertErreur("ligne 2 : la cible « is reading » ne figure pas")

    def test_marqueur_niveau_statut_id(self):
        self.banque("a1;V-XX;B1;valide;She was reading a book.;was reading;1;T;A;;",
                    "a1;V-ASP;B3;publie;She was reading a book.;was reading;1;T;A;;")
        self.assertErreur("ligne 2 : marqueur « V-XX » inconnu")
        self.assertErreur("ligne 3 : id a1 en double")
        self.assertErreur("ligne 3 : statut « publie »")

    def test_rejete_non_controle(self):
        self.banque("a1;V-XX;;rejete;Phrase quelconque.;absente;;;;;")
        self.assertEqual(self.erreurs(), [])

    def test_csv_enregistre_par_excel(self):
        # Excel en français : Windows-1252, séparateur « ; », fins de ligne CRLF.
        texte = (self.ENTETE + "a1;V-ASP;B1;valide;She was reading a book.;was reading;1;T;A;;Be + ing à l'écrit\n")
        with open(self.chemin(self.CSV), "wb") as f:
            f.write(texte.replace("\n", "\r\n").encode("cp1252"))
        self.assertEqual(self.erreurs(), [])
        self.assertEqual(self.build().returncode, 0)
        self.assertEqual(json.loads(self.lire("exemples/v-asp.json"))[0]["note"], "Be + ing à l'écrit")


class Extraction(Base):
    """Le script d'extraction, sur un petit corpus factice."""
    LIVRE = ("*** START OF THE PROJECT GUTENBERG EBOOK TEST ***\n\nCHAPTER I\n\n"
             "If I had known the truth, I would have told you everything at once. "
             "Thou art a villain, and if thou had come I would have known thee well.\n\n"
             "He was sitting by the fire when the old doctor came into the room.\n\n"
             "*** END OF THE PROJECT GUTENBERG EBOOK TEST ***\n")

    def corpus(self):
        base = os.path.join(self.tmp, "Repository", "Gutenberg classiques anglais")
        os.makedirs(os.path.join(base, "Doe John"))
        with open(os.path.join(base, "Doe John", "1 - Doe - Test.txt"), "w", encoding="utf-8") as f:
            f.write(self.LIVRE)
        with open(os.path.join(base, "Inventaire Gutenberg classiques anglais.csv"), "w", encoding="utf-8-sig") as f:
            f.write("N° Gutenberg;Titre;Auteur(s);Décès du dernier auteur;Étagères;Mis en ligne;Statut;Archive;Dossier;Fichier\n"
                    "1;Test Book;Doe, John, 1800-1880;1880;;;retenu;x.zip;Doe John;1 - Doe - Test.txt\n")
        return os.path.dirname(base)

    def extraire(self, *args):
        return subprocess.run([sys.executable, self.chemin("sources-exemples/extraire_exemples.py"), *args],
                              capture_output=True, text=True, cwd=self.depot)

    def test_candidats_ajoutes_puis_pas_de_doublon(self):
        self.ecrire("sources-exemples/exemples.csv", Exemples.ENTETE)
        r = self.extraire("--corpus", self.corpus(), "--marqueur", "C-COND", "V-ASP", "--nombre", "5")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        sys.path.insert(0, self.chemin("sources-exemples"))
        import banque
        lignes = banque.lire(self.chemin("sources-exemples/exemples.csv"))
        self.assertEqual(sorted(l["code"] for l in lignes), ["C-COND", "V-ASP"])
        self.assertTrue(all(l["statut"] == "candidat" and l["auteur"] == "John Doe" for l in lignes))
        self.assertFalse(any("Thou" in l["phrase"] for l in lignes))  # forme ancienne écartée
        self.assertEqual(self.erreurs(), [])
        self.extraire("--marqueur", "C-COND", "V-ASP")  # corpus retenu ; rien de nouveau à trouver
        self.assertEqual(len(banque.lire(self.chemin("sources-exemples/exemples.csv"))), 2)

    def test_motifs_valides(self):
        r = self.extraire("--liste")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertIn("C-COND", r.stdout)



class OutilWindows(Base):
    """La partie de l'outil qui ne dépend pas de la fenêtre."""

    def test_marqueurs_du_registre_et_verification(self):
        sys.path.insert(0, self.chemin("sources-exemples"))
        import outil_exemples as o
        reg = o.marqueurs(self.lire("shared/registre.js"))
        self.assertGreaterEqual(len(reg), 30)
        self.assertIn(("C-COND", "L'hypothèse en if"), reg)
        self.assertGreaterEqual(len(o.ex.lire_motifs(self.chemin("sources-exemples/motifs.csv"))), 30)
        b = o.Banque(self.tmp)
        self.assertIn("cherchez d'abord", b.verifier([c for c, _ in reg])[0])
        os.makedirs(b.dossier)
        shutil.copy(self.chemin("sources-exemples/exemples.csv"), b.csv)
        self.assertEqual(b.verifier([c for c, _ in reg]), [])
        with open(b.csv, "w", encoding="utf-8") as f:
            f.write("id;code;statut\n")
        self.assertIn("Colonne(s) manquante(s)", b.verifier([c for c, _ in reg])[0])


if __name__ == "__main__":
    unittest.main()


class EnteteGeneree(Base):
    def test_toutes_les_pages_ont_csp_et_description(self):
        import glob
        for p in glob.glob(os.path.join(self.depot, "*.html")):
            s = self.lire(os.path.basename(p))
            self.assertIn('http-equiv="Content-Security-Policy"', s, p)
            self.assertIn('<meta name="description"', s, p)
            self.assertIn('property="og:title"', s, p)

    def test_script_inline_modifie_sans_build_detecte(self):
        self.remplacer("lecons.html", "const esc=OUTILS.esc;", "const esc=OUTILS.esc;/* modifié */")
        r = self.build("--verifier")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("lecons.html", r.stdout)
        self.assertEqual(self.build().returncode, 0)
        self.assertEqual(self.build("--verifier").returncode, 0)

    def test_liste_des_fichiers_publies(self):
        r = self.build("--liste")
        liste = r.stdout.split()
        self.assertIn("index.html", liste)
        self.assertIn("sw.js", liste)
        self.assertFalse([f for f in liste if f.startswith(("sources-", "reference/", ".github"))], liste)

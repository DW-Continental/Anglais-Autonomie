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
        self.remplacer("shared/atelier.js", "const R={", "const R = {")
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


if __name__ == "__main__":
    unittest.main()

"""Outil « Banque d'exemples » : une fenêtre simple pour enrichir la banque sans ligne de commande.

Il est fourni en .exe Windows (fabriqué par GitHub Actions, voir .github/workflows/outil-windows.yml),
à placer dans le dossier Repository, à côté des dossiers « Gutenberg classiques anglais » et « Faded Page ».

1. Chercher : choisir un marqueur et un nombre ; l'outil lit les livres et ajoute des phrases candidates
   à « Banque d'exemples/exemples.csv », dans le dossier Repository.
2. Relire : le tableau s'ouvre dans Excel ; on met « valide » ou « rejete » dans la colonne statut.
3. Publier : l'outil vérifie le tableau puis ouvre la page GitHub où l'on dépose le fichier. GitHub
   met ensuite le site à jour tout seul (voir la tâche « Publier » de .github/workflows/build.yml).

La banque, les motifs et la liste des marqueurs sont pris sur GitHub (version en ligne) ; sans connexion,
l'outil se sert de sa copie locale ou de celle qu'il contient.
"""
import os
import queue
import re
import subprocess
import sys
import threading
import urllib.request
import webbrowser

ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ICI)
import banque  # noqa: E402
import extraire_exemples as ex  # noqa: E402

DEPOT = "DW-Continental/Anglais-Autonomie"
BRUT = f"https://raw.githubusercontent.com/{DEPOT}/main/"
PAGE_DEPOT = f"https://github.com/{DEPOT}/upload/main/sources-exemples"
PAGE_SUIVI = f"https://github.com/{DEPOT}/actions"
SITE = "https://dw-continental.github.io/Anglais-Autonomie/exemples.html"
DOSSIER_TRAVAIL = "Banque d'exemples"


def dossier_outil():
    """Le dossier où se trouve l'outil : le .exe (une fois fabriqué) ou ce script."""
    if getattr(sys, "frozen", False):
        return os.path.dirname(os.path.abspath(sys.executable))
    return ICI


def ressource(nom):
    """Fichier embarqué dans le .exe (PyInstaller) ou voisin du script."""
    return os.path.join(getattr(sys, "_MEIPASS", ICI), nom)


def telecharger(chemin_depot, delai=15):
    """Texte d'un fichier du dépôt sur GitHub, ou None sans connexion."""
    try:
        with urllib.request.urlopen(BRUT + chemin_depot, timeout=delai) as r:
            return banque.decoder(r.read())
    except Exception:
        return None


def marqueurs(texte_registre):
    """[(code, titre)] lus dans shared/registre.js."""
    m = re.search(r"\blecons\s*:\s*\[(.*?)\]", texte_registre or "", re.S)
    res = []
    for obj in re.findall(r"\{[^{}]*\}", m.group(1) if m else ""):
        code = re.search(r'\bcode\s*:\s*"([^"]+)"', obj)
        titre = re.search(r'\btitre\s*:\s*"([^"]+)"', obj)
        if code:
            res.append((code.group(1), titre.group(1) if titre else ""))
    return res


def charger_marqueurs():
    texte = telecharger("shared/registre.js")
    if not marqueurs(texte):
        try:
            with open(ressource("registre.js"), encoding="utf-8") as f:
                texte = f.read()
        except OSError:
            texte = ""
    return marqueurs(texte)


def charger_motifs():
    texte = telecharger("sources-exemples/motifs.csv")
    if texte and "code;niveau;motif" in texte:
        try:
            return ex.lire_motifs(texte=texte)
        except SystemExit:
            pass  # motif en ligne invalide : on garde celui qui est embarqué
    return ex.lire_motifs(ressource("motifs.csv"))


class Banque:
    """Le fichier de travail : <dossier de l'outil>/Banque d'exemples/exemples.csv."""

    def __init__(self, racine):
        self.racine = racine
        self.dossier = os.path.join(racine, DOSSIER_TRAVAIL)
        self.csv = os.path.join(self.dossier, "exemples.csv")

    def existe(self):
        return os.path.exists(self.csv)

    def reprendre_en_ligne(self):
        """Remplace la copie locale par la version publiée. Renvoie le nombre de lignes, ou None."""
        texte = telecharger("sources-exemples/exemples.csv")
        if texte is None or not texte.startswith("id;"):
            return None
        os.makedirs(self.dossier, exist_ok=True)
        tmp = self.csv + ".tmp"
        with open(tmp, "w", encoding="utf-8", newline="") as f:
            f.write(texte)
        lignes = banque.lire(tmp)
        os.remove(tmp)
        banque.ecrire(lignes, self.csv)
        return len(lignes)

    def lire(self):
        return banque.lire(self.csv)

    def ecrire(self, lignes):
        os.makedirs(self.dossier, exist_ok=True)
        banque.ecrire(lignes, self.csv)

    def verifier(self, codes):
        if not self.existe():
            return ["Le tableau n'existe pas encore : cherchez d'abord des phrases."]
        with open(self.csv, "rb") as f:
            entete = banque.decoder(f.read()).split("\n", 1)[0]
        manque = [c for c in banque.COLONNES if c not in re.split(r"[;,]", entete.strip())]
        if manque:
            return [f"Colonne(s) manquante(s) dans le tableau : {', '.join(manque)}. "
                    "Enregistrez-le au format « CSV UTF-8 (délimité par des points-virgules) »."]
        return banque.controler(self.lire(), codes, ou="Ligne du tableau")


def ouvrir(chemin):
    if sys.platform.startswith("win"):
        os.startfile(chemin)  # noqa: S606 (Excel, l'Explorateur…)
    else:
        subprocess.Popen(["open" if sys.platform == "darwin" else "xdg-open", chemin])


def montrer_dans_dossier(chemin):
    if sys.platform.startswith("win"):
        subprocess.Popen(["explorer", "/select,", os.path.normpath(chemin)])
    else:
        ouvrir(os.path.dirname(chemin))


# --- La fenêtre -----------------------------------------------------------------------------------

def fenetre():
    import tkinter as tk
    from tkinter import messagebox, ttk

    racine = dossier_outil()
    b = Banque(racine)
    file = queue.Queue()  # messages des tâches de fond vers la fenêtre
    etat = {"livres": None, "motifs": None, "marqueurs": []}

    w = tk.Tk()
    w.title("Banque d'exemples · Grammaire anglaise")
    w.geometry("760x640")
    w.minsize(620, 520)
    style = ttk.Style(w)
    style.configure("Titre.TLabel", font=("Segoe UI", 15, "bold"))
    style.configure("Etape.TLabelframe.Label", font=("Segoe UI", 11, "bold"))
    cadre = ttk.Frame(w, padding=14)
    cadre.pack(fill="both", expand=True)
    ttk.Label(cadre, text="Banque d'exemples", style="Titre.TLabel").pack(anchor="w")
    ttk.Label(cadre, text=f"Dossier des livres : {racine}", foreground="#555", wraplength=720).pack(anchor="w", pady=(0, 8))

    # Étape 1
    e1 = ttk.LabelFrame(cadre, text="1. Chercher des phrases dans les livres", style="Etape.TLabelframe", padding=10)
    e1.pack(fill="x", pady=4)
    ligne = ttk.Frame(e1)
    ligne.pack(fill="x")
    ttk.Label(ligne, text="Marqueur :").pack(side="left")
    choix = tk.StringVar()
    menu = ttk.Combobox(ligne, textvariable=choix, state="readonly", width=46)
    menu.pack(side="left", padx=6)
    ttk.Label(ligne, text="Nombre :").pack(side="left", padx=(10, 0))
    nombre = tk.IntVar(value=20)
    ttk.Spinbox(ligne, from_=5, to=100, increment=5, textvariable=nombre, width=5).pack(side="left", padx=6)
    bouton_chercher = ttk.Button(e1, text="Chercher")
    bouton_chercher.pack(anchor="w", pady=(8, 0))

    # Étape 2
    e2 = ttk.LabelFrame(cadre, text="2. Relire dans Excel", style="Etape.TLabelframe", padding=10)
    e2.pack(fill="x", pady=4)
    ttk.Label(e2, wraplength=700, justify="left", text=(
        "Dans la colonne statut, remplacez « candidat » par « valide » (la phrase sera publiée) ou par « rejete ». "
        "Vous pouvez corriger le niveau (A1 à C1), la cible (la partie surlignée, recopiée telle quelle depuis la phrase) "
        "et la note. Enregistrez, puis fermez Excel.")).pack(anchor="w")
    bouton_excel = ttk.Button(e2, text="Ouvrir le tableau dans Excel")
    bouton_excel.pack(anchor="w", pady=(8, 0))

    # Étape 3
    e3 = ttk.LabelFrame(cadre, text="3. Publier sur le site", style="Etape.TLabelframe", padding=10)
    e3.pack(fill="x", pady=4)
    ttk.Label(e3, wraplength=700, justify="left", text=(
        "L'outil vérifie le tableau, puis ouvre la page GitHub et le dossier du fichier : faites glisser exemples.csv "
        "dans la page, puis cliquez sur le bouton vert « Commit changes ». Le site se met à jour tout seul en 2 à 3 minutes.")).pack(anchor="w")
    rangee = ttk.Frame(e3)
    rangee.pack(anchor="w", pady=(8, 0))
    bouton_publier = ttk.Button(rangee, text="Vérifier et publier")
    bouton_publier.pack(side="left")
    bouton_site = ttk.Button(rangee, text="Voir le site")
    bouton_site.pack(side="left", padx=6)
    bouton_reprendre = ttk.Button(rangee, text="Reprendre la version en ligne")
    bouton_reprendre.pack(side="left")

    # Journal
    journal = tk.Text(cadre, height=10, wrap="word", font=("Segoe UI", 10), relief="flat", background="#f4f2ef")
    journal.pack(fill="both", expand=True, pady=(8, 0))

    def ecrire(msg):
        journal.insert("end", msg + "\n")
        journal.see("end")

    def occupe(oui):
        for x in (bouton_chercher, bouton_publier, bouton_reprendre):
            x.state(["disabled"] if oui else ["!disabled"])

    def en_fond(tache):
        occupe(True)
        def lancer():
            try:
                suite = tache()
            except Exception as e:  # une erreur imprévue ne doit pas laisser les boutons grisés
                file.put(("msg", f"Erreur : {e}"))
                suite = None
            file.put(("fin", suite))
        threading.Thread(target=lancer, daemon=True).start()

    def relever():
        try:
            while True:
                genre, val = file.get_nowait()
                if genre == "msg":
                    ecrire(val)
                elif genre == "fin":
                    occupe(False)
                    if callable(val):
                        val()
        except queue.Empty:
            pass
        w.after(150, relever)

    # Démarrage : marqueurs, motifs, livres et banque, en fond pour ne pas figer la fenêtre.
    def demarrer():
        msg = lambda t: file.put(("msg", t))  # noqa: E731
        etat["marqueurs"] = charger_marqueurs()
        etat["motifs"] = charger_motifs()
        try:
            etat["livres"] = ex.livres(racine)
            msg(f"{len(etat['livres'])} livres trouvés dans le dossier.")
        except SystemExit as e:
            msg("Livres introuvables. Placez cet outil dans le dossier Repository, "
                "à côté du dossier « Gutenberg classiques anglais ».\n" + str(e))
        if not b.existe():
            n = b.reprendre_en_ligne()
            msg(f"Banque récupérée sur GitHub : {n} phrase(s)." if n is not None
                else "Pas de connexion : la banque sera créée à la première recherche.")
        else:
            lignes = b.lire()
            msg(f"Banque locale : {len(lignes)} phrase(s), dont "
                f"{sum(l['statut'] == 'candidat' for l in lignes)} à relire.")

        def apres():
            avec = [(c, t) for c, t in etat["marqueurs"] if c in etat["motifs"]]
            menu["values"] = [f"{c} · {t}" for c, t in avec]
            if avec:
                menu.current(0)
        return apres

    def chercher():
        if not etat["livres"]:
            messagebox.showwarning("Livres introuvables", "Placez cet outil dans le dossier Repository, puis relancez-le.")
            return
        code = choix.get().split(" · ")[0]
        try:
            n = max(1, min(200, int(nombre.get())))
        except (tk.TclError, ValueError):
            n = 20
        ecrire(f"\nRecherche de {n} phrases pour {code}…")

        def tache():
            msg = lambda t: file.put(("msg", t))  # noqa: E731
            try:
                lignes = b.lire()
            except OSError as e:
                msg(f"Impossible de lire le tableau : {e}")
                return None
            suivi = lambda lus, trouves: lus % 20 == 0 and msg(f"  {lus} livres lus, {trouves} phrase(s) trouvée(s)…")  # noqa: E731
            nouvelles, lus, reste = ex.chercher(etat["livres"], [code], etat["motifs"], lignes, n, suivi=suivi)
            for l in nouvelles:
                msg(f"  [{l['niveau']}] {l['phrase']}")
            if not nouvelles:
                msg(f"Aucune nouvelle phrase trouvée dans {lus} livres.")
                return None
            try:
                b.ecrire(lignes + nouvelles)
            except PermissionError:
                msg("Le tableau est ouvert dans Excel : fermez-le, puis relancez la recherche.")
                return None
            msg(f"{len(nouvelles)} phrase(s) ajoutée(s) au tableau ({lus} livres lus). Ouverture dans Excel…")
            return lambda: ouvrir(b.csv)
        en_fond(tache)

    def excel():
        if not b.existe():
            messagebox.showinfo("Pas encore de tableau", "Cherchez d'abord des phrases (étape 1).")
            return
        ouvrir(b.csv)

    def publier():
        codes = [c for c, _ in etat["marqueurs"]]
        if not codes:
            messagebox.showwarning("Liste des marqueurs introuvable", "Vérifiez la connexion à Internet, puis relancez l'outil.")
            return
        try:
            err = b.verifier(codes)
        except PermissionError:
            err = ["Le tableau est ouvert dans Excel : fermez-le, puis recommencez."]
        if err:
            ecrire("\nÀ corriger dans le tableau avant de publier :")
            for e in err[:30]:
                ecrire("  - " + e)
            if len(err) > 30:
                ecrire(f"  … et {len(err) - 30} autre(s).")
            messagebox.showwarning("Tableau à corriger", f"{len(err)} problème(s) : voir la liste dans la fenêtre.")
            return
        lignes = b.lire()
        ecrire(f"\nTableau correct : {sum(l['statut'] == 'valide' for l in lignes)} phrase(s) validée(s), "
               f"{sum(l['statut'] == 'candidat' for l in lignes)} encore à relire.")
        ecrire("Faites glisser exemples.csv dans la page GitHub qui s'ouvre, puis cliquez sur « Commit changes ».")
        montrer_dans_dossier(b.csv)
        webbrowser.open(PAGE_DEPOT)

    def reprendre():
        if b.existe() and not messagebox.askyesno(
                "Reprendre la version en ligne",
                "Le tableau de cet ordinateur sera remplacé par la version publiée sur GitHub. "
                "Les modifications non publiées seront perdues. Continuer ?"):
            return

        def tache():
            try:
                n = b.reprendre_en_ligne()
            except PermissionError:
                file.put(("msg", "Le tableau est ouvert dans Excel : fermez-le, puis recommencez."))
                return None
            file.put(("msg", f"Version en ligne récupérée : {n} phrase(s)." if n is not None else "Pas de connexion à GitHub."))
            return None
        en_fond(tache)

    bouton_chercher.configure(command=chercher)
    bouton_excel.configure(command=excel)
    bouton_publier.configure(command=publier)
    bouton_reprendre.configure(command=reprendre)
    bouton_site.configure(command=lambda: webbrowser.open(SITE))
    ecrire("Préparation…")
    en_fond(demarrer)
    relever()
    w.mainloop()


if __name__ == "__main__":
    fenetre()

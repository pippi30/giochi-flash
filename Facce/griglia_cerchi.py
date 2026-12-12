#!/usr/bin/env python3
"""
Griglia di cerchi per la stampa su A4.

Prende i PNG esportati da "Ritaglio tondo" (cartella "circles" oppure circles.zip)
e li dispone in una griglia su pagine A4. Ogni cerchio misura esattamente 4 cm.
Se le immagini non stanno in una pagina, crea altre pagine.

Uso:
    python griglia_cerchi.py circles
    python griglia_cerchi.py circles.zip
    python griglia_cerchi.py circles --separati        # un PDF per ogni pagina
    python griglia_cerchi.py circles --guida           # linea sottile per ritagliare
    python griglia_cerchi.py circles --diametro 5 --spazio 0.3 --margine 1

Requisiti:
    pip install reportlab pillow

IMPORTANTE in stampa: scegli "Dimensioni effettive" / "Scala 100%",
non "Adatta alla pagina", altrimenti i cerchi non misurano 4 cm.
"""

import argparse
import io
import sys
import zipfile
from pathlib import Path

from PIL import Image
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

ESTENSIONI = {".png", ".jpg", ".jpeg", ".webp"}


def carica_immagini(sorgente: Path):
    """Restituisce una lista di (nome, PIL.Image) ordinata per nome."""
    immagini = []
    if sorgente.is_dir():
        for f in sorted(sorgente.iterdir(), key=lambda p: p.name.lower()):
            if f.suffix.lower() in ESTENSIONI:
                immagini.append((f.stem, Image.open(f)))
    elif sorgente.suffix.lower() == ".zip":
        with zipfile.ZipFile(sorgente) as z:
            nomi = sorted(
                (n for n in z.namelist()
                 if Path(n).suffix.lower() in ESTENSIONI
                 and not Path(n).name.startswith(".")
                 and "__MACOSX" not in n),
                key=str.lower,
            )
            for n in nomi:
                img = Image.open(io.BytesIO(z.read(n)))
                img.load()
                immagini.append((Path(n).stem, img))
    elif sorgente.suffix.lower() in ESTENSIONI:
        immagini.append((sorgente.stem, Image.open(sorgente)))
    else:
        sys.exit(f"Non so leggere: {sorgente}")
    return immagini


def prepara(img: Image.Image, lato_px: int) -> ImageReader:
    """Converte in RGBA e ridimensiona (mantiene la trasparenza del cerchio)."""
    img = img.convert("RGBA")
    if img.width != img.height:  # per sicurezza: taglia al quadrato centrale
        s = min(img.size)
        l, t = (img.width - s) // 2, (img.height - s) // 2
        img = img.crop((l, t, l + s, t + s))
    if img.width > lato_px:
        img = img.resize((lato_px, lato_px), Image.LANCZOS)
    buf = io.BytesIO()
    img.save(buf, "PNG")
    buf.seek(0)
    return ImageReader(buf)


def calcola_griglia(diam, spazio, margine):
    larg, alt = A4
    col = int((larg - 2 * margine + spazio) // (diam + spazio))
    rig = int((alt - 2 * margine + spazio) // (diam + spazio))
    if col < 1 or rig < 1:
        sys.exit("Il cerchio è troppo grande per la pagina con questi margini.")
    # centra la griglia nella pagina
    w = col * diam + (col - 1) * spazio
    h = rig * diam + (rig - 1) * spazio
    x0 = (larg - w) / 2
    y0 = alt - (alt - h) / 2  # bordo superiore della griglia
    return col, rig, x0, y0


def disegna_pagina(c, gruppo, col, diam, spazio, x0, y0, guida):
    for i, img in enumerate(gruppo):
        r, k = divmod(i, col)
        x = x0 + k * (diam + spazio)
        y = y0 - (r + 1) * diam - r * spazio
        c.drawImage(img, x, y, width=diam, height=diam, mask="auto")
        if guida:
            c.setLineWidth(0.3)
            c.setStrokeGray(0.6)
            c.circle(x + diam / 2, y + diam / 2, diam / 2 + 0.05 * cm)


def main():
    ap = argparse.ArgumentParser(description="Griglia di cerchi su A4 in PDF")
    ap.add_argument("sorgente", help="cartella 'circles', circles.zip o un'immagine")
    ap.add_argument("-o", "--output", default="cerchi", help="nome base dei PDF (default: cerchi)")
    ap.add_argument("--diametro", type=float, default=4.0, help="diametro in cm (default 4)")
    ap.add_argument("--spazio", type=float, default=0.5, help="spazio tra cerchi in cm (default 0.5)")
    ap.add_argument("--margine", type=float, default=1.0, help="margine minimo della pagina in cm (default 1)")
    ap.add_argument("--copie", type=int, default=1, help="quante copie di ogni cerchio (default 1)")
    ap.add_argument("--separati", action="store_true", help="un PDF per ogni pagina invece di uno solo")
    ap.add_argument("--guida", action="store_true", help="aggiunge una linea grigia sottile per ritagliare")
    ap.add_argument("--dpi", type=int, default=300, help="risoluzione di stampa (default 300)")
    a = ap.parse_args()

    diam, spazio, margine = a.diametro * cm, a.spazio * cm, a.margine * cm
    lato_px = round(a.diametro / 2.54 * a.dpi)  # 4 cm a 300 dpi = 472 px

    immagini = carica_immagini(Path(a.sorgente))
    if not immagini:
        sys.exit("Nessuna immagine trovata.")
    print(f"Trovate {len(immagini)} immagini.")

    pronte = [prepara(img, lato_px) for _, img in immagini for _ in range(a.copie)]

    col, rig, x0, y0 = calcola_griglia(diam, spazio, margine)
    per_pagina = col * rig
    pagine = [pronte[i:i + per_pagina] for i in range(0, len(pronte), per_pagina)]
    print(f"Griglia {col} × {rig} = {per_pagina} cerchi per pagina, {len(pagine)} pagine.")

    creati = []
    if a.separati:
        for n, gruppo in enumerate(pagine, 1):
            nome = f"{a.output}_pagina_{n:02d}.pdf"
            c = canvas.Canvas(nome, pagesize=A4)
            disegna_pagina(c, gruppo, col, diam, spazio, x0, y0, a.guida)
            c.save()
            creati.append(nome)
    else:
        nome = f"{a.output}.pdf"
        c = canvas.Canvas(nome, pagesize=A4)
        for gruppo in pagine:
            disegna_pagina(c, gruppo, col, diam, spazio, x0, y0, a.guida)
            c.showPage()
        c.save()
        creati.append(nome)

    for n in creati:
        print("Creato:", n)
    print("In stampa scegli 'Dimensioni effettive' / scala 100%.")


if __name__ == "__main__":
    main()

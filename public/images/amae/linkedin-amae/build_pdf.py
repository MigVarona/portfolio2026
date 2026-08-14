from pathlib import Path

from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[2]
SLIDES_DIR = ROOT / "social" / "linkedin-amae"
OUTPUT_DIR = ROOT / "output" / "pdf"
OUTPUT_FILE = OUTPUT_DIR / "premios-amae-linkedin-carousel.pdf"
PAGE_SIZE = (1080, 1350)


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(OUTPUT_FILE), pagesize=PAGE_SIZE, pageCompression=1)
    pdf.setTitle("II Premios AMAE - Plataforma digital")
    pdf.setAuthor("WEARECAPA")
    pdf.setSubject("Carrusel de LinkedIn sobre el diseño y desarrollo de la plataforma de los II Premios AMAE")

    for index in range(1, 7):
        slide = SLIDES_DIR / f"slide-{index:02d}.png"
        if not slide.exists():
            raise FileNotFoundError(slide)
        pdf.drawImage(str(slide), 0, 0, width=PAGE_SIZE[0], height=PAGE_SIZE[1])
        pdf.showPage()

    pdf.save()
    print(OUTPUT_FILE)


if __name__ == "__main__":
    main()

"""Genera plantilla-clase.html (autocontenida) a partir de src/plantilla-clase.src.html,
incrustando los logos de assets/ como data URI. Uso: python src/construir_html.py"""
import base64, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
uri = lambda f: "data:image/png;base64," + base64.b64encode((R / "assets" / f).read_bytes()).decode()
html = (R / "src" / "plantilla-clase.src.html").read_text(encoding="utf-8")
for k, f in {"LOGO_BLANCO": "logo-practical-ai-blanco.png", "LOGO_AZUL": "logo-practical-ai.png",
             "ISO_BLANCO": "isotipo-practical-ai-blanco.png"}.items():
    html = html.replace("{{%s}}" % k, uri(f))
(R / "plantilla-clase.html").write_text(html, encoding="utf-8")
print("plantilla-clase.html", len(html) // 1024, "KB")

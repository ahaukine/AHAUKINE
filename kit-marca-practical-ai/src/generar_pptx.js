/* Practical AI® · Plantilla PPTX de clase · Kit de marca v0.2
   Genera plantilla-clase.pptx (16:9, 13.33 x 7.5 in) con tema, layouts y 10 diapositivas modelo.
   Uso: npm install pptxgenjs && node src/generar_pptx.js
   Cambiar la paleta: editar PAL (y THEME, que se deriva de PAL). */
const path = require("path");
const fs = require("fs");
const pptxgen = require("pptxgenjs");

const R = path.resolve(__dirname, "..");
const A = f => path.join(R, "assets", f);
const OUT = path.join(R, "plantilla-clase.pptx");
const SKILL_THEME = process.env.APPLY_THEME; // ruta opcional a apply_theme.js

const PAL = { azul: "016BB8", marino: "0B2545", cielo: "7CC4F2", ambar: "F2A541", verde: "00857F",
  rojo: "C0392B", niebla: "E6F0F9", papel: "F4F7FB", blanco: "FFFFFF", linea: "D6DEE8", gris: "5A6B7D", tinta: "14325C" };
const FONT = "Segoe UI";      // [VALIDADO] ver guia-marca.md §4
const MONO = "Consolas";
const PIE = "Practical AI® · Material de clase elaborado con asistencia de IA · Revisado por el docente";

const THEME = { name: "Practical AI", headFontFace: FONT, bodyFontFace: FONT,
  colors: { dk1: PAL.marino, lt1: PAL.blanco, dk2: PAL.azul, lt2: PAL.papel, accent1: PAL.azul, accent2: PAL.ambar,
    accent3: PAL.verde, accent4: PAL.cielo, accent5: PAL.marino, accent6: PAL.rojo, hlink: PAL.azul, folHlink: PAL.tinta } };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Practical AI®";
pres.company = "Practical AI";
pres.title = "Plantilla de clase · Practical AI";
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
const W = 13.333, H = 7.5, M = 0.6;

/* ---------- Layouts ---------- */
pres.defineSlideMaster({
  title: "PAI Portada", background: { color: PAL.marino },
  objects: [
    { image: { path: A("isotipo-practical-ai-blanco.png"), x: 9.6, y: 0.9, w: 3.6, h: 5.57, transparency: 92 } },
    { image: { path: A("logo-practical-ai-blanco.png"), x: M, y: 6.35, w: 1.75, h: 0.96 } },
    { placeholder: { options: { name: "cliente", type: "body", x: M, y: 0.55, w: 3.2, h: 0.6, fontSize: 12, bold: true, color: PAL.blanco, valign: "middle", margin: 0 }, text: "Logo o nombre del cliente" } },
    { placeholder: { options: { name: "kicker", type: "body", x: M, y: 1.75, w: 9, h: 0.45, fontSize: 14, bold: true, color: PAL.cielo, charSpacing: 2, margin: 0 }, text: "CURSO · MÓDULO · SESIÓN" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 2.25, w: 9.4, h: 1.9, fontSize: 40, bold: true, color: PAL.blanco, valign: "top", align: "left", margin: 0 }, text: "Título de la clase" } },
    { placeholder: { options: { name: "sub", type: "body", x: M, y: 4.2, w: 8.6, h: 0.9, fontSize: 18, color: "C9D8EA", valign: "top", margin: 0 }, text: "Subtítulo: qué podrán hacer al terminar" } },
    { placeholder: { options: { name: "meta", type: "body", x: M, y: 5.25, w: 9, h: 0.45, fontSize: 13, color: "C9D8EA", margin: 0 }, text: "Fecha · Duración · Docente" } },
  ],
});
pres.defineSlideMaster({
  title: "PAI Divisor", background: { color: PAL.azul },
  objects: [
    { image: { path: A("isotipo-practical-ai-blanco.png"), x: 9.9, y: 1.2, w: 3.2, h: 4.95, transparency: 85 } },
    { placeholder: { options: { name: "num", type: "body", x: M, y: 2.0, w: 3, h: 1.3, fontSize: 72, bold: true, color: PAL.blanco, margin: 0 }, text: "01" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 3.3, w: 9.2, h: 1.5, fontSize: 40, bold: true, color: PAL.blanco, valign: "top", align: "left", margin: 0 }, text: "Título de la sección" } },
    { placeholder: { options: { name: "sub", type: "body", x: M, y: 4.95, w: 8.5, h: 0.8, fontSize: 18, color: "DCEBF8", valign: "top", margin: 0 }, text: "Qué vamos a ver" } },
    { image: { path: A("logo-practical-ai-blanco.png"), x: M, y: 6.5, w: 1.4, h: 0.77 } },
  ],
  slideNumber: { x: W - 1.1, y: 6.85, w: 0.6, h: 0.35, fontFace: FONT, fontSize: 11, color: "DCEBF8", align: "right" },
});
pres.defineSlideMaster({
  title: "PAI Contenido", background: { color: PAL.blanco },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: M, y: 0.4, w: 9, h: 0.35, fontSize: 12, bold: true, color: PAL.azul, charSpacing: 2, margin: 0 }, text: "ETIQUETA DE SECCIÓN" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.75, w: W - 2 * M, h: 0.85, fontSize: 32, bold: true, color: PAL.marino, valign: "top", align: "left", margin: 0 }, text: "Título de la diapositiva" } },
    { image: { path: A("logo-practical-ai.png"), x: M, y: 6.82, w: 0.95, h: 0.52 } },
    { text: { text: PIE, options: { x: 1.75, y: 6.9, w: 9.5, h: 0.35, fontFace: FONT, fontSize: 10, color: PAL.gris, margin: 0, valign: "middle" } } },
  ],
  slideNumber: { x: W - 1.1, y: 6.9, w: 0.5, h: 0.35, fontFace: FONT, fontSize: 10, color: PAL.gris, align: "right" },
});
pres.defineSlideMaster({
  title: "PAI Cierre", background: { color: PAL.marino },
  objects: [
    { image: { path: A("isotipo-practical-ai-blanco.png"), x: 9.9, y: 0.9, w: 3.3, h: 5.1, transparency: 92 } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.6, w: 9, h: 0.9, fontSize: 36, bold: true, color: PAL.blanco, valign: "top", align: "left", margin: 0 }, text: "Para llevar" } },
    { image: { path: A("logo-practical-ai-blanco.png"), x: M, y: 6.35, w: 1.75, h: 0.96 } },
    { text: { text: "practicalai.tech", options: { x: W - 4.1, y: 6.75, w: 3.5, h: 0.4, fontFace: FONT, fontSize: 13, color: PAL.cielo, align: "right", margin: 0 } } },
  ],
});

/* ---------- Ayudas ---------- */
const sh = () => ({ type: "outer", color: "0B2545", opacity: 0.12, blur: 8, offset: 2, angle: 90 });
const card = (s, x, y, w, h, fill = PAL.blanco, name) =>
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: PAL.linea, width: 0.75 }, shadow: sh(), objectName: name });
const circle = (s, x, y, d, txt, fill = PAL.azul, color = PAL.blanco) => {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" } });
  s.addText(txt, { x, y, w: d, h: d, align: "center", valign: "middle", fontSize: d * 26, bold: true, color, margin: 0, isTextBox: true });
};
const T = (s, text, o) => s.addText(text, Object.assign({ fontFace: FONT, color: PAL.marino, margin: 0, isTextBox: true, valign: "top" }, o));
const pill = (s, x, y, txt, fill, color) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 1.45, h: 0.36, rectRadius: 0.18, fill: { color: fill }, line: { type: "none" } });
  T(s, txt, { x, y, w: 1.45, h: 0.36, align: "center", valign: "middle", fontSize: 11, bold: true, color });
};
const top = 1.85; // inicio del área de contenido

/* 1 · Portada */
pres.addSection({ title: "Apertura" });
let s = pres.addSlide({ masterName: "PAI Portada", sectionTitle: "Apertura" });
s.addText("LOGO DEL CLIENTE", { placeholder: "cliente" });
s.addText("CURSO DE EJEMPLO · MÓDULO 1 · SESIÓN 1", { placeholder: "kicker" });
s.addText("IA generativa aplicada: de la curiosidad al flujo de trabajo", { placeholder: "title" });
s.addText("Qué es, qué no es y cómo usarla con criterio, con práctica desde el minuto 30", { placeholder: "sub" });
s.addText("[POR CONFIRMAR] fecha  ·  90 min  ·  Dr. Arturo Cervantes", { placeholder: "meta" });
s.addNotes("PORTADA. Sustituya 'LOGO DEL CLIENTE' por la imagen del logo del cliente (Insertar > Imagen) y borre el texto; en material propio de Practical AI, borre el recuadro. Apertura: presentarse y decir en una frase qué podrán hacer al salir.");

/* 2 · Objetivos */
s = pres.addSlide({ masterName: "PAI Contenido", sectionTitle: "Apertura" });
s.addText("AL TERMINAR ESTA CLASE", { placeholder: "kicker" });
s.addText("Tres cosas que podrás hacer", { placeholder: "title" });
const objs = [["Distinguir", "IA generativa, predictiva y automatización, con un ejemplo de tu área", "COMPRENDER"],
  ["Redactar", "Un prompt con rol, contexto, tarea y formato que produzca un entregable útil", "APLICAR"],
  ["Verificar", "Errores o invenciones en una respuesta, contrastándola con una fuente", "EVALUAR"]];
const cw = (W - 2 * M - 2 * 0.35) / 3;
objs.forEach(([t, d, b], i) => {
  const x = M + i * (cw + 0.35), y = top + 0.25;
  card(s, x, y, cw, 4.2, PAL.blanco, "objetivo-" + (i + 1));
  circle(s, x + 0.35, y + 0.4, 0.75, String(i + 1));
  T(s, t, { x: x + 0.35, y: y + 1.4, w: cw - 0.7, h: 0.55, fontSize: 22, bold: true });
  T(s, d, { x: x + 0.35, y: y + 2.0, w: cw - 0.7, h: 1.4, fontSize: 16, color: PAL.gris });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.35, y: y + 3.5, w: 1.7, h: 0.36, rectRadius: 0.18, fill: { color: PAL.niebla }, line: { type: "none" } });
  T(s, b, { x: x + 0.35, y: y + 3.5, w: 1.7, h: 0.36, fontSize: 11, bold: true, color: PAL.azul, align: "center", valign: "middle", charSpacing: 1 });
});
s.addNotes("Objetivos con verbo observable (taxonomía de Bloom). Máximo tres por sesión.");

/* 3 · Agenda */
s = pres.addSlide({ masterName: "PAI Contenido", sectionTitle: "Apertura" });
s.addText("RUTA DE LA SESIÓN", { placeholder: "kicker" });
s.addText("Agenda", { placeholder: "title" });
const ag = [["0:00", "Apertura y diagnóstico rápido", "Diálogo", "D5EFED", "005C58"],
  ["0:10", "Qué es y qué no es la IA generativa", "Exposición", PAL.niebla, PAL.azul],
  ["0:30", "Práctica guiada: tu primer prompt profesional", "Práctica", "FDECD2", "7A4B07"],
  ["0:60", "Verificación y riesgos", "Exposición", PAL.niebla, PAL.azul],
  ["0:75", "Comprobación y preguntas", "Evaluación", "E9E4F5", "4B3A7A"],
  ["0:85", "Cierre y tarea", "Diálogo", "D5EFED", "005C58"]];
ag.forEach(([t, h, tipo, bg, fg], i) => {
  const y = top + 0.1 + i * 0.75, rw = W - 2 * M;
  card(s, M, y, rw, 0.62, i === 2 ? PAL.niebla : PAL.blanco, "agenda-" + (i + 1));
  T(s, t, { x: M + 0.3, y, w: 1, h: 0.62, fontSize: 18, bold: true, color: PAL.azul, valign: "middle" });
  T(s, h, { x: M + 1.5, y, w: 8.5, h: 0.62, fontSize: 17, valign: "middle" });
  pill(s, M + rw - 1.75, y + 0.13, tipo, bg, fg);
});
s.addNotes("El bloque resaltado (fondo azul claro) marca el momento actual; mueva el resaltado si reutiliza esta diapositiva a mitad de la clase.");

/* 4 · Divisor */
pres.addSection({ title: "Concepto" });
s = pres.addSlide({ masterName: "PAI Divisor", sectionTitle: "Concepto" });
s.addText("01", { placeholder: "num" });
s.addText("Cómo funciona una IA generativa", { placeholder: "title" });
s.addText("Un modelo mental en cuatro capas para usarla con criterio", { placeholder: "sub" });
s.addNotes("Divisor de sección. Duplíquelo para cada bloque temático (02, 03…).");

/* 5 · Concepto en capas */
s = pres.addSlide({ masterName: "PAI Contenido", sectionTitle: "Concepto" });
s.addText("CONCEPTO CLAVE", { placeholder: "kicker" });
s.addText("Cuatro capas, una sola que decide: la tuya", { placeholder: "title" });
const capas = [["Tu criterio", "Decides, verificas y firmas"], ["La respuesta", "Texto, tabla, imagen, código"],
  ["El prompt y el contexto", "Rol, contexto, tarea, formato"], ["El modelo", "Predice la continuación más probable"]];
capas.forEach(([t, d], i) => {
  const y = top + 0.2 + i * 1.08, on = i === 0;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y, w: 5.9, h: 0.92, rectRadius: 0.12, fill: { color: on ? PAL.azul : PAL.blanco }, line: { color: on ? PAL.azul : PAL.linea, width: 0.75 }, objectName: "capa-" + (i + 1) });
  T(s, t, { x: M + 0.3, y: y + 0.1, w: 5.3, h: 0.4, fontSize: 18, bold: true, color: on ? PAL.blanco : PAL.marino });
  T(s, d, { x: M + 0.3, y: y + 0.5, w: 5.3, h: 0.35, fontSize: 14, color: on ? "DCEBF8" : PAL.gris });
});
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.9, y: top + 0.2, w: W - M - 6.9, h: 4.16, rectRadius: 0.15, fill: { color: PAL.marino }, line: { type: "none" }, objectName: "detalle" });
T(s, "Tu criterio", { x: 7.25, y: top + 0.5, w: 5, h: 0.5, fontSize: 22, bold: true, color: PAL.cielo });
T(s, "La IA propone; la persona responsable valida. Ningún entregable sale sin revisión humana.", { x: 7.25, y: top + 1.1, w: 5.1, h: 1.2, fontSize: 17, color: "E1EAF5" });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.25, y: top + 2.55, w: 5.1, h: 1.45, rectRadius: 0.1, fill: { color: PAL.tinta }, line: { type: "none" } });
T(s, [{ text: "Ejemplo: ", options: { bold: true, color: PAL.ambar } }, { text: "un abogado revisa la cita de jurisprudencia antes de usarla en un escrito." }],
  { x: 7.5, y: top + 2.75, w: 4.65, h: 1.1, fontSize: 15, color: PAL.blanco });
s.addNotes("Explique de abajo hacia arriba: modelo, prompt, respuesta, criterio. La capa resaltada a la izquierda corresponde al panel oscuro de la derecha; duplique la diapositiva para recorrer cada capa.");

/* 6 · Cifras */
s = pres.addSlide({ masterName: "PAI Contenido", sectionTitle: "Concepto" });
s.addText("EVIDENCIA", { placeholder: "kicker" });
s.addText("Por qué importa hoy", { placeholder: "title" });
const st = [["00 %", "[EJEMPLO] Cifra clave con una línea de contexto"], ["0.0×", "[EJEMPLO] Segunda cifra"], ["000", "[EJEMPLO] Tercera cifra"], ["0/10", "[EJEMPLO] Cuarta cifra"]];
const sw = (W - 2 * M - 3 * 0.3) / 4;
st.forEach(([n, l], i) => {
  const x = M + i * (sw + 0.3), y = top + 0.4;
  card(s, x, y, sw, 3.3, i === 0 ? PAL.niebla : PAL.blanco, "cifra-" + (i + 1));
  T(s, n, { x: x + 0.3, y: y + 0.4, w: sw - 0.6, h: 1.1, fontSize: 48, bold: true, color: PAL.azul });
  T(s, l, { x: x + 0.3, y: y + 1.6, w: sw - 0.6, h: 1.0, fontSize: 15 });
  T(s, "Fuente, año [POR CONFIRMAR]", { x: x + 0.3, y: y + 2.75, w: sw - 0.6, h: 0.35, fontSize: 10, color: PAL.gris });
});
T(s, "Sustituya las cifras de ejemplo por datos verificados. Etiquetas: [HECHO] · [ESTIMACIÓN] · [POR CONFIRMAR].", { x: M, y: top + 4.0, w: 11, h: 0.35, fontSize: 11, color: PAL.gris });
s.addNotes("Cada cifra con fuente y fecha. La tarjeta con fondo azul claro es la cifra protagonista.");

/* 7 · Práctica */
pres.addSection({ title: "Práctica" });
s = pres.addSlide({ masterName: "PAI Contenido", sectionTitle: "Práctica" });
s.addText("MANOS A LA OBRA · 25 MIN", { placeholder: "kicker" });
s.addText("Tu primer prompt profesional", { placeholder: "title" });
card(s, M, top + 0.2, 4.6, 4.3, PAL.blanco, "pasos");
T(s, "Pasos", { x: M + 0.35, y: top + 0.45, w: 3.9, h: 0.45, fontSize: 18, bold: true });
["Elige una tarea real de tu semana", "Llena los cuatro bloques", "Ejecuta el prompt en la herramienta indicada", "Marca una afirmación que debas verificar"].forEach((p, i) => {
  circle(s, M + 0.35, top + 1.1 + i * 0.8, 0.45, String(i + 1));
  T(s, p, { x: M + 1.0, y: top + 1.1 + i * 0.8, w: 3.4, h: 0.7, fontSize: 15, valign: "top" });
});
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.55, y: top + 0.2, w: W - M - 5.55, h: 3.35, rectRadius: 0.12, fill: { color: PAL.marino }, line: { type: "none" }, objectName: "prompt" });
const ph = t => ({ text: t, options: { color: PAL.ambar } }), tx = t => ({ text: t, options: { color: "E7EEF7" } }), br = t => ({ text: t, options: { color: "E7EEF7", breakLine: true } });
T(s, [tx("ROL: Actúa como "), ph("[experto en ___]"), br("."),
  tx("CONTEXTO: Trabajo en "), ph("[área]"), tx(". El público es "), ph("[quién lo leerá]"), br("."),
  tx("TAREA: "), ph("[resume / compara / redacta…]"), br("."),
  tx("FORMATO: Entrega "), ph("[tabla / lista / correo]"), tx(" de máximo "), ph("[N]"), tx(" líneas. Marca con "), ph("[POR CONFIRMAR]"), tx(" lo que no puedas sustentar.")],
  { x: 5.9, y: top + 0.5, w: W - M - 6.25, h: 2.8, fontFace: MONO, fontSize: 15, paraSpaceAfter: 8 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.55, y: top + 3.75, w: W - M - 5.55, h: 0.75, rectRadius: 0.1, fill: { color: PAL.niebla }, line: { type: "none" } });
T(s, "⚠ No pegues datos personales, de pacientes o de clientes en herramientas no autorizadas.", { x: 5.85, y: top + 3.75, w: W - M - 6.1, h: 0.75, fontSize: 14, valign: "middle" });
s.addNotes("Prompts y código siempre en Consolas sobre fondo marino; lo que el alumno debe llenar, en ámbar y entre corchetes.");

/* 8 · Comprobación */
pres.addSection({ title: "Cierre" });
s = pres.addSlide({ masterName: "PAI Contenido", sectionTitle: "Cierre" });
s.addText("COMPROBACIÓN", { placeholder: "kicker" });
s.addText("¿Qué hace un modelo de lenguaje cuando responde?", { placeholder: "title" });
[["A", "Busca la respuesta en una base de datos verificada", false], ["B", "Predice la continuación más probable del texto", true], ["C", "Copia un documento de internet", false]].forEach(([l, t, ok], i) => {
  const y = top + 0.3 + i * 1.2;
  card(s, M, y, 8.4, 0.95, PAL.blanco, "opcion-" + l);
  circle(s, M + 0.25, y + 0.2, 0.55, l, PAL.niebla, PAL.azul);
  T(s, t, { x: M + 1.1, y, w: 7, h: 0.95, fontSize: 18, valign: "middle" });
});
card(s, 9.4, top + 0.3, W - M - 9.4, 3.35, PAL.niebla, "pista");
T(s, "Para votar", { x: 9.7, y: top + 0.6, w: 2.8, h: 0.45, fontSize: 17, bold: true, color: PAL.azul });
T(s, "Levanta 1, 2 o 3 dedos, o responde en el chat con A, B o C. La respuesta está en las notas.", { x: 9.7, y: top + 1.1, w: 2.8, h: 2.2, fontSize: 15, color: PAL.marino });
s.addNotes("Respuesta correcta: B. Explicación: el modelo predice texto probable; por eso puede sonar seguro y estar equivocado. Duplique la diapositiva por reactivo (máximo 3).");

/* 9 · Preguntas */
s = pres.addSlide({ masterName: "PAI Contenido", sectionTitle: "Cierre" });
s.addText("PARTICIPACIÓN", { placeholder: "kicker" });
s.addText("Preguntas para conversar", { placeholder: "title" });
const pq = ["¿En qué tarea de tu semana probarías primero la IA?", "¿Qué información de tu trabajo nunca pondrías en una IA pública?", "¿Qué te genera más desconfianza de estas herramientas?", "¿Qué herramienta revisamos la próxima sesión?"];
pq.forEach((q, i) => {
  const c = i % 2, r = Math.floor(i / 2), qw = (W - 2 * M - 0.35) / 2, x = M + c * (qw + 0.35), y = top + 0.25 + r * 2.15;
  card(s, x, y, qw, 1.9, PAL.blanco, "pregunta-" + (i + 1));
  T(s, "?", { x: x + 0.3, y: y + 0.25, w: 0.6, h: 0.9, fontSize: 44, bold: true, color: PAL.ambar });
  T(s, q, { x: x + 1.0, y: y + 0.3, w: qw - 1.3, h: 1.3, fontSize: 18, valign: "middle" });
});
s.addNotes("En la versión HTML de la clase estas preguntas se responden en vivo y se exportan a Markdown.");

/* 10 · Cierre */
s = pres.addSlide({ masterName: "PAI Cierre", sectionTitle: "Cierre" });
s.addText("Para llevar", { placeholder: "title" });
const cols = [["Ideas clave", ["La IA propone; tú decides y verificas", "El prompt es un encargo: rol, contexto, tarea, formato", "Datos sensibles, solo en herramientas autorizadas"]],
  ["Tarea", ["Aplica la plantilla a 2 tareas reales", "Trae una respuesta con un error que detectaste", "Entrega: [POR CONFIRMAR] fecha y medio"]],
  ["Próxima sesión", ["Tema: [POR CONFIRMAR]", "Trae tu caso de trabajo", "Dudas: canal del curso"]]];
const kw = (W - 2 * M - 2 * 0.3) / 3;
cols.forEach(([t, items], i) => {
  const x = M + i * (kw + 0.3), y = 1.8;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: kw, h: 4.1, rectRadius: 0.15, fill: { color: PAL.tinta }, line: { type: "none" }, objectName: "cierre-" + (i + 1) });
  T(s, t, { x: x + 0.35, y: y + 0.35, w: kw - 0.7, h: 0.5, fontSize: 20, bold: true, color: PAL.cielo });
  T(s, items.map((it, j) => ({ text: it, options: { bullet: { indent: 16 }, breakLine: j < items.length - 1 } })),
    { x: x + 0.35, y: y + 1.0, w: kw - 0.7, h: 2.9, fontSize: 16, color: "E1EAF5", paraSpaceAfter: 10 });
});
s.addNotes("Cierre: tres ideas, una tarea con fecha y el anuncio de la próxima sesión.");

(async () => {
  await pres.writeFile({ fileName: OUT });
  if (SKILL_THEME && fs.existsSync(SKILL_THEME)) {
    const { applyTheme } = require(SKILL_THEME);
    await applyTheme(OUT, THEME);
  }
  console.log("OK", OUT);
})();

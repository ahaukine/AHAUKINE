# Kit de marca Practical AI® para cursos · v0.1

📋 **Estado:** v0.2 (11-dic-2026). Paleta y tipografía **[VALIDADO]** por Arturo Cervantes el 11-dic-2026. **[HECHO]** = tomado de un activo oficial. Pendientes: logo en alta resolución y co-marca UNISANT.

## 1. Contenido del kit

| Archivo | Para qué sirve |
|---|---|
| `guia-marca.md` | Esta guía: reglas de color, tipografía, logo, voz y co-marca |
| `tokens.css` / `tokens.json` | Valores de marca listos para HTML, Genially, Canva o scripts |
| `plantilla-clase.html` | Página de clase autocontenida (un solo archivo, funciona sin internet) |
| `plantilla-clase.pptx` | Presentación 16:9 con 4 layouts de marca (Portada, Divisor, Contenido, Cierre) y 10 diapositivas modelo con notas del orador |
| `src/` | Fuentes para regenerar: `construir_html.py` (incrusta logos en el HTML) y `generar_pptx.js` (pptxgenjs) |
| `assets/` | Logo completo e isotipo, en azul y en blanco (PNG transparente) |

## 2. Logo

- **[HECHO]** Fuente: `logo-practical-ai-small.png` de tu Google Drive (521 × 286 px, fondo transparente).
- Versiones derivadas: `logo-practical-ai-blanco.png` e `isotipo-*` (solo la cabeza), recortadas de ese archivo.
- ⚠️ **[POR CONFIRMAR]** Para impresión o pantallas grandes conviene sustituir por la versión de alta resolución (`logo-practical-ai.png`, 1.4 MB, en Drive). La de 521 px basta para pantalla.
- Reglas: no deformar, no recolorear fuera de azul o blanco, área libre mínima = altura de la "A".

## 3. Paleta

| Token | Hex | Estado | Uso | Contraste |
|---|---|---|---|---|
| Azul Practical | `#016BB8` | [HECHO] | Marca: títulos de sección, enlaces, íconos, progreso | 5.5:1 sobre blanco (AA) |
| Marino | `#0B2545` | [VALIDADO] | Texto principal; fondo de portada y divisores | 15.4:1 sobre blanco (AAA) |
| Cielo | `#7CC4F2` | [VALIDADO] | Acento sobre marino | 8.1:1 sobre marino |
| Ámbar | `#F2A541` | [VALIDADO] | Énfasis puntual: botón principal, dato clave, actividad | 7.5:1 con texto marino |
| Verde | `#00857F` | [VALIDADO] | Correcto / logrado | 4.5:1 sobre blanco |
| Rojo | `#C0392B` | [VALIDADO] | Alerta / error | — |
| Niebla | `#E6F0F9` | [VALIDADO] | Fondo de tarjeta destacada | — |
| Papel | `#F4F7FB` | [VALIDADO] | Fondo general | — |
| Línea | `#D6DEE8` | [VALIDADO] | Bordes | — |
| Gris | `#5A6B7D` | [VALIDADO] | Texto secundario, fuentes | 5.5:1 sobre blanco (AA) |

**Proporción sugerida:** 60 % papel/blanco · 30 % marino y azul · 10 % ámbar. El ámbar nunca como fondo de bloques grandes ni para texto sobre blanco (contraste insuficiente).

**Racional del marino:** el logo IDBlock+ | Practical AI se describe en tu Drive como "azul marino metálico"; el marino da continuidad a esa línea sin competir con el azul del logo.

## 4. Tipografía **[VALIDADO]**

| Rol | Fuente | Tamaño PPTX | Tamaño HTML |
|---|---|---|---|
| Título de portada | Segoe UI Bold | 40–44 pt | clamp(32–52 px) |
| Título de diapositiva / sección | Segoe UI Semibold | 28–32 pt | 28–36 px |
| Texto | Segoe UI | 16–20 pt | 16–17 px |
| Pie, fuente, etiqueta | Segoe UI | 10–11 pt | 12–13 px |
| Prompts y código | Consolas | 14–16 pt | 14 px |

Motivo: el logotipo usa una sans geométrica cuya fuente no está identificada **[POR CONFIRMAR]**. Segoe UI viene instalada en Windows y en Office, así que el PPTX se ve igual en cualquier equipo del alumno o de UNISANT sin incrustar fuentes; en Mac cae a la fuente del sistema. Si prefieres una fuente de marca (p. ej. Montserrat o Poppins, ambas con licencia OFL), se cambia en `tokens.css` y en `generar_pptx.py`.

## 5. Co-marca con clientes (UNISANT y otros) **[SUPUESTO]**

- **Material de curso para un cliente:** logo del cliente arriba a la izquierda en portada; Practical AI® en el pie ("Diseñado por Practical AI®"). El cliente es el anfitrión; Practical AI firma.
- **Material propio de Practical AI** (webinars, talleres abiertos): solo logo Practical AI.
- No mezclar paletas: el color del cliente solo aparece dentro de su logo.
- ⚠️ Confirmar con UNISANT si tienen manual de identidad y reglas de co-marca antes de publicar.

## 6. Voz y convenciones de contenido

Base: tu *Brand DNA Analysis* (Drive) y tus preferencias de estilo.

- Claro, práctico, profesional pero cercano. "IA aplicada, no teoría."
- Cada cifra con fuente y fecha. Etiquetas visibles: **[HECHO]**, **[ESTIMACIÓN]**, **[POR CONFIRMAR]**.
- Pie estándar: *Practical AI® · Material de clase elaborado con asistencia de IA · Revisado por el docente*.
- Una idea por diapositiva; máximo 6 viñetas de una línea.

## 7. Estructura de clase que traen las plantillas

Portada → Objetivos de aprendizaje → Agenda → Concepto clave (capas interactivas) → Dato/cifras → Práctica guiada (prompt copiable) → Comprobación (quiz) → Preguntas en vivo (se guardan y exportan a .md) → Cierre y tarea.

## 8. Cómo usar las plantillas

- **HTML:** abra `plantilla-clase.html` en un editor y cambie solo el objeto `D` al final del archivo (meta, objetivos, agenda, concepto, cifras, práctica, quiz, preguntas, cierre). Cambie `meta.id` en cada clase para que las respuestas guardadas no se mezclen. Para editar estilos, modifique `src/plantilla-clase.src.html` y ejecute `python src/construir_html.py`.
- **PPTX:** en PowerPoint use *Nueva diapositiva* y elija un layout "PAI …"; duplique las diapositivas modelo y borre las que no use. Los colores del tema ya son los de la paleta (Diseño > Variantes > Colores).

## 9. Pendientes para cerrar v1.0

1. ~~Validar marino, ámbar y tipografía~~ ✅ validado 11-dic-2026.
2. Logo en alta resolución.
3. Logo y reglas de co-marca de UNISANT.
4. Definir si el pie debe llevar URL (`practicalai.tech`) y redes.

import { createRequire } from "node:module";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const PptxGenJS = require("C:\\Users\\carlos\\.gemini\\antigravity\\scratch\\exposicion-cicd-github-actions\\_ppt-builder\\node_modules\\pptxgenjs");

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.333" x 7.5"
pptx.author = "Carlos Zahalka y Dylan Hernández";
pptx.company = "UCAB — Facultad de Ingeniería";
pptx.subject = "Integración continua y entrega o despliegue continuo con GitHub Actions (Python)";
pptx.title = "CI/CD con GitHub Actions — Grupo 3 (Paleta GitHub Actions)";

// Paleta oficial de GitHub / GitHub Actions (Primer Design System)
const GH = {
  // Superficies claras (Primer Light — máxima legibilidad en proyector de aula)
  canvasLight: "F6F8FA",
  white: "FFFFFF",
  borderLight: "D0D7DE",
  borderSubtle: "E1E4E8",
  fgDefault: "1F2328",
  fgMuted: "656D76",
  fgSubtle: "57606A",

  // Superficies oscuras (GitHub Dark — portada, bloques YAML y tarjetas de impacto)
  canvasDark: "0D1117",
  surfaceDark: "161B22",
  surfaceElevated: "21262D",
  borderDark: "30363D",
  fgOnDark: "E6EDF3",
  fgMutedDark: "8B949E",

  // Acentos icónicos de GitHub Actions
  actionsBlue: "2088FF",   // Azul icónico del ícono Play de GitHub Actions
  blueLightMode: "0969DA", // Primer Accent Blue sobre fondo claro
  blueDarkMode: "58A6FF",  // Primer Accent Blue sobre fondo oscuro
  blueSubtle: "DDF4FF",
  blueBorder: "54AEFF",

  greenLightMode: "1A7F37", // Primer Success (check verde en fondo claro)
  greenActions: "2DA44E",   // Verde botón / check principal de GitHub Actions
  greenDarkMode: "3FB950",  // Verde sobre fondo oscuro
  greenSyntax: "7EE787",    // Verde sintaxis GitHub Dark
  greenSubtle: "DAFBE1",

  redLightMode: "CF222E",   // Primer Danger (error / fail fast)
  redDarkMode: "F85149",    // Rojo sobre fondo oscuro
  redSyntax: "FF7B72",      // Rojo sintaxis GitHub Dark
  redSubtle: "FFEBE9",

  amberLightMode: "9A6700", // Primer Attention (estado queued / pendiente)
  amberActions: "BF8700",
  amberDarkMode: "D29922",
  amberSyntax: "FFA657",
  amberSubtle: "FFF8C5",

  purpleLightMode: "8250DF", // Primer Done / Merged / Runner
  purpleDarkMode: "A371F7",
  purpleSubtle: "FBEFFF",
  cyanSyntax: "79C0FF"
};

const FONT = "Segoe UI";
const MONO = "Consolas";

function addGitHubActionsTopBar(slide) {
  // Franja superior con los 3 colores icónicos del grafo de GitHub Actions: Blue -> Purple -> Green
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 4.45, h: 0.08, fill: { color: GH.actionsBlue }, line: { type: "none" } });
  slide.addShape(pptx.ShapeType.rect, { x: 4.45, y: 0, w: 4.44, h: 0.08, fill: { color: GH.purpleLightMode }, line: { type: "none" } });
  slide.addShape(pptx.ShapeType.rect, { x: 8.89, y: 0, w: 4.45, h: 0.08, fill: { color: GH.greenActions }, line: { type: "none" } });
}

function setupContentSlide(slide, sectionLabel, title, slideNum, speakerNote) {
  slide.background = { color: GH.canvasLight };
  addGitHubActionsTopBar(slide);

  // Pill de sección estilo badge de GitHub Actions
  const pillW = Math.max(2.2, sectionLabel.length * 0.125 + 0.55);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 0.28,
    w: pillW,
    h: 0.34,
    rectRadius: 0.16,
    fill: { color: GH.blueSubtle },
    line: { color: GH.blueBorder, pt: 0.9 }
  });
  slide.addText(sectionLabel.toUpperCase(), {
    x: 0.65,
    y: 0.28,
    w: pillW,
    h: 0.34,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: GH.blueLightMode,
    align: "center",
    valign: "middle",
    margin: 0
  });

  // Título principal
  slide.addText(title, {
    x: 0.65,
    y: 0.68,
    w: 12.03,
    h: 0.65,
    fontFace: FONT,
    fontSize: 32,
    bold: true,
    color: GH.fgDefault,
    valign: "middle",
    margin: 0
  });

  // Separador Primer
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.65,
    y: 1.36,
    w: 12.03,
    h: 0.02,
    fill: { color: GH.borderLight },
    line: { type: "none" }
  });

  // Pie de página uniforme
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.65,
    y: 7.02,
    w: 12.03,
    h: 0.015,
    fill: { color: GH.borderLight },
    line: { type: "none" }
  });
  slide.addText("UCAB · Fundamentos de Desarrollo de Software · Grupo 3 (Carlos Zahalka y Dylan Hernández)", {
    x: 0.65,
    y: 7.06,
    w: 10.0,
    h: 0.32,
    fontFace: FONT,
    fontSize: 11,
    color: GH.fgMuted,
    valign: "middle",
    margin: 0
  });
  slide.addText(`${slideNum} / 12`, {
    x: 11.4,
    y: 7.06,
    w: 1.28,
    h: 0.32,
    fontFace: FONT,
    fontSize: 11,
    bold: true,
    color: GH.fgDefault,
    align: "right",
    valign: "middle",
    margin: 0
  });

  if (speakerNote) {
    slide.addNotes(speakerNote);
  }
}

function addCard(slide, { x, y, w, h, fill = GH.white, border = GH.borderLight, topBarColor = null, radius = 0.08 }) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: radius,
    fill: { color: fill },
    line: { color: border, pt: 1 }
  });
  if (topBarColor) {
    slide.addShape(pptx.ShapeType.rect, {
      x: x + 0.02,
      y: y + 0.02,
      w: w - 0.04,
      h: 0.1,
      fill: { color: topBarColor },
      line: { type: "none" }
    });
  }
}

function addArrow(slide, x, y, w = 0.38, h = 0.3, color = GH.fgMuted) {
  slide.addShape(pptx.ShapeType.rightArrow, {
    x,
    y,
    w,
    h,
    fill: { color },
    line: { type: "none" }
  });
}

// ============================================================================
// SLIDE 1: PORTADA (GitHub Actions Dark — #0D1117)
// ============================================================================
{
  const s = pptx.addSlide();
  s.background = { color: GH.canvasDark };
  addGitHubActionsTopBar(s);

  // Barra lateral acento GitHub Actions Blue
  s.addShape(pptx.ShapeType.rect, {
    x: 0.7,
    y: 0.9,
    w: 0.1,
    h: 4.35,
    fill: { color: GH.actionsBlue },
    line: { type: "none" }
  });

  // Encabezado institucional
  s.addText("UNIVERSIDAD CATÓLICA ANDRÉS BELLO (UCAB)", {
    x: 1.0,
    y: 0.85,
    w: 8.1,
    h: 0.38,
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: GH.blueDarkMode,
    margin: 0
  });
  s.addText("Facultad de Ingeniería · Escuela de Ingeniería Informática\nCátedra: Fundamentos de Desarrollo de Software", {
    x: 1.0,
    y: 1.25,
    w: 8.1,
    h: 0.65,
    fontFace: FONT,
    fontSize: 15,
    color: GH.fgMutedDark,
    margin: 0
  });

  // Título principal
  s.addText("Integración Continua y\nEntrega o Despliegue Continuo\ncon GitHub Actions", {
    x: 1.0,
    y: 2.1,
    w: 8.0,
    h: 2.25,
    fontFace: FONT,
    fontSize: 38,
    bold: true,
    color: GH.fgOnDark,
    valign: "middle",
    margin: 0
  });

  // Subtítulo estilo gancho
  s.addText("De «en mi máquina funciona» a código seguro en producción", {
    x: 1.0,
    y: 4.5,
    w: 8.1,
    h: 0.55,
    fontFace: FONT,
    fontSize: 20.5,
    italic: true,
    color: GH.greenSyntax,
    margin: 0
  });

  // Grafo de Jobs estilo interfaz oficial de GitHub Actions a la derecha
  const nodes = [
    { icon: "▶", label: "1. Código Python", color: GH.actionsBlue },
    { icon: "✓", label: "2. Integración (CI)", color: GH.purpleDarkMode },
    { icon: "●", label: "3. Artefacto (Build)", color: GH.amberDarkMode },
    { icon: "✓", label: "4. Producción (CD)", color: GH.greenDarkMode }
  ];
  nodes.forEach((n, idx) => {
    const ny = 1.2 + idx * 1.1;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 9.25,
      y: ny,
      w: 3.38,
      h: 0.74,
      rectRadius: 0.12,
      fill: { color: GH.surfaceDark },
      line: { color: GH.borderDark, pt: 1.5 }
    });
    // Insignia circular de estado estilo GitHub Actions
    s.addShape(pptx.ShapeType.ellipse, {
      x: 9.42,
      y: ny + 0.16,
      w: 0.42,
      h: 0.42,
      fill: { color: n.color },
      line: { type: "none" }
    });
    s.addText(n.icon, {
      x: 9.42,
      y: ny + 0.16,
      w: 0.42,
      h: 0.42,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: GH.canvasDark,
      align: "center",
      valign: "middle",
      margin: 0
    });
    s.addText(n.label, {
      x: 9.95,
      y: ny,
      w: 2.58,
      h: 0.74,
      fontFace: FONT,
      fontSize: 16.5,
      bold: true,
      color: GH.fgOnDark,
      valign: "middle",
      margin: 0
    });
    if (idx < nodes.length - 1) {
      s.addShape(pptx.ShapeType.downArrow, {
        x: 10.8,
        y: ny + 0.79,
        w: 0.28,
        h: 0.26,
        fill: { color: GH.borderDark },
        line: { type: "none" }
      });
    }
  });

  // Tarjeta inferior de integrantes y cátedra
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.7,
    y: 5.55,
    w: 11.93,
    h: 1.32,
    rectRadius: 0.1,
    fill: { color: GH.surfaceDark },
    line: { color: GH.borderDark, pt: 1.25 }
  });
  s.addText("Grupo 3:  Carlos Zahalka  ·  Dylan Hernández", {
    x: 1.0,
    y: 5.72,
    w: 11.3,
    h: 0.45,
    fontFace: FONT,
    fontSize: 22,
    bold: true,
    color: GH.fgOnDark,
    margin: 0
  });
  s.addText("Profesor: Joselito De Sousa     |     Tema 3     |     Diciembre 2026", {
    x: 1.0,
    y: 6.24,
    w: 11.3,
    h: 0.42,
    fontFace: FONT,
    fontSize: 17,
    color: GH.fgMutedDark,
    margin: 0
  });

  s.addNotes(
    "TIEMPO: 0:30 min | EXPOSITORES: Carlos Zahalka (presenta tema y equipo) y Dylan Hernández (saluda).\n" +
    "Carlos: Buenas tardes profesor Joselito y compañeros. Somos el Grupo 3, conformado por Dylan Hernández y mi persona, Carlos Zahalka. Hoy hablaremos sobre cómo llevar código Python de forma automática y segura a producción usando CI/CD y GitHub Actions."
  );
}

// ============================================================================
// SLIDE 2: OBJETIVO
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Objetivo",
    "¿Qué aprenderemos hoy?",
    2,
    "TIEMPO: 1:00 min | EXPOSITOR: Carlos Zahalka.\n" +
    "Definir SDLC al hablar (Ciclo de Vida de Desarrollo de Software). Explicar que no será solo teoría: al final verán en vivo un proyecto en Python compilarse, probarse y desplegarse solo."
  );

  s.addText("Al finalizar esta exposición, la audiencia podrá:", {
    x: 0.65,
    y: 1.55,
    w: 12.0,
    h: 0.48,
    fontFace: FONT,
    fontSize: 24,
    color: GH.fgMuted,
    margin: 0
  });

  const goals = [
    {
      num: "01",
      color: GH.blueLightMode,
      bg: GH.blueSubtle,
      text: "Comprender qué problema resuelve CI/CD y cómo se integra en el Ciclo de Vida de Desarrollo de Software (SDLC)."
    },
    {
      num: "02",
      color: GH.purpleLightMode,
      bg: GH.purpleSubtle,
      text: "Identificar los componentes de GitHub Actions y diferenciar Entrega Continua de Despliegue Continuo."
    },
    {
      num: "03",
      color: GH.greenLightMode,
      bg: GH.greenSubtle,
      text: "Verificar en vivo un flujo en Python que valida, compila y publica una aplicación web al subir cambios."
    }
  ];

  goals.forEach((g, i) => {
    const gy = 2.2 + i * 1.55;
    addCard(s, { x: 0.65, y: gy, w: 12.03, h: 1.32, fill: GH.white, border: GH.borderLight });
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.88,
      y: gy + 0.22,
      w: 0.95,
      h: 0.88,
      rectRadius: 0.14,
      fill: { color: g.bg },
      line: { color: g.color, pt: 1.5 }
    });
    s.addText(g.num, {
      x: 0.88,
      y: gy + 0.22,
      w: 0.95,
      h: 0.88,
      fontFace: FONT,
      fontSize: 28,
      bold: true,
      color: g.color,
      align: "center",
      valign: "middle",
      margin: 0
    });
    s.addText(g.text, {
      x: 2.05,
      y: gy + 0.14,
      w: 10.4,
      h: 1.04,
      fontFace: FONT,
      fontSize: 24,
      color: GH.fgDefault,
      valign: "middle",
      margin: 0
    });
  });
}

// ============================================================================
// SLIDE 3: PROBLEMA O NECESIDAD (Knight Capital 2012)
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Problema o Necesidad",
    "El costo real de desplegar manualmente",
    3,
    "TIEMPO: 2:00 min | EXPOSITOR: Carlos Zahalka.\n" +
    "Contar la historia completa del 1 de agosto de 2012 (Knight Capital Group): su sistema bursátil corría en 8 servidores. Al actualizar por SSH manualmente, un técnico actualizó 7 y olvidó el octavo. Al abrir la bolsa, ese servidor ejecutó código viejo y perdieron $440 millones en 45 minutos. Definir SSH (Secure Shell). Conectar con 'en mi máquina sí funciona' y el miedo a subir cambios un viernes."
  );

  // Columna Izquierda: Problemas cotidianos
  addCard(s, { x: 0.65, y: 1.56, w: 5.75, h: 4.46, fill: GH.white, border: GH.borderLight, topBarColor: GH.redLightMode });
  s.addText("El riesgo del proceso manual", {
    x: 0.92,
    y: 1.78,
    w: 5.2,
    h: 0.46,
    fontFace: FONT,
    fontSize: 25,
    bold: true,
    color: GH.redLightMode,
    margin: 0
  });
  s.addText(
    [
      { text: "«En mi máquina sí funciona»: ", options: { bold: true, bullet: true } },
      { text: "integrar cambios tarde causa conflictos y fallos.", options: { breakLine: true } },
      { text: "Despliegues por SSH (Secure Shell): ", options: { bold: true, bullet: true } },
      { text: "copiar archivos a mano depende de la memoria humana.", options: { breakLine: true } },
      { text: "Miedo a publicar cambios: ", options: { bold: true, bullet: true } },
      { text: "sin pruebas automáticas, el usuario descubre los errores.", options: {} }
    ],
    {
      x: 0.92,
      y: 2.36,
      w: 5.25,
      h: 3.45,
      fontFace: FONT,
      fontSize: 22,
      color: GH.fgDefault,
      valign: "top",
      paraSpaceAfter: 12,
      margin: 0
    }
  );

  // Columna Derecha: Caso Real Knight Capital (GitHub Dark #0D1117)
  addCard(s, { x: 6.68, y: 1.56, w: 6.0, h: 4.46, fill: GH.canvasDark, border: GH.borderDark });
  s.addText("CASO REAL · KNIGHT CAPITAL (2012)", {
    x: 6.98,
    y: 1.76,
    w: 5.4,
    h: 0.35,
    fontFace: FONT,
    fontSize: 15,
    bold: true,
    color: GH.amberDarkMode,
    margin: 0
  });
  s.addText("$440 millones", {
    x: 6.98,
    y: 2.1,
    w: 5.4,
    h: 0.72,
    fontFace: FONT,
    fontSize: 44,
    bold: true,
    color: GH.redDarkMode,
    margin: 0
  });
  s.addText("perdidos en solo 45 minutos", {
    x: 6.98,
    y: 2.82,
    w: 5.4,
    h: 0.45,
    fontFace: FONT,
    fontSize: 24,
    bold: true,
    color: GH.fgOnDark,
    margin: 0
  });

  // Mini diagrama de los 8 servidores (7 verdes GitHub Actions, 1 rojo fallo)
  for (let i = 0; i < 8; i++) {
    const isFailed = i === 7;
    const sx = 6.98 + i * 0.67;
    s.addShape(pptx.ShapeType.roundRect, {
      x: sx,
      y: 3.43,
      w: 0.56,
      h: 0.65,
      rectRadius: 0.08,
      fill: { color: isFailed ? GH.redLightMode : GH.greenActions },
      line: { color: isFailed ? GH.redDarkMode : GH.greenDarkMode, pt: 1.25 }
    });
    s.addText(isFailed ? "S8\n✗" : `S${i + 1}\n✓`, {
      x: sx,
      y: 3.43,
      w: 0.56,
      h: 0.65,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: GH.white,
      align: "center",
      valign: "middle",
      margin: 0
    });
  }

  s.addText("Un técnico actualizó 7 de 8 servidores a mano y olvidó el 8.º. Ese servidor ejecutó código antiguo en plena apertura bursátil.", {
    x: 6.98,
    y: 4.28,
    w: 5.42,
    h: 1.55,
    fontFace: FONT,
    fontSize: 22,
    color: GH.fgOnDark,
    valign: "top",
    margin: 0
  });

  // Franja conclusión inferior (GitHub Actions Blue Subtle)
  addCard(s, { x: 0.65, y: 6.18, w: 12.03, h: 0.68, fill: GH.blueSubtle, border: GH.blueBorder });
  s.addText("Automatizar elimina errores repetitivos y hace cada despliegue confiable.", {
    x: 0.85,
    y: 6.18,
    w: 11.63,
    h: 0.68,
    fontFace: FONT,
    fontSize: 23,
    bold: true,
    color: GH.blueLightMode,
    align: "center",
    valign: "middle",
    margin: 0
  });
}

// ============================================================================
// SLIDE 4: FUNDAMENTOS (1/2) — Fábrica de Software y SDLC
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Fundamentos",
    "CI/CD: Una fábrica de software automatizada",
    4,
    "TIEMPO: 2:00 min | EXPOSITOR: Carlos Zahalka.\n" +
    "Usar la analogía completa de la fábrica de software: código = materia prima, app = producto final. Definir CI (Integración Continua / Continuous Integration) como Control de Calidad y CD (Entrega/Despliegue Continuo / Continuous Delivery o Deployment) como Logística y Despacho. Señalar su relación con el SDLC y dar pase a Dylan."
  );

  // Card CI
  addCard(s, { x: 0.65, y: 1.52, w: 5.8, h: 3.36, fill: GH.white, border: GH.actionsBlue, topBarColor: GH.actionsBlue });
  s.addText("CI · Integración Continua", {
    x: 0.9,
    y: 1.72,
    w: 5.3,
    h: 0.44,
    fontFace: FONT,
    fontSize: 25,
    bold: true,
    color: GH.blueLightMode,
    margin: 0
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.9,
    y: 2.2,
    w: 3.9,
    h: 0.36,
    rectRadius: 0.14,
    fill: { color: GH.blueSubtle },
    line: { color: GH.blueBorder, pt: 0.75 }
  });
  s.addText("Depto. de Control de Calidad", {
    x: 0.9,
    y: 2.2,
    w: 3.9,
    h: 0.36,
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: GH.blueLightMode,
    align: "center",
    valign: "middle",
    margin: 0
  });
  s.addText(
    [
      { text: "Integra cambios frecuentes al repositorio.", options: { bullet: true, breakLine: true } },
      { text: "Compila y corre pruebas automáticas.", options: { bullet: true, breakLine: true } },
      { text: "Detecta fallos en pocos minutos.", options: { bullet: true } }
    ],
    {
      x: 0.9,
      y: 2.68,
      w: 5.35,
      h: 2.08,
      fontFace: FONT,
      fontSize: 22,
      color: GH.fgDefault,
      paraSpaceAfter: 6,
      margin: 0
    }
  );

  // Card CD
  addCard(s, { x: 6.88, y: 1.52, w: 5.8, h: 3.36, fill: GH.white, border: GH.greenActions, topBarColor: GH.greenActions });
  s.addText("CD · Entrega y Despliegue", {
    x: 7.13,
    y: 1.72,
    w: 5.35,
    h: 0.44,
    fontFace: FONT,
    fontSize: 25,
    bold: true,
    color: GH.greenLightMode,
    margin: 0
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 7.13,
    y: 2.2,
    w: 3.9,
    h: 0.36,
    rectRadius: 0.14,
    fill: { color: GH.greenSubtle },
    line: { color: GH.greenActions, pt: 0.75 }
  });
  s.addText("Depto. de Logística y Despacho", {
    x: 7.13,
    y: 2.2,
    w: 3.9,
    h: 0.36,
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: GH.greenLightMode,
    align: "center",
    valign: "middle",
    margin: 0
  });
  s.addText(
    [
      { text: "Empaqueta el código ya verificado.", options: { bullet: true, breakLine: true } },
      { text: "Despliega de forma repetible y segura.", options: { bullet: true, breakLine: true } },
      { text: "Lleva mejoras al usuario sin pasos manuales.", options: { bullet: true } }
    ],
    {
      x: 7.13,
      y: 2.68,
      w: 5.35,
      h: 2.08,
      fontFace: FONT,
      fontSize: 22,
      color: GH.fgDefault,
      paraSpaceAfter: 6,
      margin: 0
    }
  );

  addArrow(s, 6.5, 3.05, 0.34, 0.32, GH.fgMuted);

  // Diagrama SDLC abajo
  addCard(s, { x: 0.65, y: 5.05, w: 12.03, h: 1.82, fill: GH.white, border: GH.borderLight });
  s.addText("Relación con el SDLC (Ciclo de Vida de Desarrollo de Software)", {
    x: 0.9,
    y: 5.14,
    w: 11.5,
    h: 0.38,
    fontFace: FONT,
    fontSize: 18,
    bold: true,
    color: GH.fgDefault,
    margin: 0
  });

  const sdlc = [
    { name: "Planificar", fill: "EAEEF2", text: GH.fgDefault },
    { name: "Codificar", fill: "EAEEF2", text: GH.fgDefault },
    { name: "Compilar", fill: GH.actionsBlue, text: GH.white },
    { name: "Probar", fill: GH.actionsBlue, text: GH.white },
    { name: "Empaquetar", fill: GH.greenActions, text: GH.white },
    { name: "Desplegar", fill: GH.greenActions, text: GH.white },
    { name: "Operar", fill: "EAEEF2", text: GH.fgDefault }
  ];
  sdlc.forEach((step, idx) => {
    const bx = 0.88 + idx * 1.68;
    s.addShape(pptx.ShapeType.roundRect, {
      x: bx,
      y: 5.58,
      w: 1.48,
      h: 0.68,
      rectRadius: 0.1,
      fill: { color: step.fill },
      line: { type: "none" }
    });
    s.addText(step.name, {
      x: bx,
      y: 5.58,
      w: 1.48,
      h: 0.68,
      fontFace: FONT,
      fontSize: 16,
      bold: true,
      color: step.text,
      align: "center",
      valign: "middle",
      margin: 0
    });
    if (idx < sdlc.length - 1) {
      addArrow(s, bx + 1.5, 5.83, 0.16, 0.18, GH.fgMuted);
    }
  });

  s.addShape(pptx.ShapeType.rect, { x: 4.24, y: 6.36, w: 3.16, h: 0.06, fill: { color: GH.actionsBlue }, line: { type: "none" } });
  s.addText("CI automatiza", { x: 4.24, y: 6.43, w: 3.16, h: 0.34, fontFace: FONT, fontSize: 15, bold: true, color: GH.blueLightMode, align: "center", margin: 0 });

  s.addShape(pptx.ShapeType.rect, { x: 7.6, y: 6.36, w: 3.16, h: 0.06, fill: { color: GH.greenActions }, line: { type: "none" } });
  s.addText("CD automatiza", { x: 7.6, y: 6.43, w: 3.16, h: 0.34, fontFace: FONT, fontSize: 15, bold: true, color: GH.greenLightMode, align: "center", margin: 0 });
}

// ============================================================================
// SLIDE 5: AUTOMATIZACIÓN — Artefactos y Entrega vs. Despliegue Continuo
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Automatización de la Entrega",
    "Artefactos, Entrega Continua vs. Despliegue Continuo",
    5,
    "TIEMPO: 2:00 min | EXPOSITOR: Dylan Hernández.\n" +
    "Explicar el principio 'de lo barato a lo caro' (Fail Fast): primero sintaxis y pruebas rápidas; luego compilar UNA sola vez en un artefacto inmutable (ej. dist/ o imagen Docker). Contrastar Entrega Continua (aprobación manual — banca, salud) vs Despliegue Continuo (automático — SaaS = Software as a Service). Mencionar Staging y Rollback."
  );

  addCard(s, { x: 0.65, y: 1.5, w: 12.03, h: 1.52, fill: GH.white, border: GH.borderLight });
  s.addText("Flujo «de lo barato a lo caro» (Fail Fast) y generación de artefacto único:", {
    x: 0.88,
    y: 1.58,
    w: 11.5,
    h: 0.36,
    fontFace: FONT,
    fontSize: 18,
    bold: true,
    color: GH.fgDefault,
    margin: 0
  });

  const pipe = [
    { title: "1. Sintaxis", sub: "Segundos · Barato", fill: GH.blueSubtle, border: GH.actionsBlue, txt: GH.blueLightMode },
    { title: "2. Pruebas", sub: "Valida la lógica", fill: GH.purpleSubtle, border: GH.purpleLightMode, txt: GH.purpleLightMode },
    { title: "3. Artefacto Único", sub: "Compila 1 vez (dist/)", fill: GH.amberSubtle, border: GH.amberActions, txt: GH.amberLightMode },
    { title: "4. Despliegue", sub: "Staging → Producción", fill: GH.greenSubtle, border: GH.greenActions, txt: GH.greenLightMode }
  ];
  pipe.forEach((p, idx) => {
    const px = 0.88 + idx * 2.97;
    s.addShape(pptx.ShapeType.roundRect, {
      x: px,
      y: 2.0,
      w: 2.62,
      h: 0.86,
      rectRadius: 0.1,
      fill: { color: p.fill },
      line: { color: p.border, pt: 1.5 }
    });
    s.addText(p.title, { x: px, y: 2.04, w: 2.62, h: 0.4, fontFace: FONT, fontSize: 18, bold: true, color: p.txt, align: "center", margin: 0 });
    s.addText(p.sub, { x: px, y: 2.44, w: 2.62, h: 0.36, fontFace: FONT, fontSize: 14, color: GH.fgDefault, align: "center", margin: 0 });
    if (idx < pipe.length - 1) {
      addArrow(s, px + 2.67, 2.33, 0.25, 0.22, GH.fgMuted);
    }
  });

  // Entrega Continua (Amber GitHub Actions Pending/Approval)
  addCard(s, { x: 0.65, y: 3.24, w: 5.82, h: 3.62, fill: GH.white, border: GH.amberActions, topBarColor: GH.amberActions });
  s.addText("Entrega Continua", { x: 0.9, y: 3.44, w: 5.3, h: 0.45, fontFace: FONT, fontSize: 26, bold: true, color: GH.amberLightMode, margin: 0 });
  s.addText("Continuous Delivery", { x: 0.9, y: 3.86, w: 5.3, h: 0.32, fontFace: FONT, fontSize: 16, italic: true, color: GH.fgMuted, margin: 0 });
  s.addShape(pptx.ShapeType.roundRect, { x: 0.9, y: 4.24, w: 5.3, h: 0.48, rectRadius: 0.1, fill: { color: GH.amberSubtle }, line: { color: GH.amberActions, pt: 1 } });
  s.addText("CI ✓  →  Artefacto ✓  →  Aprobación Manual  →  Prod", { x: 0.9, y: 4.24, w: 5.3, h: 0.48, fontFace: FONT, fontSize: 15, bold: true, color: GH.fgDefault, align: "center", valign: "middle", margin: 0 });
  s.addText(
    [
      { text: "Siempre listo para salir, pero un humano decide cuándo.", options: { bullet: true, breakLine: true } },
      { text: "Ideal en banca, salud o entregas coordinadas con negocio.", options: { bullet: true } }
    ],
    { x: 0.9, y: 4.86, w: 5.32, h: 1.85, fontFace: FONT, fontSize: 23, color: GH.fgDefault, paraSpaceAfter: 8, margin: 0 }
  );

  // Despliegue Continuo (Green GitHub Actions Success)
  addCard(s, { x: 6.86, y: 3.24, w: 5.82, h: 3.62, fill: GH.white, border: GH.greenActions, topBarColor: GH.greenActions });
  s.addText("Despliegue Continuo", { x: 7.11, y: 3.44, w: 5.3, h: 0.45, fontFace: FONT, fontSize: 26, bold: true, color: GH.greenLightMode, margin: 0 });
  s.addText("Continuous Deployment", { x: 7.11, y: 3.86, w: 5.3, h: 0.32, fontFace: FONT, fontSize: 16, italic: true, color: GH.fgMuted, margin: 0 });
  s.addShape(pptx.ShapeType.roundRect, { x: 7.11, y: 4.24, w: 5.3, h: 0.48, rectRadius: 0.1, fill: { color: GH.greenSubtle }, line: { color: GH.greenActions, pt: 1 } });
  s.addText("CI ✓  →  Artefacto ✓  →  Automático  →  Producción", { x: 7.11, y: 4.24, w: 5.3, h: 0.48, fontFace: FONT, fontSize: 15, bold: true, color: GH.fgDefault, align: "center", valign: "middle", margin: 0 });
  s.addText(
    [
      { text: "Todo cambio verificado se publica solo sin clics extra.", options: { bullet: true, breakLine: true } },
      { text: "Ideal en apps web y SaaS (Software as a Service) ágiles.", options: { bullet: true } }
    ],
    { x: 7.11, y: 4.86, w: 5.32, h: 1.85, fontFace: FONT, fontSize: 23, color: GH.fgDefault, paraSpaceAfter: 8, margin: 0 }
  );
}

// ============================================================================
// SLIDE 6: FUNCIONAMIENTO (1/2) — Los 5 Componentes de GitHub Actions (Python)
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Funcionamiento",
    "Los 5 componentes de GitHub Actions",
    6,
    "TIEMPO: 2:00 min | EXPOSITOR: Dylan Hernández.\n" +
    "Recorrer el diagrama de izquierda a derecha definiendo PR (Pull Request) y YAML (YAML Ain't Markup Language). Explicar que un Evento dispara el Workflow; el Workflow contiene Jobs; cada Job corre en un Runner virtual limpio en la nube y ejecuta Steps de Python en orden."
  );

  // 1. EVENTO
  addCard(s, { x: 0.65, y: 1.58, w: 2.7, h: 5.2, fill: GH.amberSubtle, border: GH.amberActions, topBarColor: GH.amberActions });
  s.addText("1. Evento", { x: 0.82, y: 1.82, w: 2.36, h: 0.45, fontFace: FONT, fontSize: 25, bold: true, color: GH.amberLightMode, margin: 0 });
  s.addText("Disparador que inicia el flujo automático.", { x: 0.82, y: 2.35, w: 2.36, h: 1.15, fontFace: FONT, fontSize: 21, color: GH.fgDefault, margin: 0 });
  s.addText("Ejemplos:", { x: 0.82, y: 3.65, w: 2.36, h: 0.35, fontFace: FONT, fontSize: 18, bold: true, color: GH.fgDefault, margin: 0 });
  const evList = ["push a main", "pull_request (PR)", "workflow_dispatch", "schedule (cron)"];
  evList.forEach((ev, idx) => {
    s.addShape(pptx.ShapeType.roundRect, { x: 0.82, y: 4.1 + idx * 0.58, w: 2.36, h: 0.46, rectRadius: 0.08, fill: { color: GH.white }, line: { color: GH.amberActions, pt: 1 } });
    s.addText(ev, { x: 0.82, y: 4.1 + idx * 0.58, w: 2.36, h: 0.46, fontFace: MONO, fontSize: 15, bold: true, color: GH.fgDefault, align: "center", valign: "middle", margin: 0 });
  });

  addArrow(s, 3.43, 3.95, 0.36, 0.34, GH.amberActions);

  // 2. WORKFLOW
  addCard(s, { x: 3.88, y: 1.58, w: 8.8, h: 5.2, fill: GH.white, border: GH.actionsBlue, topBarColor: GH.actionsBlue });
  s.addText("2. Workflow  (.github/workflows/ci-cd.yml)", { x: 4.12, y: 1.76, w: 8.35, h: 0.44, fontFace: FONT, fontSize: 24, bold: true, color: GH.blueLightMode, margin: 0 });
  s.addText("Archivo YAML (YAML Ain't Markup Language) que coordina Jobs y Runners.", { x: 4.12, y: 2.2, w: 8.35, h: 0.38, fontFace: FONT, fontSize: 18, color: GH.fgMuted, margin: 0 });

  // Runner + Job A (CI Python)
  addCard(s, { x: 4.08, y: 2.7, w: 3.88, h: 3.84, fill: GH.purpleSubtle, border: GH.purpleLightMode });
  s.addText("5. Runner: ubuntu-latest", { x: 4.24, y: 2.8, w: 3.56, h: 0.38, fontFace: FONT, fontSize: 17, bold: true, color: GH.purpleLightMode, margin: 0 });
  addCard(s, { x: 4.24, y: 3.24, w: 3.56, h: 3.12, fill: GH.white, border: GH.purpleLightMode });
  s.addText("3. Job: ci-test", { x: 4.38, y: 3.34, w: 3.28, h: 0.4, fontFace: FONT, fontSize: 21, bold: true, color: GH.fgDefault, margin: 0 });
  s.addText("4. Steps (pasos en orden):", { x: 4.38, y: 3.76, w: 3.28, h: 0.34, fontFace: FONT, fontSize: 16, bold: true, color: GH.fgMuted, margin: 0 });
  const stepsA = ["uses: actions/setup-python@v7", "run: python -m compileall", "run: python -m unittest"];
  stepsA.forEach((st, idx) => {
    s.addShape(pptx.ShapeType.roundRect, { x: 4.38, y: 4.18 + idx * 0.68, w: 3.28, h: 0.54, rectRadius: 0.08, fill: { color: GH.canvasLight }, line: { color: GH.borderLight, pt: 1 } });
    s.addText(st, { x: 4.46, y: 4.18 + idx * 0.68, w: 3.12, h: 0.54, fontFace: MONO, fontSize: 13.5, color: GH.fgDefault, valign: "middle", margin: 0 });
  });

  addArrow(s, 8.12, 4.48, 0.36, 0.28, GH.actionsBlue);
  s.addText("needs", { x: 7.98, y: 4.12, w: 0.64, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: GH.blueLightMode, align: "center", margin: 0 });

  // Runner + Job B (Build & Deploy Python)
  addCard(s, { x: 8.62, y: 2.7, w: 3.86, h: 3.84, fill: GH.greenSubtle, border: GH.greenActions });
  s.addText("5. Runner: ubuntu-latest", { x: 8.78, y: 2.8, w: 3.54, h: 0.38, fontFace: FONT, fontSize: 17, bold: true, color: GH.greenLightMode, margin: 0 });
  addCard(s, { x: 8.78, y: 3.24, w: 3.54, h: 3.12, fill: GH.white, border: GH.greenActions });
  s.addText("3. Job: build y deploy", { x: 8.92, y: 3.34, w: 3.26, h: 0.4, fontFace: FONT, fontSize: 21, bold: true, color: GH.fgDefault, margin: 0 });
  s.addText("4. Steps (pasos en orden):", { x: 8.92, y: 3.76, w: 3.26, h: 0.34, fontFace: FONT, fontSize: 16, bold: true, color: GH.fgMuted, margin: 0 });
  const stepsB = ["run: python -m app.build", "uses: upload-pages-artifact", "uses: deploy-pages@v5"];
  stepsB.forEach((st, idx) => {
    s.addShape(pptx.ShapeType.roundRect, { x: 8.92, y: 4.18 + idx * 0.68, w: 3.26, h: 0.54, rectRadius: 0.08, fill: { color: GH.canvasLight }, line: { color: GH.borderLight, pt: 1 } });
    s.addText(st, { x: 9.0, y: 4.18 + idx * 0.68, w: 3.1, h: 0.54, fontFace: MONO, fontSize: 13.5, color: GH.fgDefault, valign: "middle", margin: 0 });
  });
}

// ============================================================================
// SLIDE 7: FUNCIONAMIENTO (2/2) — Anatomía YAML (GitHub Dark Code Theme)
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Funcionamiento",
    "Anatomía del flujo real en YAML (Python)",
    7,
    "TIEMPO: 1:30 min | EXPOSITOR: Dylan Hernández.\n" +
    "Mostrar cómo el diagrama anterior se traduce en 20 líneas limpias en Python. Justificar las 3 decisiones clave: on: (valida PR sin desplegar), needs: (escudo Fail Fast con compileall y unittest), uses: (versiones fijas @v7 y @v5 para seguridad). Dar pase a Carlos para el caso práctico."
  );

  // Editor GitHub Dark (#0D1117 + barra #161B22)
  addCard(s, { x: 0.65, y: 1.54, w: 6.85, h: 5.3, fill: GH.canvasDark, border: GH.borderDark });
  s.addShape(pptx.ShapeType.rect, { x: 0.65, y: 1.54, w: 6.85, h: 0.44, fill: { color: GH.surfaceDark }, line: { color: GH.borderDark, pt: 0.75 } });
  s.addText(".github/workflows/ci-cd.yml", { x: 0.88, y: 1.56, w: 6.4, h: 0.4, fontFace: MONO, fontSize: 15, bold: true, color: GH.blueDarkMode, valign: "middle", margin: 0 });

  const codeLines = [
    { text: "on:\n", options: { color: GH.amberSyntax, bold: true } },
    { text: "  push:         { branches: [\"main\"] }\n", options: { color: GH.fgOnDark } },
    { text: "  pull_request: { branches: [\"main\"] }\n", options: { color: GH.fgOnDark } },
    { text: "jobs:\n", options: { color: GH.amberSyntax, bold: true } },
    { text: "  ci-test:\n", options: { color: GH.cyanSyntax, bold: true } },
    { text: "    runs-on: ubuntu-latest\n", options: { color: GH.fgMutedDark } },
    { text: "    steps:\n", options: { color: GH.fgMutedDark } },
    { text: "      - uses: actions/checkout@v7\n", options: { color: GH.greenSyntax } },
    { text: "      - uses: actions/setup-python@v7\n", options: { color: GH.greenSyntax } },
    { text: "      - run: python -m compileall -q app tests\n", options: { color: GH.fgOnDark } },
    { text: "      - run: python -m unittest discover -s tests\n", options: { color: GH.fgOnDark } },
    { text: "  build-artifact:\n", options: { color: GH.cyanSyntax, bold: true } },
    { text: "    needs: ci-test\n", options: { color: GH.redSyntax, bold: true } },
    { text: "    steps:\n", options: { color: GH.fgMutedDark } },
    { text: "      - run: python -m app.build\n", options: { color: GH.fgOnDark } },
    { text: "      - uses: actions/upload-pages-artifact@v5\n", options: { color: GH.greenSyntax } },
    { text: "  deploy-pages:\n", options: { color: GH.cyanSyntax, bold: true } },
    { text: "    needs: build-artifact\n", options: { color: GH.redSyntax, bold: true } },
    { text: "    steps:\n", options: { color: GH.fgMutedDark } },
    { text: "      - uses: actions/deploy-pages@v5", options: { color: GH.greenSyntax } }
  ];

  s.addText(codeLines, { x: 0.85, y: 2.04, w: 6.48, h: 4.7, fontFace: MONO, fontSize: 13, valign: "top", margin: 0 });

  const notesRight = [
    { title: "on: — Control del disparador", body: "Valida cada PR y solo despliega cambios en main.", color: GH.amberLightMode, bar: GH.amberActions },
    { title: "needs: — Escudo Fail Fast", body: "Si falla sintaxis o unittest, nunca publica errores.", color: GH.redLightMode, bar: GH.redLightMode },
    { title: "uses: — Acciones con versión", body: "Fijar @v7 y @v5 asegura ejecuciones reproducibles.", color: GH.greenLightMode, bar: GH.greenActions }
  ];

  notesRight.forEach((nr, idx) => {
    const ny = 1.54 + idx * 1.82;
    addCard(s, { x: 7.75, y: ny, w: 4.93, h: 1.64, fill: GH.white, border: GH.borderLight, topBarColor: nr.bar });
    s.addText(nr.title, { x: 7.98, y: ny + 0.22, w: 4.48, h: 0.4, fontFace: FONT, fontSize: 21, bold: true, color: nr.color, margin: 0 });
    s.addText(nr.body, { x: 7.98, y: ny + 0.68, w: 4.48, h: 0.82, fontFace: FONT, fontSize: 21, color: GH.fgDefault, valign: "top", margin: 0 });
  });
}

// ============================================================================
// SLIDE 8: EJEMPLO PRÁCTICO (1/2) — Preparación y Contexto (Python)
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Ejemplo Práctico",
    "Caso práctico: TaskFlow UCAB en Python",
    8,
    "TIEMPO: 1:30 min | EXPOSITOR: Carlos Zahalka.\n" +
    "Cubre 'Preparación y contexto (1 pt)': (1) qué problema resuelve TaskFlow UCAB, (2) qué necesita (Python 3.12 con librería estándar — cero dependencias externas para velocidad y cero fallos de terceros, 5 pruebas con unittest, compilador app/build.py y GitHub Pages), y (3) cuál es el resultado esperado."
  );

  const cols = [
    {
      tag: "1. PROBLEMA",
      title: "¿Qué resuelve?",
      color: GH.redLightMode,
      bg: GH.redSubtle,
      bullets: [
        "Publicar cambios a mano consume tiempo y permite olvidos.",
        "Queremos garantizar que ninguna actualización rompa la lógica Python."
      ]
    },
    {
      tag: "2. REQUISITOS",
      title: "¿Qué necesita?",
      color: GH.purpleLightMode,
      bg: GH.purpleSubtle,
      bullets: [
        "Repo en GitHub con Python 3.12 (stdlib).",
        "5 pruebas (unittest) y script app/build.py.",
        "Workflow YAML y GitHub Pages activo."
      ]
    },
    {
      tag: "3. META",
      title: "Resultado esperado",
      color: GH.greenLightMode,
      bg: GH.greenSubtle,
      bullets: [
        "Al hacer git push, corre CI, se compila dist/ y se despliega solo.",
        "La web muestra versión, Python, commit y Run # en vivo."
      ]
    }
  ];

  cols.forEach((col, idx) => {
    const cx = 0.65 + idx * 4.12;
    addCard(s, { x: cx, y: 1.62, w: 3.8, h: 5.15, fill: GH.white, border: GH.borderLight, topBarColor: col.color });

    s.addShape(pptx.ShapeType.roundRect, { x: cx + 0.22, y: 1.9, w: 2.0, h: 0.36, rectRadius: 0.14, fill: { color: col.bg }, line: { type: "none" } });
    s.addText(col.tag, { x: cx + 0.22, y: 1.9, w: 2.0, h: 0.36, fontFace: FONT, fontSize: 13, bold: true, color: col.color, align: "center", valign: "middle", margin: 0 });
    s.addText(col.title, { x: cx + 0.22, y: 2.38, w: 3.36, h: 0.48, fontFace: FONT, fontSize: 25, bold: true, color: GH.fgDefault, margin: 0 });

    s.addText(
      col.bullets.map((b, bi) => ({ text: b, options: { bullet: true, breakLine: bi < col.bullets.length - 1 } })),
      { x: cx + 0.22, y: 3.0, w: 3.36, h: 3.55, fontFace: FONT, fontSize: 23, color: GH.fgDefault, paraSpaceAfter: 12, valign: "top", margin: 0 }
    );
  });
}

// ============================================================================
// SLIDE 9: EJEMPLO PRÁCTICO (2/2) — Demostración en Vivo y Verificación
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Demostración Funcional",
    "Demostración en vivo: ejecución y verificación",
    9,
    "TIEMPO: 4:00 min | EXPOSITORES: Carlos (Pasos 1 y 4) y Dylan (Pasos 2 y 3).\n" +
    "CAMBIAR A VS CODE Y EL NAVEGADOR. Carlos edita app/config.py (v1.0.0 -> v1.1.0), hace commit y git push. Dylan abre la pestaña Actions, narra ci-test -> build-artifact -> deploy-pages, abre logs de unittest (Ran 5 tests OK) y señala el artefacto github-pages. Carlos recarga GitHub Pages y confirma v1.1.0, Python 3.12, Commit SHA y Run #. Respaldo listo en capturas/video."
  );

  const stepsDemo = [
    { num: "1", owner: "Carlos", title: "Editar y hacer Push", desc: "Editamos app/config.py (v1.0.0 → v1.1.0) y ejecutamos git push.", color: GH.actionsBlue },
    { num: "2", owner: "Dylan", title: "Ejecución en Actions", desc: "Observamos en vivo los 3 jobs en cadena: ci-test → build-artifact → deploy-pages.", color: GH.purpleLightMode },
    { num: "3", owner: "Dylan", title: "Logs y Artefacto", desc: "Verificamos las 5 pruebas unittest en verde y el paquete dist/ como artefacto.", color: GH.amberActions },
    { num: "4", owner: "Carlos", title: "Validar Producción", desc: "Recargamos GitHub Pages y confirmamos versión, Commit y Run # en vivo.", color: GH.greenActions }
  ];

  stepsDemo.forEach((st, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const sx = 0.65 + col * 6.18;
    const sy = 1.58 + row * 2.22;

    addCard(s, { x: sx, y: sy, w: 5.85, h: 2.0, fill: GH.white, border: GH.borderLight, topBarColor: st.color });
    s.addShape(pptx.ShapeType.ellipse, { x: sx + 0.22, y: sy + 0.3, w: 0.62, h: 0.62, fill: { color: st.color }, line: { type: "none" } });
    s.addText(st.num, { x: sx + 0.22, y: sy + 0.3, w: 0.62, h: 0.62, fontFace: FONT, fontSize: 22, bold: true, color: GH.white, align: "center", valign: "middle", margin: 0 });
    s.addText(`${st.title}  (${st.owner})`, { x: sx + 0.98, y: sy + 0.32, w: 4.65, h: 0.45, fontFace: FONT, fontSize: 22, bold: true, color: GH.fgDefault, margin: 0 });
    s.addText(st.desc, { x: sx + 0.22, y: sy + 1.02, w: 5.4, h: 0.86, fontFace: FONT, fontSize: 21, color: GH.fgSubtle, valign: "top", margin: 0 });
  });

  // Banner inferior GitHub Dark
  addCard(s, { x: 0.65, y: 6.1, w: 12.03, h: 0.72, fill: GH.canvasDark, border: GH.borderDark });
  s.addText("▶   DEMO EN VIVO: Python + GitHub Actions + GitHub Pages   |   Respaldo listo", {
    x: 0.85,
    y: 6.1,
    w: 11.63,
    h: 0.72,
    fontFace: FONT,
    fontSize: 20,
    bold: true,
    color: GH.blueDarkMode,
    align: "center",
    valign: "middle",
    margin: 0
  });
}

// ============================================================================
// SLIDE 10: ANÁLISIS
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Análisis",
    "Ventajas, limitaciones y cuándo conviene usarlo",
    10,
    "TIEMPO: 1:30 min | EXPOSITOR: Dylan Hernández.\n" +
    "Conectar con el enfoque de Torti Code ('lo estás haciendo mal'): automatizar sin pruebas solo entrega errores más rápido. Destacar cómo CI/CD mejora la experiencia del desarrollador y del usuario final. Cerrar aclarando cuándo sí y cuándo no conviene."
  );

  addCard(s, { x: 0.65, y: 1.54, w: 5.82, h: 3.45, fill: GH.white, border: GH.greenActions, topBarColor: GH.greenActions });
  s.addText("Ventajas y mejor experiencia", { x: 0.9, y: 1.76, w: 5.3, h: 0.45, fontFace: FONT, fontSize: 25, bold: true, color: GH.greenLightMode, margin: 0 });
  s.addText(
    [
      { text: "Menos errores humanos y despliegues sin estrés.", options: { bullet: true, breakLine: true } },
      { text: "Feedback inmediato al equipo y mejoras constantes al usuario.", options: { bullet: true, breakLine: true } },
      { text: "Historial auditable y fácil vuelta atrás (rollback).", options: { bullet: true } }
    ],
    { x: 0.9, y: 2.34, w: 5.35, h: 2.5, fontFace: FONT, fontSize: 23, color: GH.fgDefault, paraSpaceAfter: 8, margin: 0 }
  );

  addCard(s, { x: 6.86, y: 1.54, w: 5.82, h: 3.45, fill: GH.white, border: GH.redLightMode, topBarColor: GH.redLightMode });
  s.addText("Limitaciones y errores comunes", { x: 7.11, y: 1.76, w: 5.35, h: 0.45, fontFace: FONT, fontSize: 25, bold: true, color: GH.redLightMode, margin: 0 });
  s.addText(
    [
      { text: "Sin pruebas confiables, solo automatizas errores.", options: { bullet: true, breakLine: true } },
      { text: "Pruebas inestables (flaky tests) bloquean el flujo.", options: { bullet: true, breakLine: true } },
      { text: "Requiere configuración inicial y control de minutos en nube.", options: { bullet: true } }
    ],
    { x: 7.11, y: 2.34, w: 5.35, h: 2.5, fontFace: FONT, fontSize: 23, color: GH.fgDefault, paraSpaceAfter: 8, margin: 0 }
  );

  addCard(s, { x: 0.65, y: 5.18, w: 12.03, h: 1.66, fill: GH.blueSubtle, border: GH.blueBorder });
  s.addText("¿Dónde y cuándo conviene utilizarlo?", { x: 0.9, y: 5.26, w: 11.5, h: 0.36, fontFace: FONT, fontSize: 20, bold: true, color: GH.blueLightMode, margin: 0 });
  s.addText("✓  SÍ conviene: proyectos en equipo, apps web/API y entregas frecuentes.", { x: 0.9, y: 5.7, w: 11.5, h: 0.44, fontFace: FONT, fontSize: 21, bold: true, color: GH.greenLightMode, margin: 0 });
  s.addText("✗  NO es prioritario: scripts desechables de un solo uso o prototipos locales.", { x: 0.9, y: 6.22, w: 11.5, h: 0.44, fontFace: FONT, fontSize: 21, color: GH.fgSubtle, margin: 0 });
}

// ============================================================================
// SLIDE 11: CONCLUSIONES
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Conclusiones",
    "Tres aprendizajes clave",
    11,
    "TIEMPO: 1:00 min | EXPOSITOR: Carlos Zahalka.\n" +
    "Cerrar conectando cada conclusión directamente con los 3 objetivos planteados al inicio. Enfatizar que CI/CD resuelve el riesgo manual, GitHub Actions lo hace accesible en proyectos reales y su poder depende de escribir buenas pruebas."
  );

  const conclusions = [
    { num: "1", color: GH.actionsBlue, title: "Automatizar protege el producto y al equipo", body: "CI/CD elimina pasos manuales riesgosos y detecta fallos en el ciclo de desarrollo antes de afectar al usuario." },
    { num: "2", color: GH.purpleLightMode, title: "GitHub Actions integra todo junto al código", body: "Con eventos, workflows, jobs, steps y runners podemos probar, generar artefactos y desplegar de forma reproducible." },
    { num: "3", color: GH.greenActions, title: "Mejor experiencia respaldada por pruebas", body: "Entregar más rápido y con confianza eleva la calidad del software, siempre que existan pruebas automatizadas sólidas." }
  ];

  conclusions.forEach((c, idx) => {
    const cy = 1.62 + idx * 1.76;
    addCard(s, { x: 0.65, y: cy, w: 12.03, h: 1.54, fill: GH.white, border: GH.borderLight });
    s.addShape(pptx.ShapeType.rect, { x: 0.65, y: cy, w: 0.16, h: 1.54, fill: { color: c.color }, line: { type: "none" } });
    s.addText(c.num, { x: 0.95, y: cy + 0.15, w: 0.75, h: 1.24, fontFace: FONT, fontSize: 40, bold: true, color: c.color, align: "center", valign: "middle", margin: 0 });
    s.addText(c.title, { x: 1.85, y: cy + 0.16, w: 10.6, h: 0.44, fontFace: FONT, fontSize: 24, bold: true, color: GH.fgDefault, margin: 0 });
    s.addText(c.body, { x: 1.85, y: cy + 0.64, w: 10.6, h: 0.8, fontFace: FONT, fontSize: 22, color: GH.fgSubtle, valign: "top", margin: 0 });
  });
}

// ============================================================================
// SLIDE 12: REFERENCIAS Y VERSIONES (Python 3.12 + GitHub Actions)
// ============================================================================
{
  const s = pptx.addSlide();
  setupContentSlide(
    s,
    "Referencias",
    "Fuentes oficiales y versiones utilizadas",
    12,
    "TIEMPO: 0:30 min | EXPOSITOR: Dylan Hernández.\n" +
    "Señalar que toda la implementación se basó en documentación oficial de GitHub y Python 3.12, indicando explícitamente las versiones usadas. Agradecer al profesor Joselito De Sousa y a los compañeros, y abrir espacio para preguntas."
  );

  addCard(s, { x: 0.65, y: 1.54, w: 7.55, h: 5.28, fill: GH.white, border: GH.borderLight, topBarColor: GH.actionsBlue });
  s.addText("Documentación oficial y referencias", { x: 0.9, y: 1.76, w: 7.05, h: 0.42, fontFace: FONT, fontSize: 22, bold: true, color: GH.blueLightMode, margin: 0 });
  s.addText(
    [
      { text: "GitHub Docs. ", options: { bold: true } },
      { text: "Understanding GitHub Actions & GitHub Pages Deployment. docs.github.com/actions", options: { breakLine: true } },
      { text: "Python Software Foundation. ", options: { bold: true } },
      { text: "Python 3.12 Documentation — unittest & compileall. docs.python.org/3.12/library/unittest.html", options: { breakLine: true } },
      { text: "Fowler, M. ", options: { bold: true } },
      { text: "Continuous Integration. martinfowler.com/articles/continuousIntegration.html", options: { breakLine: true } },
      { text: "U.S. SEC (2013). ", options: { bold: true } },
      { text: "Order Instituting Proceedings: Knight Capital Americas LLC (Incidente 2012). sec.gov", options: { breakLine: true } },
      { text: "Recursos audiovisuales: ", options: { bold: true } },
      { text: "Torti Code (YouTube: COdZ4lHcbhY) y Short educativo CI/CD (YouTube: jcbvWC6V8tU).", options: {} }
    ],
    { x: 0.9, y: 2.26, w: 7.05, h: 4.35, fontFace: FONT, fontSize: 17.5, color: GH.fgDefault, paraSpaceAfter: 10, valign: "top", margin: 0 }
  );

  // Tarjeta GitHub Dark de versiones
  addCard(s, { x: 8.45, y: 1.54, w: 4.23, h: 5.28, fill: GH.canvasDark, border: GH.borderDark });
  s.addText("Versiones del ejemplo", { x: 8.72, y: 1.76, w: 3.7, h: 0.44, fontFace: FONT, fontSize: 22, bold: true, color: GH.greenSyntax, margin: 0 });

  const versions = [
    ["Runner", "ubuntu-latest (24.04 LTS)"],
    ["Lenguaje", "Python 3.12 (stdlib)"],
    ["Checkout", "actions/checkout@v7"],
    ["Python Action", "actions/setup-python@v7"],
    ["Artefacto", "upload-pages-artifact@v5"],
    ["Despliegue", "deploy-pages@v5"],
    ["Hosting", "GitHub Pages (Actions)"]
  ];

  versions.forEach(([k, v], idx) => {
    const vy = 2.34 + idx * 0.62;
    s.addText(k, { x: 8.72, y: vy, w: 3.7, h: 0.24, fontFace: FONT, fontSize: 13, bold: true, color: GH.fgMutedDark, margin: 0 });
    s.addText(v, { x: 8.72, y: vy + 0.23, w: 3.7, h: 0.3, fontFace: MONO, fontSize: 15, bold: true, color: GH.blueDarkMode, margin: 0 });
  });
}

const outPath = resolve("C:\\Users\\carlos\\.gemini\\antigravity\\scratch\\exposicion-cicd-github-actions-v2\\Presentacion_CICD_GitHub_Actions_v2.pptx");
await pptx.writeFile({ fileName: outPath });
console.log("Presentación v2 (Paleta GitHub Actions) generada en:", outPath);

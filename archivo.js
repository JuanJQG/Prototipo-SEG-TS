/**
 * SEG-TS | Sistema Estándar de Gestión de Conocimiento y Trazabilidad de Software
 * Grupo 02 - CERTUS (UD: Herramientas Digitales e Inteligencia Artificial)
 * Motor interactivo compartido entre los 5 módulos del prototipo AA3.
 */

const STORAGE_KEY = "segts_aa3_state_v1";

const DEFAULT_FOLDERS = [
  {
    id: "01_Problema",
    icon: "🎯",
    title: "01_Problema",
    desc: "Delimitación del contexto en Perú, situación problemática, causas raíz y justificación."
  },
  {
    id: "02_Fuentes",
    icon: "📚",
    title: "02_Fuentes",
    desc: "Reportes de Atlassian, GitHub Octoverse, IEEE/ACM, estándares ISO/IEC, OWASP y matriz APA."
  },
  {
    id: "03_Prompts_IA",
    icon: "🤖",
    title: "03_Prompts_IA",
    desc: "Bitácora de prompts ejecutados en Gemini, contraste con fuentes primarias y auditoría ética."
  },
  {
    id: "04_Cronograma_Roles",
    icon: "📅",
    title: "04_Cronograma_Roles",
    desc: "Matriz de roles del Grupo 02, tablero de seguimiento y cronograma de Semanas 1 a 8."
  },
  {
    id: "05_Evidencias",
    icon: "📸",
    title: "05_Evidencias",
    desc: "Capturas de Google Drive, historial de versiones en Docs, sesiones Meet y capturas Gemini."
  },
  {
    id: "06_Entregable_Final",
    icon: "📦",
    title: "06_Entregable_Final",
    desc: "Versiones consolidadas de informes AA1, AA2 y prototipo web funcional AA3."
  }
];

const DEFAULT_STATE = {
  theme: "light",
  assets: [
    {
      folder: "01_Problema",
      name: "AA1_Grupo2_Contexto_Problema.md",
      version: "v1.2",
      owner: "Dilmer Chipana",
      status: "Aprobado",
      standard: "ISO/IEC 12207",
      preview:
        "# 1. Problema Profesional\n\nDesorganización y dispersión de documentación técnica y código fuente en equipos de software en Perú.\n\n- Pérdida de 20%–30% del tiempo operativo (Atlassian, 2024).\n- Uso improvisado de IA generativa sin trazabilidad ni revisión OWASP."
    },
    {
      folder: "02_Fuentes",
      name: "AA2_Grupo2_Matriz_Fuentes_APA.xlsx",
      version: "v2.0",
      owner: "Dilmer Chipana",
      status: "Validado",
      standard: "APA 7 / IEEE",
      preview:
        "Matriz de 6 fuentes primarias validadas:\n1. Atlassian (2024) - State of Teams Report\n2. GitHub (2024) - State of the Octoverse\n3. IEEE Software / ACM Digital Library\n4. Git SCM Documentation\n5. ISO/IEC 12207 & 25010\n6. OWASP AI Security and Privacy Guide (2024)"
    },
    {
      folder: "03_Prompts_IA",
      name: "AA2_Grupo2_Bitacora_Prompts_IA.md",
      version: "v2.1",
      owner: "Yair Padilla",
      status: "Auditado OWASP",
      standard: "OWASP AI Guide",
      preview:
        "# Bitácora Oficial de Prompts (P-01 a P-04)\n\nTodos los prompts ejecutados en Google Gemini incluyen contraste contra literatura primaria e inspección ética de privacidad y licenciamiento."
    },
    {
      folder: "04_Cronograma_Roles",
      name: "AA2_Grupo2_Cronograma_S1_S8.xlsx",
      version: "v2.3",
      owner: "Cristhian Mendoza",
      status: "Actualizado",
      standard: "Gestión Ágil",
      preview:
        "Semanas 1-4 (AA1): Completado\nSemanas 5-6 (AA2): Completado\nSemanas 7-8 (AA3): Diseño de prototipo funcional SEG-TS y sustentación."
    },
    {
      folder: "05_Evidencias",
      name: "AA2_Grupo2_Capturas_Drive_Docs.pdf",
      version: "v1.4",
      owner: "Juan Quiñones",
      status: "Verificado",
      standard: "Trazabilidad Drive",
      preview:
        "Evidencias de trabajo colaborativo:\n- Carpeta compartida AA1/AA2 en Google Drive\n- Historial de versiones con aportes de los 5 integrantes\n- Sesiones de coordinación en Google Meet"
    },
    {
      folder: "06_Entregable_Final",
      name: "AA1_Grupo2_Informe_Inicial.pdf",
      version: "v1.0",
      owner: "Melanie Rolin",
      status: "Entregado",
      standard: "Anexo 1 Certus",
      preview:
        "Entregable AA1 (24/10/2026) — Organización y gestión digital del problema profesional. Grupo 02."
    },
    {
      folder: "06_Entregable_Final",
      name: "AA2_Grupo2_Diagnostico_SEG-TS.pdf",
      version: "v2.0",
      owner: "Melanie Rolin",
      status: "Entregado",
      standard: "Anexo 1 Certus",
      preview:
        "Entregable AA2 (24/11/2026) — Diagnóstico documental, validación de IA vs fuentes y propuesta preliminar SEG-TS."
    },
    {
      folder: "06_Entregable_Final",
      name: "AA3_Grupo2_Prototipo_SEG-TS.html",
      version: "v3.0",
      owner: "Todo el equipo",
      status: "En presentación",
      standard: "ISO/IEC 25010",
      preview:
        "Prototipo web interactivo AA3 del Sistema Estándar de Gestión de Conocimiento y Trazabilidad de Software (SEG-TS)."
    }
  ],
  prs: [
    {
      id: "PR #16",
      title: "feat(docs): Integrar simulador interactivo AA3 y auditor OWASP",
      doc: "docs/arquitectura/SEG-TS-prototipo-aa3.md",
      author: "Yair Padilla",
      synced: true,
      time: "Hoy, 09:30",
      diff: "+ Módulo interactivo de auditoría OWASP\n+ Actualización de especificación Markdown en /docs\n✓ Pipeline Docs-Sync aprobado"
    },
    {
      id: "PR #15",
      title: "fix(arch): Estandarizar rutas SSOT de carpetas 01 a 06",
      doc: "docs/ssot/estructura-carpetas.md",
      author: "Juan Quiñones",
      synced: true,
      time: "Ayer, 21:15",
      diff: "+ Mapeo unificado Google Drive ↔ GitHub\n+ Reglas de nomenclatura semántica v1.0\n✓ Validado con ISO/IEC 12207"
    },
    {
      id: "PR #14",
      title: "sec(ai): Contraste de métricas Atlassian & Octoverse en AA2",
      doc: "docs/gobernanza/validacion-ia-fuentes.md",
      author: "Dilmer Chipana",
      synced: true,
      time: "Hace 2 días",
      diff: "+ Acotación de cifras globales vs contexto Perú\n+ Matriz APA actualizada con 6 fuentes primarias\n✓ Aprobado por revisión de pares"
    },
    {
      id: "PR #13",
      title: "feat(core): Ajuste rápido sin actualizar documentación",
      doc: "(sin archivo .md vinculado)",
      author: "Cristhian Mendoza",
      synced: false,
      time: "Hace 3 días",
      diff: "✕ Gate Docs-Sync fallido: no se detectaron cambios en /docs/*.md.\nPolítica SEG-TS bloqueó el merge hasta sincronizar la documentación."
    }
  ],
  prompts: [
    {
      id: "P-01",
      purpose: "Exploración regional del problema",
      tool: "Google Gemini",
      prompt:
        "Actúa como un experto en ingeniería de software y gestión de proyectos de desarrollo. Describe los principales problemas que enfrentan los equipos en Latinoamérica (especialmente Perú) relacionados con desorganización documental, control de versiones e IA generativa.",
      source: "Atlassian State of Teams Report (2024)",
      verdict: "Validado parcialmente",
      notes:
        "El rango de 20%–30% de tiempo perdido coincide con reportes globales; se acotó no presentarlo como estadística exclusiva de Perú."
    },
    {
      id: "P-02",
      purpose: "Causas raíz, variables e indicadores",
      tool: "Google Gemini",
      prompt:
        "A partir del problema de dispersión de documentación y código en proyectos de software, identifica las 5 causas raíz más frecuentes, las variables que influyen y propone indicadores medibles del impacto.",
      source: "ISO/IEC 12207 & IEEE Software",
      verdict: "Validado totalmente",
      notes:
        "Identificó 5 causas raíz (sin nomenclatura, sin SSOT, rotación, herramientas aisladas, IA sin control) respaldadas por normas de ciclo de vida."
    },
    {
      id: "P-03",
      purpose: "Buenas prácticas y ética IA",
      tool: "Google Gemini",
      prompt:
        "¿Cuáles son las mejores prácticas actuales (2024-2026) para organizar repositorios de código y documentación técnica? Incluye recomendaciones sobre carpetas, Git, Docs as Code y lineamientos éticos para IA generativa.",
      source: "OWASP AI Security Guide & GitHub Octoverse (2024)",
      verdict: "Validado totalmente",
      notes:
        "Respaldó el enfoque Docs as Code, plantillas de repositorio y revisión humana/seguridad obligatoria en código IA."
    },
    {
      id: "P-04",
      purpose: "Matriz de riesgos para diagnóstico",
      tool: "Google Gemini",
      prompt:
        "A partir de las causas de desorganización documental y uso no regulado de IA, estructura una matriz comparativa de riesgos técnicos, de seguridad y de calidad junto con controles preventivos.",
      source: "ISO/IEC 25010 & OWASP AI Security Guide",
      verdict: "Validado totalmente",
      notes:
        "Sirvió de base directa para la tabla de validación (Sección 6) y la arquitectura del sistema SEG-TS (Sección 7)."
    }
  ],
  activities: [
    {
      action: "PR #16: Integración de simulador interactivo AA3 y auditor OWASP",
      owner: "Yair Padilla",
      status: "Fusionado",
      tag: "tag-success"
    },
    {
      action: "SSOT: Validación de carpetas 01_Problema a 06_Entregable_Final",
      owner: "Juan Quiñones",
      status: "Verificado",
      tag: "tag-success"
    },
    {
      action: "Matriz APA: Contraste de estadísticas con Atlassian & Octoverse",
      owner: "Dilmer Chipana",
      status: "Validado",
      tag: "tag-success"
    },
    {
      action: "Planificación: Preparación de exposición final AA3 (Semana 8)",
      owner: "Melanie Rolin",
      status: "En curso",
      tag: "tag-info"
    }
  ],
  kanban: [
    {
      id: "k1",
      title: "Problema profesional y objetivos (AA1-AA2)",
      owner: "Dilmer Chipana",
      stage: "AA1 / AA2",
      status: "Completado"
    },
    {
      id: "k2",
      title: "Organización SSOT en Drive y evidencias",
      owner: "Juan Quiñones",
      stage: "AA1 / AA2",
      status: "Completado"
    },
    {
      id: "k3",
      title: "Análisis documental y coordinación docente",
      owner: "Melanie Rolin",
      stage: "AA2",
      status: "Completado"
    },
    {
      id: "k4",
      title: "Bitácora de prompts y auditoría OWASP",
      owner: "Yair Padilla",
      stage: "AA2 / AA3",
      status: "Completado"
    },
    {
      id: "k5",
      title: "Prototipo interactivo SEG-TS (HTML/CSS/JS)",
      owner: "Todo el equipo",
      stage: "AA3",
      status: "En progreso"
    },
    {
      id: "k6",
      title: "Informe final AA3 y sustentación del jueves",
      owner: "Cristhian Mendoza",
      stage: "AA3",
      status: "Pendiente"
    }
  ]
};

const TEAM_MEMBERS = [
  {
    initials: "MR",
    name: "Melanie Rolin",
    role: "Líder de Proyecto / Coordinadora",
    summary:
      "Coordinación general del Grupo 02, seguimiento de etapas AA1-AA3 y comunicación con la docente Elizabeth Julia Lira Mamani.",
    deliverables: [
      "Supervisión de cumplimiento AA1, AA2 y AA3",
      "Análisis documental y palabras clave (Sección 4 AA2)",
      "Validación final antes de sustentación del jueves"
    ]
  },
  {
    initials: "JQ",
    name: "Juan Quiñones",
    role: "Gestor de Información Digital",
    summary:
      "Administración de estructura SSOT en Google Drive, permisos de acceso, repositorio unificado y evidencias técnicas.",
    deliverables: [
      "Creación y mantenimiento de carpetas 01_Problema a 06_Entregable_Final",
      "Control de historial de versiones en Google Docs y Drive",
      "Estandarización de nomenclatura en el módulo Repositorio SSOT"
    ]
  },
  {
    initials: "YP",
    name: "Yair Padilla",
    role: "Especialista en IA y Prompts",
    summary:
      "Diseño de prompts estructurados en Google Gemini, registro de bitácora P-01 a P-04 y auditoría ética/OWASP.",
    deliverables: [
      "Registro completo de prompts en carpeta 03_Prompts_IA",
      "Tabla comparativa IA vs. fuentes primarias (Sección 6 AA2)",
      "Reglas de auditoría ética y privacidad OWASP en prototipo AA3"
    ]
  },
  {
    initials: "DC",
    name: "Dilmer Chipana",
    role: "Investigador de Fuentes",
    summary:
      "Búsqueda sistemática en repositorios académicos, validación de fuentes primarias y citación en formato APA 7.",
    deliverables: [
      "Matriz de 6 fuentes confiables (Atlassian, GitHub, IEEE, Git, ISO, OWASP)",
      "Delimitación del problema y objetivos (Secciones 1 y 2 AA2)",
      "Verificación de cifras globales vs contexto peruano"
    ]
  },
  {
    initials: "CM",
    name: "Cristhian Mendoza",
    role: "Planificador y Documentador",
    summary:
      "Gestión del cronograma de 8 semanas, matriz de roles, redacción técnica y consolidación de entregables.",
    deliverables: [
      "Cronograma actualizado Semanas 1 a 8 (Anexo 4 AA2)",
      "Propuesta preliminar SEG-TS (Sección 7 AA2)",
      "Consolidación final de informe AA3 y guía de exposición"
    ]
  }
];

const NORMATIVE_SOURCES = [
  {
    title: "Atlassian (2024) — State of Teams Report",
    type: "Informe de Industria",
    application:
      "Sustenta la línea base de 20%–30% de tiempo perdido por fragmentación de herramientas y dispersión documental.",
    apa: "Atlassian. (2024). State of Teams Report. https://www.atlassian.com/software/state-of-teams"
  },
  {
    title: "GitHub (2024) — The State of the Octoverse",
    type: "Informe Técnico",
    application:
      "Evidencia tendencias globales de colaboración en repositorios y adopción responsable de IA en desarrollo.",
    apa: "GitHub. (2024). The State of the Octoverse. https://github.blog/news-insights/research/the-state-of-the-octoverse/"
  },
  {
    title: "IEEE Software / ACM Digital Library (2023–2025)",
    type: "Literatura Indexada",
    application:
      "Fundamenta la metodología Docs as Code y la trazabilidad continua entre requisitos, arquitectura y código.",
    apa: "IEEE Computer Society. (2023-2025). IEEE Software. https://www.computer.org/csdl/magazine/so"
  },
  {
    title: "Git SCM Documentation (Vigente)",
    type: "Documentación Técnica",
    application:
      "Define estándares de control de versiones distribuido, flujos de ramas y Conventional Commits.",
    apa: "Git. (s.f.). Git documentation. https://git-scm.com/doc"
  },
  {
    title: "ISO/IEC 12207 & ISO/IEC 25010 (2017–2023)",
    type: "Estándar Internacional",
    application:
      "Establece normas de procesos del ciclo de vida del software, trazabilidad y calidad/mantenibilidad.",
    apa: "International Organization for Standardization. (2017). ISO/IEC 12207:2017 – Systems and software engineering — Software life cycle processes."
  },
  {
    title: "OWASP (2024) — AI Security and Privacy Guide",
    type: "Guía de Seguridad",
    application:
      "Establece controles éticos, prevención de exposición de datos sensibles y revisión humana para código IA.",
    apa: "OWASP. (2024). AI Security and Privacy Guide. https://owasp.org/www-project-ai-security-and-privacy-guide/"
  }
];

const SCHEDULE_DATA = [
  { sem: "1", fase: "Inicio (AA1)", act: "Conformación del equipo, roles y lluvia de ideas", resp: "Todo el equipo", estado: "Completado" },
  { sem: "2", fase: "Organización (AA1)", act: "Selección del problema y estructura en Google Drive", resp: "Juan + Melanie", estado: "Completado" },
  { sem: "3", fase: "Exploración (AA1)", act: "Prompts iniciales en Gemini y matriz de fuentes", resp: "Yair + Dilmer", estado: "Completado" },
  { sem: "4", fase: "Cierre AA1", act: "Redacción y entrega del informe AA1 + exposición", resp: "Cristhian + Equipo", estado: "Completado" },
  { sem: "5", fase: "Etapa 1 – AA2", act: "Problema, objetivos, plan colaborativo y análisis documental", resp: "Dilmer, Juan, Melanie", estado: "Completado" },
  { sem: "6", fase: "Etapa 2 – AA2", act: "Validación IA vs fuentes y propuesta SEG-TS", resp: "Yair, Cristhian, Juan", estado: "Completado" },
  { sem: "7–8", fase: "Final (AA3)", act: "Prototipo interactivo SEG-TS y sustentación final", resp: "Todo el equipo", estado: "En ejecución" }
];

/* ----------------- UTILIDADES DE ESTADO Y DOM ----------------- */

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    return {
      ...cloneDefaults(),
      ...parsed
    };
  } catch {
    return cloneDefaults();
  }
}

let appState = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch {
    // Fallback silencioso si el almacenamiento está restringido
  }
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__segtsToastTimer);
  window.__segtsToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

function addActivity(action, owner, status = "Registrado", tag = "tag-info") {
  appState.activities.unshift({ action, owner, status, tag });
  if (appState.activities.length > 8) {
    appState.activities.pop();
  }
  saveState();
}

/* ----------------- MODAL GLOBAL REUTILIZABLE ----------------- */

function ensureModal() {
  let backdrop = document.getElementById("detailModal");
  if (backdrop) return backdrop;

  backdrop = document.createElement("div");
  backdrop.id = "detailModal";
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true">
      <div class="modal-header">
        <h3 id="modalTitle">Detalle</h3>
        <button type="button" class="icon-btn" id="modalCloseBtn" aria-label="Cerrar">✕</button>
      </div>
      <div class="modal-body" id="modalBody"></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
  return backdrop;
}

function openModal(title, htmlContent) {
  const backdrop = ensureModal();
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = htmlContent;
  backdrop.classList.add("open");
}

function closeModal() {
  const backdrop = document.getElementById("detailModal");
  if (backdrop) backdrop.classList.remove("open");
}

/* ----------------- TEMA, RESET, EXPORT Y BUSCADOR GLOBAL ----------------- */

function applyTheme() {
  document.body.classList.toggle("dark-mode", appState.theme === "dark");
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.textContent = appState.theme === "dark" ? "☀️" : "🌙";
    btn.title = appState.theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
  }
}

function initGlobalControls() {
  applyTheme();

  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      appState.theme = appState.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
      showToast(appState.theme === "dark" ? "🌙 Modo oscuro activado" : "☀️ Modo claro activado");
    });
  }

  const resetBtn = document.getElementById("resetDemoBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const currentTheme = appState.theme;
      appState = cloneDefaults();
      appState.theme = currentTheme;
      saveState();
      showToast("↺ Datos de demostración restablecidos para exposición.");
      setTimeout(() => window.location.reload(), 450);
    });
  }

  const exportBtn = document.getElementById("exportReportBtn");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const summary = {
        proyecto: "SEG-TS — Grupo 02 (CERTUS)",
        fechaExportacion: new Date().toISOString(),
        activosSSOT: appState.assets.length,
        pullRequests: appState.prs.length,
        promptsAuditados: appState.prompts.length,
        tareasKanban: appState.kanban,
        prompts: appState.prompts
      };
      const blob = new Blob([JSON.stringify(summary, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "AA3_Grupo2_SEG-TS_Resumen.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("📥 Resumen AA3 exportado en formato JSON.");
    });
  }

  initGlobalSearch();
}

function buildSearchIndex() {
  const items = [];
  DEFAULT_FOLDERS.forEach((f) => {
    items.push({
      title: `Carpeta ${f.title}`,
      sub: f.desc,
      badge: "SSOT",
      href: "repositorios ssot.html"
    });
  });
  appState.assets.forEach((a) => {
    items.push({
      title: a.name,
      sub: `${a.folder} • ${a.owner} • ${a.standard}`,
      badge: "Archivo",
      href: "repositorios ssot.html"
    });
  });
  appState.prs.forEach((p) => {
    items.push({
      title: `${p.id}: ${p.title}`,
      sub: `${p.doc} • ${p.author}`,
      badge: "PR",
      href: "flujo docs as code.html"
    });
  });
  appState.prompts.forEach((pr) => {
    items.push({
      title: `${pr.id}: ${pr.purpose}`,
      sub: `${pr.tool} • ${pr.source}`,
      badge: "IA",
      href: "gobernanza de IA.html"
    });
  });
  NORMATIVE_SOURCES.forEach((n) => {
    items.push({
      title: n.title,
      sub: n.application,
      badge: "Norma",
      href: "Equipo & Normativa.html"
    });
  });
  TEAM_MEMBERS.forEach((m) => {
    items.push({
      title: m.name,
      sub: m.role,
      badge: "Equipo",
      href: "Equipo & Normativa.html"
    });
  });
  return items;
}

function initGlobalSearch() {
  const input = document.getElementById("globalTopicSearch");
  const dropdown = document.getElementById("globalSearchResults");
  if (!input || !dropdown) return;

  const renderMatches = (query) => {
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.classList.remove("open");
      dropdown.innerHTML = "";
      return;
    }
    const matches = buildSearchIndex()
      .filter((item) => `${item.title} ${item.sub} ${item.badge}`.toLowerCase().includes(q))
      .slice(0, 7);

    if (!matches.length) {
      dropdown.innerHTML = `<div class="search-result-item"><div><div class="search-result-title">Sin coincidencias</div><div class="search-result-sub">Prueba con OWASP, ISO, Drive, PR o Gemini</div></div></div>`;
      dropdown.classList.add("open");
      return;
    }

    dropdown.innerHTML = matches
      .map(
        (m, idx) => `
      <div class="search-result-item" data-idx="${idx}">
        <div>
          <div class="search-result-title">${escapeHtml(m.title)}</div>
          <div class="search-result-sub">${escapeHtml(m.sub)}</div>
        </div>
        <span class="tag tag-info">${escapeHtml(m.badge)}</span>
      </div>
    `
      )
      .join("");

    dropdown.querySelectorAll(".search-result-item").forEach((el) => {
      el.addEventListener("click", () => {
        const match = matches[Number(el.dataset.idx)];
        if (match) window.location.href = match.href;
      });
    });
    dropdown.classList.add("open");
  };

  input.addEventListener("input", (e) => renderMatches(e.target.value));
  input.addEventListener("focus", (e) => {
    if (e.target.value.trim()) renderMatches(e.target.value);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".global-search-box")) {
      dropdown.classList.remove("open");
    }
  });
}

/* ----------------- MÓDULO 1: DASHBOARD & SIMULADOR (archivo.html) ----------------- */

function initDashboard() {
  const kpiSearchTime = document.getElementById("kpiSearchTime");
  if (!kpiSearchTime) return;

  const updateDashboardKPIs = () => {
    const totalPRs = appState.prs.length;
    const syncedPRs = appState.prs.filter((p) => p.synced).length;
    const syncRate = totalPRs ? ((syncedPRs / totalPRs) * 100).toFixed(1) : "100.0";

    const kpiDocsSync = document.getElementById("kpiDocsSync");
    const kpiAuditCount = document.getElementById("kpiAuditCount");
    const kpiAssetsCount = document.getElementById("kpiAssetsCount");

    if (kpiDocsSync) kpiDocsSync.textContent = `${syncRate}%`;
    if (kpiAuditCount) kpiAuditCount.textContent = `${appState.prompts.length} / ${appState.prompts.length}`;
    if (kpiAssetsCount) kpiAssetsCount.textContent = `${appState.assets.length} activos`;
  };

  const renderActivityTable = () => {
    const tbody = document.getElementById("recentActivityTable");
    if (!tbody) return;
    tbody.innerHTML = appState.activities
      .slice(0, 5)
      .map(
        (act) => `
      <tr>
        <td>${escapeHtml(act.action)}</td>
        <td>${escapeHtml(act.owner)}</td>
        <td><span class="tag ${escapeHtml(act.tag)}">${escapeHtml(act.status)}</span></td>
      </tr>
    `
      )
      .join("");
  };

  // Simulador interactivo de Impacto (Atlassian 26% vs SEG-TS)
  const teamRange = document.getElementById("simTeamSize");
  const hoursRange = document.getElementById("simHoursWeek");
  const adoptionRange = document.getElementById("simAdoption");

  const updateSimulator = () => {
    if (!teamRange || !hoursRange || !adoptionRange) return;
    const devs = Number(teamRange.value);
    const hours = Number(hoursRange.value);
    const adoption = Number(adoptionRange.value);

    document.getElementById("simTeamVal").textContent = `${devs} devs`;
    document.getElementById("simHoursVal").textContent = `${hours} h/sem`;
    document.getElementById("simAdoptionVal").textContent = `${adoption}%`;

    const totalWeeklyHours = devs * hours;
    // Sin SEG-TS se pierde ~26% (punto medio del 20%-30% reportado por Atlassian)
    const lostBeforePct = 26;
    const lostAfterPct = Math.max(4, Math.round(lostBeforePct - (adoption / 100) * 22));
    const hoursSaved = ((totalWeeklyHours * (lostBeforePct - lostAfterPct)) / 100).toFixed(1);
    const searchMinutes = (18 - (adoption / 100) * 14.8).toFixed(1);

    document.getElementById("simSavedHours").textContent = `${hoursSaved} h/sem`;
    document.getElementById("simAfterPct").textContent = `${lostAfterPct}%`;
    document.getElementById("simConflictDrop").textContent = `-${Math.round(adoption * 0.9)}%`;
    kpiSearchTime.textContent = `${searchMinutes} min`;

    const barBefore = document.getElementById("barBeforePct");
    const barAfter = document.getElementById("barAfterPct");
    const barAfterLabel = document.getElementById("barAfterLabel");
    if (barBefore) barBefore.style.width = `${lostBeforePct}%`;
    if (barAfter) barAfter.style.width = `${lostAfterPct}%`;
    if (barAfterLabel) barAfterLabel.textContent = `${lostAfterPct}% del tiempo`;
  };

  [teamRange, hoursRange, adoptionRange].forEach((el) => {
    if (el) el.addEventListener("input", updateSimulator);
  });

  // Selector de evolución AA1 -> AA2 -> AA3
  const stageCards = document.querySelectorAll(".stage-card");
  const stageDetailBox = document.getElementById("stageDetailBox");
  const STAGE_INFO = {
    aa1: {
      title: "AA1 — Identificación del Problema y Organización en la Nube (24/10/2026)",
      desc: "Se delimitó la desorganización de documentación/código y uso informal de IA en equipos de desarrollo. Se creó la estructura base de 6 carpetas en Google Drive y los primeros prompts en Gemini."
    },
    aa2: {
      title: "AA2 — Diagnóstico Documental y Propuesta SEG-TS (24/11/2026)",
      desc: "Se contrastaron los resultados de Gemini con 6 fuentes primarias (Atlassian, GitHub Octoverse, IEEE/ACM, Git, ISO/IEC 12207/25010 y OWASP). Nació la arquitectura SEG-TS."
    },
    aa3: {
      title: "AA3 — Prototipo Funcional Interactivo SEG-TS (Entrega Final)",
      desc: "Materialización de la propuesta SEG-TS en una plataforma interactiva con explorador SSOT, validador de nomenclatura, simulador CI/CD Docs as Code y auditor OWASP en vivo."
    }
  };

  stageCards.forEach((card) => {
    card.addEventListener("click", () => {
      stageCards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      const key = card.dataset.stage;
      if (stageDetailBox && STAGE_INFO[key]) {
        stageDetailBox.innerHTML = `<strong>${escapeHtml(STAGE_INFO[key].title)}:</strong> ${escapeHtml(STAGE_INFO[key].desc)}`;
      }
    });
  });

  updateDashboardKPIs();
  renderActivityTable();
  updateSimulator();
}

/* ----------------- MÓDULO 2: REPOSITORIO SSOT (repositorios ssot.html) ----------------- */

function validateSsotFileName(rawName) {
  const name = rawName.trim();
  const issues = [];
  if (!name) {
    return { valid: false, issues: ["Ingresa un nombre de archivo para validar."], suggestion: "AA3_Grupo2_Documento_v1.0.md" };
  }
  if (/\s/.test(name)) issues.push("Contiene espacios en blanco (usa guiones bajos `_` o guiones `-`).");
  if (/final_final|ok|nuevo|copia|borrador/i.test(name)) {
    issues.push("Usa palabras ambiguas (`final`, `ok`, `nuevo`, `copia`); usa versionado semántico.");
  }
  if (!/_v\d+\.\d+/i.test(name)) {
    issues.push("Falta versión semántica explícita (ej. `_v1.0`).");
  }
  if (!/^(AA[1-3]|SEG-TS)/i.test(name)) {
    issues.push("Debe iniciar con prefijo de etapa o sistema (`AA1_`, `AA2_`, `AA3_` o `SEG-TS_`).");
  }
  if (!/\.(md|pdf|xlsx|html|css|js|json|png)$/i.test(name)) {
    issues.push("Incluye una extensión estándar (`.md`, `.pdf`, `.xlsx`, `.html`, `.json`).");
  }

  const cleanBase = name
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/\s+/g, "_")
    .replace(/(final|ok|nuevo|copia)/gi, "")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  const extMatch = name.match(/\.[a-z0-9]+$/i);
  const ext = extMatch ? extMatch[0].toLowerCase() : ".md";
  const prefix = /^(AA[1-3]|SEG-TS)/i.test(cleanBase) ? "" : "AA3_Grupo2_";
  const version = /_v\d+\.\d+/i.test(cleanBase) ? "" : "_v1.0";
  const suggestion = `${prefix}${cleanBase || "Documento"}${version}${ext}`;

  return { valid: issues.length === 0, issues, suggestion };
}

function initSsotView() {
  const folderGrid = document.getElementById("folderGrid");
  const tbody = document.getElementById("ssotTableBody");
  if (!folderGrid || !tbody) return;

  const searchInput = document.getElementById("ssotSearch");
  const filterSelect = document.getElementById("ssotFilter");
  const countLabel = document.getElementById("assetCountLabel");

  const renderFolders = () => {
    const selected = filterSelect.value;
    folderGrid.innerHTML = DEFAULT_FOLDERS.map((f) => {
      const count = appState.assets.filter((a) => a.folder === f.id).length;
      const isSelected = selected === f.id ? "selected" : "";
      return `
        <div class="folder-card ${isSelected}" data-folder="${escapeHtml(f.id)}">
          <div class="folder-top">
            <div class="folder-title-wrap">
              <span class="folder-icon">${f.icon}</span>
              <span class="folder-name">${escapeHtml(f.title)}</span>
            </div>
            <span class="tag tag-info">${count} arch.</span>
          </div>
          <p class="folder-desc">${escapeHtml(f.desc)}</p>
        </div>
      `;
    }).join("");

    folderGrid.querySelectorAll(".folder-card").forEach((card) => {
      card.addEventListener("click", () => {
        const fid = card.dataset.folder;
        filterSelect.value = filterSelect.value === fid ? "all" : fid;
        renderFolders();
        renderAssetsTable();
      });
    });
  };

  const renderAssetsTable = () => {
    const q = (searchInput.value || "").trim().toLowerCase();
    const folder = filterSelect.value;

    const filtered = appState.assets.filter((a) => {
      const matchFolder = folder === "all" || a.folder === folder;
      const matchQuery =
        !q ||
        `${a.folder} ${a.name} ${a.owner} ${a.standard} ${a.status}`.toLowerCase().includes(q);
      return matchFolder && matchQuery;
    });

    if (countLabel) {
      countLabel.textContent = `${filtered.length} archivo${filtered.length === 1 ? "" : "s"} visible${filtered.length === 1 ? "" : "s"}`;
    }

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="cell-empty">No hay archivos que coincidan con el filtro actual.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((a) => {
        const originalIdx = appState.assets.indexOf(a);
        return `
        <tr>
          <td><code>/${escapeHtml(a.folder)}</code></td>
          <td><strong>${escapeHtml(a.name)}</strong><br><span class="cell-sub">${escapeHtml(a.standard)}</span></td>
          <td><span class="tag tag-info">${escapeHtml(a.version)}</span></td>
          <td>${escapeHtml(a.owner)}</td>
          <td><span class="tag tag-success">${escapeHtml(a.status)}</span></td>
          <td><button type="button" class="btn btn-outline btn-sm preview-asset-btn" data-idx="${originalIdx}">👁️ Ver</button></td>
        </tr>
      `;
      })
      .join("");

    tbody.querySelectorAll(".preview-asset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const asset = appState.assets[Number(btn.dataset.idx)];
        if (!asset) return;
        openModal(
          `Activo SSOT: ${asset.name}`,
          `
            <p><strong>Carpeta:</strong> <code>/${escapeHtml(asset.folder)}</code> &nbsp;|&nbsp; <strong>Versión:</strong> ${escapeHtml(asset.version)}</p>
            <p><strong>Propietario:</strong> ${escapeHtml(asset.owner)} &nbsp;|&nbsp; <strong>Estándar:</strong> ${escapeHtml(asset.standard)}</p>
            <div class="modal-pre">${escapeHtml(asset.preview || "Documento registrado bajo taxonomía oficial SEG-TS.")}</div>
          `
        );
      });
    });
  };

  // Validador de Nomenclatura + Registro de nuevo activo
  const nameInput = document.getElementById("namingTestInput");
  const feedbackBox = document.getElementById("namingFeedback");
  const applySuggestionBtn = document.getElementById("applyNamingSuggestion");
  const assetForm = document.getElementById("ssotAssetForm");

  const updateNamingCheck = () => {
    if (!nameInput || !feedbackBox) return;
    const res = validateSsotFileName(nameInput.value);
    feedbackBox.className = `naming-feedback ${res.valid ? "valid" : "invalid"}`;
    if (res.valid) {
      feedbackBox.innerHTML = `<strong>✓ Nomenclatura conforme a SEG-TS:</strong> cumple con prefijo, ausencia de espacios, extensión estándar y versión semántica.`;
      if (applySuggestionBtn) applySuggestionBtn.classList.add("is-hidden");
    } else {
      feedbackBox.innerHTML = `
        <strong>✕ Nombre no estandarizado:</strong>
        <ul class="modal-list">${res.issues.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
        <div><strong>Sugerencia automática:</strong> <code>${escapeHtml(res.suggestion)}</code></div>
      `;
      if (applySuggestionBtn) {
        applySuggestionBtn.classList.remove("is-hidden");
        applySuggestionBtn.dataset.suggestion = res.suggestion;
      }
    }
  };

  if (nameInput) {
    nameInput.addEventListener("input", updateNamingCheck);
    updateNamingCheck();
  }

  if (applySuggestionBtn) {
    applySuggestionBtn.addEventListener("click", () => {
      nameInput.value = applySuggestionBtn.dataset.suggestion || "";
      updateNamingCheck();
    });
  }

  if (assetForm) {
    assetForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawName = nameInput.value.trim();
      const check = validateSsotFileName(rawName);
      if (!check.valid) {
        showToast("⚠️ Corrige o aplica la sugerencia de nomenclatura antes de registrar.");
        return;
      }
      const folder = document.getElementById("newAssetFolder").value;
      const owner = document.getElementById("newAssetOwner").value;
      const standard = document.getElementById("newAssetStandard").value;
      const verMatch = rawName.match(/_(v\d+\.\d+)/i);

      appState.assets.unshift({
        folder,
        name: rawName,
        version: verMatch ? verMatch[1] : "v1.0",
        owner,
        status: "Registrado",
        standard,
        preview: `Activo creado en vivo durante la demostración AA3.\nCarpeta: /${folder}\nResponsable: ${owner}\nMarco normativo: ${standard}`
      });
      addActivity(`SSOT: Nuevo archivo ${rawName} en /${folder}`, owner, "Verificado", "tag-success");
      saveState();
      renderFolders();
      renderAssetsTable();
      nameInput.value = "AA3_Grupo2_Manual_Usuario_v1.0.md";
      updateNamingCheck();
      showToast(`✓ Activo ${rawName} registrado en /${folder}.`);
    });
  }

  searchInput.addEventListener("input", renderAssetsTable);
  filterSelect.addEventListener("change", () => {
    renderFolders();
    renderAssetsTable();
  });

  renderFolders();
  renderAssetsTable();
}

/* ----------------- MÓDULO 3: FLUJO DOCS AS CODE (flujo docs as code.html) ----------------- */

function miniMarkdownToHtml(mdText) {
  const safe = escapeHtml(mdText);
  return safe
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>")
    .replace(/\n{2,}/g, "<br><br>")
    .replace(/\n/g, "<br>");
}

function initDocsAsCodeView() {
  const prList = document.getElementById("prList");
  const prForm = document.getElementById("prForm");
  if (!prList || !prForm) return;

  let prFilter = "all";
  const mdEditor = document.getElementById("mdLiveEditor");
  const mdPreview = document.getElementById("mdLivePreview");
  const templateSelect = document.getElementById("mdTemplateSelect");

  const MD_TEMPLATES = {
    spec: `# Especificación Técnica SEG-TS\n\n## Cambio Implementado\n- Validación de trazabilidad entre código fuente y \`/docs\`.\n- Cumplimiento de **ISO/IEC 12207**.\n\n## Checklist de Revisión\n- Revisión de pares completada`,
    adr: `# ADR-003: Adopción de Single Source of Truth\n\n## Contexto\nDispersión de documentos entre WhatsApp, Drive y Git.\n\n## Decisión\nUnificar nomenclatura en carpetas \`01_Problema\` a \`06_Entregable_Final\`.`,
    audit: `# Auditoría de Código Generado por IA\n\n## Criterios OWASP AI\n- Sin credenciales ni secretos expuestos\n- Validado contra **OWASP AI Security Guide (2024)**\n- Licencias verificadas por el equipo`
  };

  const syncMarkdownPreview = () => {
    if (mdEditor && mdPreview) {
      mdPreview.innerHTML = miniMarkdownToHtml(mdEditor.value);
    }
  };

  if (mdEditor) {
    mdEditor.addEventListener("input", syncMarkdownPreview);
    syncMarkdownPreview();
  }

  if (templateSelect && mdEditor) {
    templateSelect.addEventListener("change", () => {
      const tpl = MD_TEMPLATES[templateSelect.value];
      if (tpl) {
        mdEditor.value = tpl;
        syncMarkdownPreview();
      }
    });
  }

  const setPipelineStep = (stepNum, stateClass) => {
    const el = document.getElementById(`pipeStep${stepNum}`);
    if (!el) return;
    el.classList.remove("running", "pass", "fail");
    if (stateClass) el.classList.add(stateClass);
  };

  const resetPipeline = () => {
    [1, 2, 3, 4].forEach((n) => setPipelineStep(n, null));
  };

  const renderPRs = () => {
    const items = appState.prs.filter((p) => {
      if (prFilter === "merged") return p.synced;
      if (prFilter === "blocked") return !p.synced;
      return true;
    });

    prList.innerHTML = items
      .map((pr) => {
        const idx = appState.prs.indexOf(pr);
        return `
        <div class="pr-item" data-idx="${idx}">
          <div class="pr-meta">
            <h4>${escapeHtml(pr.id)} — ${escapeHtml(pr.title)}</h4>
            <p>📄 <code>${escapeHtml(pr.doc)}</code> • 👤 ${escapeHtml(pr.author)} • 🕒 ${escapeHtml(pr.time)}</p>
          </div>
          <span class="tag ${pr.synced ? "tag-success" : "tag-danger"}">${pr.synced ? "✓ Fusionado" : "✕ Bloqueado"}</span>
        </div>
      `;
      })
      .join("");

    prList.querySelectorAll(".pr-item").forEach((el) => {
      el.addEventListener("click", () => {
        const pr = appState.prs[Number(el.dataset.idx)];
        if (!pr) return;
        openModal(
          `${pr.id} — Detalle de Pipeline Docs-Sync`,
          `
            <p><strong>Título:</strong> ${escapeHtml(pr.title)}</p>
            <p><strong>Autor:</strong> ${escapeHtml(pr.author)} &nbsp;|&nbsp; <strong>Estado:</strong> ${pr.synced ? "Fusionado en rama principal" : "Bloqueado por Docs-Sync Gate"}</p>
            <p><strong>Documento vinculado:</strong> <code>${escapeHtml(pr.doc)}</code></p>
            <div class="modal-pre">${escapeHtml(pr.diff || "")}</div>
          `
        );
      });
    });
  };

  document.querySelectorAll("[data-pr-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-pr-filter]").forEach((b) => b.classList.remove("btn-primary"));
      btn.classList.add("btn-primary");
      prFilter = btn.dataset.prFilter;
      renderPRs();
    });
  });

  prForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = document.getElementById("prType").value;
    const title = document.getElementById("prTitle").value.trim();
    const doc = document.getElementById("prDocFile").value.trim();
    const author = document.getElementById("prAuthor").value;
    const synced = document.getElementById("prDocCheck").checked;
    const nextNum = 17 + Math.max(0, appState.prs.length - 4);

    resetPipeline();
    setPipelineStep(1, "running");

    setTimeout(() => {
      setPipelineStep(1, "pass");
      setPipelineStep(2, "running");
    }, 250);

    setTimeout(() => {
      if (!synced) {
        setPipelineStep(2, "fail");
        setPipelineStep(3, "fail");
        setPipelineStep(4, "fail");
        appState.prs.unshift({
          id: `PR #${nextNum}`,
          title: `${type}: ${title}`,
          doc: "(documentación no sincronizada)",
          author,
          synced: false,
          time: "Justo ahora",
          diff: "✕ Gate Docs-Sync detenido: el desarrollador no confirmó la actualización del archivo .md."
        });
        addActivity(`PR #${nextNum} bloqueado por falta de documentación`, author, "Bloqueado", "tag-danger");
        saveState();
        renderPRs();
        showToast(`⛔ PR #${nextNum} bloqueado: la política Docs as Code exige actualizar el .md.`);
        return;
      }

      setPipelineStep(2, "pass");
      setPipelineStep(3, "running");

      setTimeout(() => {
        setPipelineStep(3, "pass");
        setPipelineStep(4, "pass");

        const mdSnippet = mdEditor ? mdEditor.value.slice(0, 220) : "";
        appState.prs.unshift({
          id: `PR #${nextNum}`,
          title: `${type}: ${title}`,
          doc,
          author,
          synced: true,
          time: "Justo ahora",
          diff: `✓ Conventional Commit válido (${type})\n✓ Documento sincronizado: ${doc}\n✓ Trazabilidad ISO/IEC 12207 aprobada\n\nExtracto .md:\n${mdSnippet}`
        });
        addActivity(`PR #${nextNum}: ${type} — ${title}`, author, "Fusionado", "tag-success");
        saveState();
        renderPRs();
        document.getElementById("prTitle").value = "";
        showToast(`✓ PR #${nextNum} superó los 4 gates CI/CD y fue fusionado.`);
      }, 300);
    }, 550);
  });

  renderPRs();
}

/* ----------------- MÓDULO 4: GOBERNANZA DE IA (gobernanza de IA.html) ----------------- */

function analyzePromptSecurity(promptText, sourceText) {
  const alerts = [];
  let score = 100;

  if (!promptText.trim()) {
    return { score: 0, alerts: ["Escribe un prompt para iniciar la auditoría OWASP en tiempo real."] };
  }

  if (/(api[_-]?key|password|contraseña|secret|token|bearer|sk-[a-z0-9]+)/i.test(promptText)) {
    score -= 45;
    alerts.push("⛔ Posible exposición de credenciales o API keys (Riesgo OWASP Privacidad).");
  }
  if (/(\b\d{8}\b|@[a-z0-9.-]+\.[a-z]{2,})/i.test(promptText)) {
    score -= 25;
    alerts.push("⚠️ Posibles datos personales (DNI o correo electrónico) detectados.");
  }
  if (promptText.trim().length < 35) {
    score -= 15;
    alerts.push("ℹ️ Prompt muy breve: agrega rol, contexto y criterios de seguridad/licencia.");
  }
  if (!sourceText.trim()) {
    score -= 20;
    alerts.push("⚠️ Falta especificar la fuente primaria de contraste (IEEE, ISO, OWASP, Atlassian).");
  }

  if (!alerts.length) {
    alerts.push("✓ Prompt conforme: sin datos sensibles, con contexto técnico y fuente primaria de contraste.");
  }

  return { score: Math.max(0, score), alerts };
}

function initAiGovernanceView() {
  const tbody = document.getElementById("promptTableBody");
  const form = document.getElementById("promptForm");
  if (!tbody || !form) return;

  const toolFilter = document.getElementById("aiFilterTool");
  const promptInput = document.getElementById("aiPromptText");
  const sourceInput = document.getElementById("aiSource");
  const badgeCount = document.getElementById("promptBadgeCount");

  const updateAuditMeter = () => {
    const scoreBar = document.getElementById("auditScoreBar");
    const scoreLabel = document.getElementById("auditScoreLabel");
    const alertsBox = document.getElementById("auditAlertsBox");
    if (!scoreBar || !scoreLabel || !alertsBox) return;

    const result = analyzePromptSecurity(promptInput.value, sourceInput.value);
    scoreLabel.textContent = `${result.score}% cumplimiento`;
    scoreBar.style.width = `${result.score}%`;
    scoreBar.style.background =
      result.score >= 80 ? "var(--success)" : result.score >= 50 ? "var(--warning)" : "var(--danger)";

    alertsBox.innerHTML = result.alerts.map((a) => `<div>${escapeHtml(a)}</div>`).join("");
  };

  const btnRisky = document.getElementById("loadRiskyPromptBtn");
  const btnSafe = document.getElementById("loadSafePromptBtn");

  if (btnRisky) {
    btnRisky.addEventListener("click", () => {
      document.getElementById("aiPurpose").value = "Generar conexión a BD sin revisión";
      promptInput.value = "Conecta mi app usando api_key=123456-secret y password=admin123 para Juan DNI 71234567";
      sourceInput.value = "";
      updateAuditMeter();
      showToast("⚠️ Ejemplo riesgoso cargado: observa la alerta OWASP.");
    });
  }

  if (btnSafe) {
    btnSafe.addEventListener("click", () => {
      document.getElementById("aiPurpose").value = "Validar checklist Docs as Code para AA3";
      promptInput.value =
        "Actúa como auditor de calidad de software. Propón una lista de verificación para validar que cada Pull Request en Git incluya actualización Markdown y revisión de seguridad según OWASP e ISO/IEC 12207.";
      sourceInput.value = "OWASP AI Security Guide (2024) & ISO/IEC 12207";
      updateAuditMeter();
      showToast("✓ Ejemplo conforme cargado.");
    });
  }

  if (promptInput) promptInput.addEventListener("input", updateAuditMeter);
  if (sourceInput) sourceInput.addEventListener("input", updateAuditMeter);
  updateAuditMeter();

  const renderPrompts = () => {
    const filterTool = toolFilter ? toolFilter.value : "all";
    const filtered = appState.prompts.filter((p) => filterTool === "all" || p.tool === filterTool);

    if (badgeCount) {
      badgeCount.textContent = `${filtered.length} Registro${filtered.length === 1 ? "" : "s"} Auditado${filtered.length === 1 ? "" : "s"}`;
    }

    tbody.innerHTML = filtered
      .map((p) => {
        const idx = appState.prompts.indexOf(p);
        const tagClass = p.verdict.includes("parcial") ? "tag-warn" : "tag-success";
        return `
        <tr>
          <td><strong>${escapeHtml(p.id)}</strong><br><span class="cell-sub">${escapeHtml(p.purpose)}</span></td>
          <td><span class="tag tag-info">${escapeHtml(p.tool)}</span></td>
          <td class="cell-prompt">${escapeHtml(p.prompt.slice(0, 110))}${p.prompt.length > 110 ? "..." : ""}</td>
          <td>${escapeHtml(p.source)}</td>
          <td>
            <div class="btn-group">
              <span class="tag ${tagClass}">${escapeHtml(p.verdict)}</span>
              <button type="button" class="btn btn-outline btn-sm view-prompt-btn" data-idx="${idx}">Detalle</button>
            </div>
          </td>
        </tr>
      `;
      })
      .join("");

    tbody.querySelectorAll(".view-prompt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = appState.prompts[Number(btn.dataset.idx)];
        if (!item) return;
        openModal(
          `${item.id} — ${item.purpose}`,
          `
            <p><strong>Herramienta IA:</strong> ${escapeHtml(item.tool)} &nbsp;|&nbsp; <strong>Dictamen:</strong> ${escapeHtml(item.verdict)}</p>
            <p><strong>Fuente Primaria de Contraste:</strong> ${escapeHtml(item.source)}</p>
            <div class="modal-pre">${escapeHtml(item.prompt)}</div>
            <p class="modal-note"><strong>Validación Humana del Equipo:</strong> ${escapeHtml(item.notes || "Verificado sin datos sensibles y alineado a OWASP AI Security Guide.")}</p>
          `
        );
      });
    });
  };

  if (toolFilter) toolFilter.addEventListener("change", renderPrompts);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const audit = analyzePromptSecurity(promptInput.value, sourceInput.value);
    if (audit.score < 60) {
      showToast("⛔ Auditoría OWASP bloqueada: corrige las alertas de privacidad o fuente antes de guardar.");
      return;
    }

    const tool = document.getElementById("aiTool").value;
    const purpose = document.getElementById("aiPurpose").value.trim();
    const prompt = promptInput.value.trim();
    const source = sourceInput.value.trim();
    const nextId = `P-0${appState.prompts.length + 1}`;

    appState.prompts.unshift({
      id: nextId,
      purpose,
      tool,
      prompt,
      source,
      verdict: "Validado OWASP/ISO",
      notes: "Auditado en vivo en prototipo AA3 con score OWASP >= 80%."
    });
    addActivity(`IA Auditada (${nextId}): ${purpose}`, "Yair Padilla", "Validado", "tag-success");
    saveState();
    renderPrompts();
    form.reset();
    updateAuditMeter();
    showToast(`✓ Prompt ${nextId} auditado y guardado en 03_Prompts_IA.`);
  });

  renderPrompts();
}

/* ----------------- MÓDULO 5: EQUIPO & NORMATIVA (Equipo & Normativa.html) ----------------- */

function initTeamNormativeView() {
  const teamGrid = document.getElementById("interactiveTeamGrid");
  const kanbanBoard = document.getElementById("kanbanBoard");
  const scheduleBody = document.getElementById("scheduleTableBody");
  const normBody = document.getElementById("normativeTableBody");
  if (!teamGrid && !kanbanBoard) return;

  // --- Matriz de Roles Interactiva ---
  if (teamGrid) {
    teamGrid.innerHTML = TEAM_MEMBERS.map(
      (m, idx) => `
      <div class="member-card" data-member="${idx}">
        <div class="avatar">${escapeHtml(m.initials)}</div>
        <h4>${escapeHtml(m.name)}</h4>
        <div class="member-role">${escapeHtml(m.role)}</div>
        <p>${escapeHtml(m.summary)}</p>
        <div class="mt-sm"><span class="tag tag-info">Ver aportes AA1-AA3</span></div>
      </div>
    `
    ).join("");

    teamGrid.querySelectorAll(".member-card").forEach((card) => {
      card.addEventListener("click", () => {
        const m = TEAM_MEMBERS[Number(card.dataset.member)];
        if (!m) return;
        openModal(
          `${m.name} — ${m.role}`,
          `
            <p>${escapeHtml(m.summary)}</p>
            <h4 class="modal-subtitle">Entregables y responsabilidades clave:</h4>
            <ul class="modal-list">
              ${m.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
            </ul>
          `
        );
      });
    });
  }

  // --- Cronograma (Anexo 4 AA2) ---
  if (scheduleBody) {
    scheduleBody.innerHTML = SCHEDULE_DATA.map((row) => {
      const tagClass = row.estado === "Completado" ? "tag-success" : "tag-info";
      return `
        <tr>
          <td><strong>Sem. ${escapeHtml(row.sem)}</strong></td>
          <td>${escapeHtml(row.fase)}</td>
          <td>${escapeHtml(row.act)}</td>
          <td>${escapeHtml(row.resp)}</td>
          <td><span class="tag ${tagClass}">${escapeHtml(row.estado)}</span></td>
        </tr>
      `;
    }).join("");
  }

  // --- Tablero Kanban (con persistencia en localStorage) ---
  const renderKanban = () => {
    if (!kanbanBoard) return;
    const cols = ["Pendiente", "En progreso", "Completado"];
    kanbanBoard.innerHTML = cols
      .map((colStatus) => {
        const cards = appState.kanban.filter((k) => k.status === colStatus);
        const badgeTag =
          colStatus === "Completado" ? "tag-success" : colStatus === "En progreso" ? "tag-info" : "tag-warn";

        return `
        <div class="kanban-col">
          <div class="kanban-col-header">
            <span>${escapeHtml(colStatus)}</span>
            <span class="tag ${badgeTag}">${cards.length}</span>
          </div>
          ${cards
            .map(
              (k) => `
            <div class="kanban-card">
              <strong>${escapeHtml(k.title)}</strong>
              <div class="cell-sub">👤 ${escapeHtml(k.owner)} • ${escapeHtml(k.stage)}</div>
              <div class="kanban-actions">
                <select class="filter-select kanban-select kanban-status-select" data-id="${escapeHtml(k.id)}">
                  <option value="Pendiente" ${k.status === "Pendiente" ? "selected" : ""}>Pendiente</option>
                  <option value="En progreso" ${k.status === "En progreso" ? "selected" : ""}>En progreso</option>
                  <option value="Completado" ${k.status === "Completado" ? "selected" : ""}>Completado</option>
                </select>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      })
      .join("");

    kanbanBoard.querySelectorAll(".kanban-status-select").forEach((sel) => {
      sel.addEventListener("change", () => {
        const task = appState.kanban.find((item) => item.id === sel.dataset.id);
        if (!task) return;
        task.status = sel.value;
        addActivity(`Tablero AA3: "${task.title}" → ${task.status}`, task.owner, task.status, "tag-info");
        saveState();
        renderKanban();
        showToast(`✓ Estado actualizado: ${task.title} (${task.status})`);
      });
    });
  };

  // --- Base Normativa y Fuentes Primarias (APA 7) ---
  if (normBody) {
    normBody.innerHTML = NORMATIVE_SOURCES.map(
      (n, idx) => `
      <tr>
        <td><strong>${escapeHtml(n.title)}</strong></td>
        <td><span class="tag tag-info">${escapeHtml(n.type)}</span></td>
        <td>${escapeHtml(n.application)}</td>
        <td><button type="button" class="btn btn-outline btn-sm copy-apa-btn" data-idx="${idx}">📋 Copiar APA</button></td>
      </tr>
    `
    ).join("");

    normBody.querySelectorAll(".copy-apa-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const item = NORMATIVE_SOURCES[Number(btn.dataset.idx)];
        if (!item) return;
        try {
          await navigator.clipboard.writeText(item.apa);
          showToast("📋 Cita APA copiada al portapapeles.");
        } catch {
          openModal("Cita en Formato APA 7", `<div class="modal-pre">${escapeHtml(item.apa)}</div>`);
        }
      });
    });
  }

  renderKanban();
}

/* ----------------- INICIALIZACIÓN ----------------- */

document.addEventListener("DOMContentLoaded", () => {
  initGlobalControls();
  initDashboard();
  initSsotView();
  initDocsAsCodeView();
  initAiGovernanceView();
  initTeamNormativeView();
});

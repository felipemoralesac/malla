const CAREERS = {
  "lic-mat": {
    name: "Licenciatura en Matemática",
    shortLabel: "8 semestres",
    file: "data/licenciatura-en-matematica.json"
  },
  "ped-mat-uc": {
    name: "Pedagogía en Matemática UC",
    shortLabel: "10 semestres",
    file: "data/pedagogia-en-matematica-uc.json"
  },
  "fono-uc": {
    name: "Fonoaudiología UC",
    shortLabel: "10 semestres",
    file: "data/fonoaudiologia-uc.json"
  }
};

const THEMES = {
  mint: {
    bg: "#eef7f2", card: "#d7f0e3", text: "#1f2c2b", accent: "#8bc6a9",
    coreqBg: "#e3f5f6", coreqBorder: "#0e8a93", coreqBadgeBg: "#c9eff1", coreqBadgeInk: "#0c4e54",
    linePrereq: "#0f766e", lineCoreq: "#6d28d9", lineYear: "#d97706"
  },
  sunset: {
    bg: "#fff4ec", card: "#fde1d3", text: "#331b1a", accent: "#f1a07f",
    coreqBg: "#fef0e6", coreqBorder: "#c2410c", coreqBadgeBg: "#fed7aa", coreqBadgeInk: "#7c2d12",
    linePrereq: "#c2410c", lineCoreq: "#0f766e", lineYear: "#b45309"
  },
  rose: {
    bg: "#fff0f5", card: "#ffd9e8", text: "#2d1a23", accent: "#f3a6c4",
    coreqBg: "#f5ecff", coreqBorder: "#9333ea", coreqBadgeBg: "#e9d5ff", coreqBadgeInk: "#581c87",
    linePrereq: "#be185d", lineCoreq: "#7e22ce", lineYear: "#b45309"
  },
  lavender: {
    bg: "#f6f3ff", card: "#e7defc", text: "#2a1f3c", accent: "#b8a1f4",
    coreqBg: "#e8f4ff", coreqBorder: "#2563eb", coreqBadgeBg: "#dbeafe", coreqBadgeInk: "#1e3a8a",
    linePrereq: "#6d28d9", lineCoreq: "#0284c7", lineYear: "#c2410c"
  },
  sky: {
    bg: "#f0f7ff", card: "#dbeafd", text: "#1f2a38", accent: "#9ac3f5",
    coreqBg: "#e7f8f1", coreqBorder: "#059669", coreqBadgeBg: "#d1fae5", coreqBadgeInk: "#065f46",
    linePrereq: "#1d4ed8", lineCoreq: "#059669", lineYear: "#d97706"
  },
  sage: {
    bg: "#f2f7f2", card: "#dfeee1", text: "#1f2b1f", accent: "#9ac9a3",
    coreqBg: "#eef6e8", coreqBorder: "#4d7c0f", coreqBadgeBg: "#dcfce7", coreqBadgeInk: "#166534",
    linePrereq: "#15803d", lineCoreq: "#0f766e", lineYear: "#b45309"
  },
  melon: {
    bg: "#fff7f0", card: "#ffe3d1", text: "#321f16", accent: "#f2b48a",
    coreqBg: "#fff1f2", coreqBorder: "#e11d48", coreqBadgeBg: "#ffe4e6", coreqBadgeInk: "#881337",
    linePrereq: "#c2410c", lineCoreq: "#be123c", lineYear: "#0f766e"
  },
  space: {
    bg: "#eef0ff", card: "#dfe4ff", text: "#1f2337", accent: "#9db7ff",
    coreqBg: "#f3e8ff", coreqBorder: "#7c3aed", coreqBadgeBg: "#e9d5ff", coreqBadgeInk: "#4c1d95",
    linePrereq: "#4338ca", lineCoreq: "#9333ea", lineYear: "#d97706"
  },
  midnight: {
    bg: "#0f172a", card: "#1e293b", text: "#e2e8f0", accent: "#38bdf8",
    coreqBg: "#173042", coreqBorder: "#2dd4bf", coreqBadgeBg: "#134e4a", coreqBadgeInk: "#99f6e4",
    linePrereq: "#38bdf8", lineCoreq: "#2dd4bf", lineYear: "#fbbf24"
  },
  shiba: {
    bg: "#f5e9dc", card: "#fefefe", text: "#2c1f14", accent: "#e09c52", image: "foto.jpg",
    coreqBg: "#fef3e2", coreqBorder: "#b45309", coreqBadgeBg: "#fde68a", coreqBadgeInk: "#78350f",
    linePrereq: "#9a3412", lineCoreq: "#0f766e", lineYear: "#b45309"
  }
};

// Compact embedded fallback (keeps offline / file:// opening working seamlessly)
const FALLBACK_DATA = {
  "lic-mat": {
    courses: {
      "c-0-0": { id: "c-0-0", code: "MAT1104", name: "Introducción al Cálculo", credits: 12, type: "normal", completed: false, prereqs: [] },
      "c-0-1": { id: "c-0-1", code: "MAT1304", name: "Introducción a la Geometría", credits: 12, type: "normal", completed: false, prereqs: [] },
      "c-0-2": { id: "c-0-2", code: "MAT1204", name: "Introducción al Álgebra", credits: 12, type: "normal", completed: false, prereqs: [] },
      "c-0-3": { id: "c-0-3", code: "MAT0004", name: "Taller de Matemáticas", credits: 14, type: "normal", completed: false, prereqs: [] },
      "c-1-0": { id: "c-1-0", code: "MAT1114", name: "Cálculo I", credits: 15, type: "normal", completed: false, prereqs: ["MAT1104"] },
      "c-1-1": { id: "c-1-1", code: "MAT1214", name: "Introducción al Álgebra Lineal", credits: 15, type: "normal", completed: false, prereqs: ["MAT1204", "MAT1304"] },
      "c-1-2": { id: "c-1-2", code: "IIC1103", name: "Introducción a la Programación", credits: 10, type: "normal", completed: false, prereqs: [] },
      "c-1-3": { id: "c-1-3", code: "FOGE", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "c-2-0": { id: "c-2-0", code: "MAT1124", name: "Cálculo II", credits: 15, type: "normal", completed: false, prereqs: ["MAT1114"] },
      "c-2-1": { id: "c-2-1", code: "MAT1224", name: "Álgebra Lineal", credits: 15, type: "normal", completed: false, prereqs: ["MAT1214"] },
      "c-2-2": { id: "c-2-2", code: "MAT1314", name: "Introducción a la Combinatoria", credits: 10, type: "normal", completed: false, prereqs: ["IIC1103", "MAT1214"] },
      "c-2-3": { id: "c-2-3", code: "FIL2001", name: "Filosofía: ¿Para qué?", credits: 10, type: "normal", completed: false, prereqs: [] },
      "c-3-0": { id: "c-3-0", code: "MAT1134", name: "Cálculo III", credits: 15, type: "normal", completed: false, prereqs: ["MAT1124", "MAT0004"] },
      "c-3-1": { id: "c-3-1", code: "MAT2234", name: "Álgebra Abstracta I", credits: 15, type: "normal", completed: false, prereqs: ["MAT1224"] },
      "c-3-2": { id: "c-3-2", code: "EYP2104", name: "Estadística para Matemáticas", credits: 10, type: "normal", completed: false, prereqs: ["MAT1314", "MAT1134"] },
      "c-3-3": { id: "c-3-3", code: "FOGE1", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "c-4-0": { id: "c-4-0", code: "MAT2514", name: "Análisis Real", credits: 15, type: "normal", completed: false, prereqs: ["MAT1134"] },
      "c-4-1": { id: "c-4-1", code: "MAT2244", name: "Álgebra Abstracta II", credits: 15, type: "normal", completed: false, prereqs: ["MAT2234"] },
      "c-4-2": { id: "c-4-2", code: "MAT2704", name: "Variable Compleja", credits: 10, type: "normal", completed: false, prereqs: ["MAT1134", "MAT1214"] },
      "c-4-3": { id: "c-4-3", code: "FOGE2", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "c-5-0": { id: "c-5-0", code: "MAT2534", name: "Teoría de la Integración", credits: 15, type: "normal", completed: false, prereqs: ["MAT2514"] },
      "c-5-1": { id: "c-5-1", code: "MAT2544", name: "Topología", credits: 15, type: "normal", completed: false, prereqs: ["MAT2234", "MAT2534"] },
      "c-5-2": { id: "c-5-2", code: "MAT2504", name: "Ecuaciones Diferenciales Ordinarias", credits: 10, type: "normal", completed: false, prereqs: ["MAT1134"] },
      "c-5-3": { id: "c-5-3", code: "FOGE3", name: "Formación Teológica", credits: 10, type: "general", completed: false, prereqs: [] },
      "c-6-0": { id: "c-6-0", code: "OPDEPR", name: "Optativo de Profundización", credits: 10, type: "normal", completed: false, prereqs: ["MAT2514", "MAT2244", "MAT2704"] },
      "c-6-1": { id: "c-6-1", code: "OPDEPR1", name: "Optativo de Profundización", credits: 10, type: "normal", completed: false, prereqs: ["MAT2514", "MAT2244", "MAT2704"] },
      "c-6-2": { id: "c-6-2", code: "OPDEPR2", name: "Optativo de Profundización", credits: 10, type: "normal", completed: false, prereqs: ["MAT2514", "MAT2244", "MAT2704"] },
      "c-6-3": { id: "c-6-3", code: "FOGE4", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "c-7-0": { id: "c-7-0", code: "MAT3094", name: "Taller de Trabajo Matemático", credits: 20, type: "normal", completed: false, prereqs: ["MAT2534", "MAT2244"] },
      "c-7-1": { id: "c-7-1", code: "OPDEPR3", name: "Optativo de Profundización", credits: 10, type: "normal", completed: false, prereqs: ["MAT2534", "MAT2544", "MAT2504"] },
      "c-7-2": { id: "c-7-2", code: "OPDEPR4", name: "Optativo de Profundización", credits: 10, type: "normal", completed: false, prereqs: ["MAT2534", "MAT2544", "MAT2504"] },
      "c-7-3": { id: "c-7-3", code: "FOGE5", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "c-ws42sre": { id: "c-ws42sre", code: "FOGE6", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] }
    },
    semesters: [
      { id: "sem-1", title: "Semestre 1", courseIds: ["c-0-0", "c-0-1", "c-0-2", "c-0-3"] },
      { id: "sem-2", title: "Semestre 2", courseIds: ["c-1-0", "c-1-1", "c-1-2", "c-1-3"] },
      { id: "sem-3", title: "Semestre 3", courseIds: ["c-2-0", "c-2-1", "c-2-2", "c-2-3"] },
      { id: "sem-4", title: "Semestre 4", courseIds: ["c-3-0", "c-3-1", "c-3-2", "c-3-3"] },
      { id: "sem-5", title: "Semestre 5", courseIds: ["c-4-0", "c-4-1", "c-4-2", "c-4-3"] },
      { id: "sem-6", title: "Semestre 6", courseIds: ["c-5-0", "c-5-1", "c-5-2", "c-5-3"] },
      { id: "sem-7", title: "Semestre 7", courseIds: ["c-6-0", "c-6-1", "c-6-2", "c-6-3", "c-ws42sre"] },
      { id: "sem-8", title: "Semestre 8", courseIds: ["c-7-0", "c-7-1", "c-7-2", "c-7-3"] }
    ],
    semesterOrder: ["sem-1", "sem-2", "sem-3", "sem-4", "sem-5", "sem-6", "sem-7", "sem-8"]
  },
  "ped-mat-uc": {
    courses: {
      "pm1-0": { id: "pm1-0", code: "ECM500M", name: "Introducción a la Enseñanza de la Matemática", credits: 5, type: "normal", completed: false, prereqs: [] },
      "pm1-1": { id: "pm1-1", code: "MAT1104", name: "Introducción al Cálculo", credits: 12, type: "normal", completed: false, prereqs: [] },
      "pm1-2": { id: "pm1-2", code: "MAT1204", name: "Introducción al Álgebra", credits: 12, type: "normal", completed: false, prereqs: [] },
      "pm1-3": { id: "pm1-3", code: "MAT1304", name: "Introducción a la Geometría", credits: 12, type: "normal", completed: false, prereqs: [] },
      "pm1-4": { id: "pm1-4", code: "MAT0004", name: "Taller de Matemáticas", credits: 14, type: "normal", completed: false, prereqs: [] },
      "pm2-0": { id: "pm2-0", code: "EDU0311", name: "Teoría de la Educación", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm2-1": { id: "pm2-1", code: "MAT1219", name: "Álgebra Lineal", credits: 15, type: "normal", completed: false, prereqs: ["MAT1204"] },
      "pm2-2": { id: "pm2-2", code: "MAT1114", name: "Cálculo I", credits: 15, type: "normal", completed: false, prereqs: ["MAT1104"] },
      "pm2-3": { id: "pm2-3", code: "FIL2001", name: "Filosofía: ¿Para qué?", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm3-0": { id: "pm3-0", code: "MAT1124", name: "Cálculo II", credits: 15, type: "normal", completed: false, prereqs: ["MAT1114"] },
      "pm3-1": { id: "pm3-1", code: "EYP1707", name: "Introducción al Manejo y Exploración de Datos", credits: 15, type: "normal", completed: false, prereqs: [] },
      "pm3-2": { id: "pm3-2", code: "EDU0165", name: "Educación y Sociedad", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm3-3": { id: "pm3-3", code: "TTF", name: "Formación Teológica", credits: 10, type: "general", completed: false, prereqs: [] },
      "pm4-0": { id: "pm4-0", code: "EDU0160", name: "Desarrollo y Aprendizaje del Adolescente", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm4-1": { id: "pm4-1", code: "MAT1134", name: "Cálculo III", credits: 15, type: "normal", completed: false, prereqs: ["MAT1124"] },
      "pm4-2": { id: "pm4-2", code: "EDU011M", name: "Práctica 1: Educación Media en Matemática", credits: 5, type: "normal", completed: false, prereqs: ["EDU0160(C)"] },
      "pm4-3": { id: "pm4-3", code: "EYP1016", name: "Introducción a la Estadística", credits: 15, type: "normal", completed: false, prereqs: ["MAT1114"] },
      "pm4-4": { id: "pm4-4", code: "OFG1", name: "Electivo de Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "pm5-0": { id: "pm5-0", code: "MAT2507", name: "Introducción al Análisis", credits: 10, type: "normal", completed: false, prereqs: ["MAT1134"] },
      "pm5-1": { id: "pm5-1", code: "MAT2227", name: "Álgebra I", credits: 10, type: "normal", completed: false, prereqs: ["MAT1219"] },
      "pm5-2": { id: "pm5-2", code: "EDU0317", name: "Diversidad e Inclusión en Educación", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm5-3": { id: "pm5-3", code: "OFG2", name: "Electivo de Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "pm5-4": { id: "pm5-4", code: "OFG3", name: "Electivo de Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "pm6-0": { id: "pm6-0", code: "MAT2237", name: "Álgebra II", credits: 10, type: "normal", completed: false, prereqs: ["MAT2227"] },
      "pm6-1": { id: "pm6-1", code: "EDU0162", name: "Currículum", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm6-2": { id: "pm6-2", code: "EDU0300", name: "Didáctica de la Aritmética, del Álgebra y Funciones", credits: 10, type: "normal", completed: false, prereqs: ["EDU0165", "EDU0160", "EDU0317", "EDU0162(C)", "EDU012M(C)"] },
      "pm6-3": { id: "pm6-3", code: "EDU012M", name: "Práctica 2: Educación Media en Matemática", credits: 10, type: "normal", completed: false, prereqs: ["EDU011M", "EDU0300(C)"], requiredYear: 1 },
      "pm6-4": { id: "pm6-4", code: "OFG4", name: "Electivo de Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "pm7-0": { id: "pm7-0", code: "ECM232M", name: "Geometría Euclidiana", credits: 10, type: "normal", completed: false, prereqs: ["MAT1134", "MAT2237"] },
      "pm7-1": { id: "pm7-1", code: "EDU0163", name: "Evaluación en Educación Media", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm7-2": { id: "pm7-2", code: "EDU0301", name: "Didáctica de la Geometría y de la Estadística", credits: 10, type: "normal", completed: false, prereqs: ["EDU0300"] },
      "pm7-3": { id: "pm7-3", code: "EDU013M", name: "Práctica 3: Educación Media en Matemática", credits: 15, type: "normal", completed: false, prereqs: ["EDU012M", "EDU0301(C)"], requiredYear: 2 },
      "pm8-0": { id: "pm8-0", code: "ECM409M", name: "Seminario de Investigación Aplicada a la Enseñanza/Aprendizaje de la Matemática", credits: 10, type: "normal", completed: false, prereqs: ["EDU013M", "EDU0301"] },
      "pm8-1": { id: "pm8-1", code: "ECM111M", name: "Estadística y Probabilidad", credits: 10, type: "normal", completed: false, prereqs: ["MAT1124", "EYP1016"] },
      "pm8-2": { id: "pm8-2", code: "EDU0161", name: "Gestión de Aulas Heterogéneas", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm8-3": { id: "pm8-3", code: "OFG5", name: "Electivo de Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "pm8-4": { id: "pm8-4", code: "OFG6", name: "Electivo de Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "pm9-0": { id: "pm9-0", code: "ECM201M", name: "Pensamiento Computacional", credits: 10, type: "normal", completed: false, prereqs: [] },
      "pm9-1": { id: "pm9-1", code: "EDU0302", name: "Didáctica de la Geometría 3D, Análisis y Estadística Inferencial", credits: 10, type: "normal", completed: false, prereqs: ["EDU0301", "EDU014M(C)"] },
      "pm9-2": { id: "pm9-2", code: "EDU014M", name: "Práctica Profesional 1: Educación Media en Matemática", credits: 20, type: "normal", completed: false, prereqs: ["EDU013M", "EDU0302(C)"] },
      "pm9-3": { id: "pm9-3", code: "OPT0001", name: "Electivo de Profundización", credits: 10, type: "general", completed: false, prereqs: [] },
      "pm10-0": { id: "pm10-0", code: "MAT2006", name: "Historia de la Matemática", credits: 10, type: "normal", completed: false, prereqs: ["MAT2507", "MAT2237"] },
      "pm10-1": { id: "pm10-1", code: "ECM202M", name: "Modelación Matemática", credits: 10, type: "normal", completed: false, prereqs: ["MAT2507"] },
      "pm10-2": { id: "pm10-2", code: "EDU015M", name: "Práctica Profesional 2: Educación Media en Matemática", credits: 20, type: "normal", completed: false, prereqs: ["EDU014M"] },
      "pm10-3": { id: "pm10-3", code: "EDU556", name: "Dimensión Ética de la Profesión Docente", credits: 5, type: "normal", completed: false, prereqs: [] }
    },
    semesters: [
      { id: "sem-1", title: "Semestre 1", courseIds: ["pm1-0", "pm1-1", "pm1-2", "pm1-3", "pm1-4"] },
      { id: "sem-2", title: "Semestre 2", courseIds: ["pm2-0", "pm2-1", "pm2-2", "pm2-3"] },
      { id: "sem-3", title: "Semestre 3", courseIds: ["pm3-0", "pm3-1", "pm3-2", "pm3-3"] },
      { id: "sem-4", title: "Semestre 4", courseIds: ["pm4-0", "pm4-1", "pm4-2", "pm4-3", "pm4-4"] },
      { id: "sem-5", title: "Semestre 5", courseIds: ["pm5-0", "pm5-1", "pm5-2", "pm5-3", "pm5-4"] },
      { id: "sem-6", title: "Semestre 6", courseIds: ["pm6-0", "pm6-1", "pm6-2", "pm6-3", "pm6-4"] },
      { id: "sem-7", title: "Semestre 7", courseIds: ["pm7-0", "pm7-1", "pm7-2", "pm7-3"] },
      { id: "sem-8", title: "Semestre 8", courseIds: ["pm8-0", "pm8-1", "pm8-2", "pm8-3", "pm8-4"] },
      { id: "sem-9", title: "Semestre 9", courseIds: ["pm9-0", "pm9-1", "pm9-2", "pm9-3"] },
      { id: "sem-10", title: "Semestre 10", courseIds: ["pm10-0", "pm10-1", "pm10-2", "pm10-3"] }
    ],
    semesterOrder: ["sem-1", "sem-2", "sem-3", "sem-4", "sem-5", "sem-6", "sem-7", "sem-8", "sem-9", "sem-10"]
  },
  "fono-uc": {
    courses: {
      "fn1-0": { id: "fn1-0", code: "MAT1000", name: "Precálculo", credits: 10, type: "normal", completed: false, prereqs: [] },
      "fn1-1": { id: "fn1-1", code: "BIO141C", name: "Biología de la Célula", credits: 10, type: "normal", completed: false, prereqs: [] },
      "fn1-2": { id: "fn1-2", code: "MEF102A", name: "Anatomía General y del Desarrollo", credits: 10, type: "normal", completed: false, prereqs: [] },
      "fn1-3": { id: "fn1-3", code: "FON101A", name: "Introducción a la Fonoaudiología", credits: 5, type: "normal", completed: false, prereqs: [] },
      "fn1-4": { id: "fn1-4", code: "PSI1101", name: "Procesos Psicológicos Básicos", credits: 10, type: "normal", completed: false, prereqs: [] },
      "fn1-5": { id: "fn1-5", code: "LET011F", name: "Fundamentos Lingüísticos para Fonoaudiología", credits: 5, type: "normal", completed: false, prereqs: [] },
      "fn2-0": { id: "fn2-0", code: "FIS122F", name: "Física Acústica", credits: 10, type: "normal", completed: false, prereqs: ["MAT1000"] },
      "fn2-1": { id: "fn2-1", code: "BIO135F", name: "Fisiología", credits: 10, type: "normal", completed: false, prereqs: ["BIO141C"] },
      "fn2-2": { id: "fn2-2", code: "MEF105A", name: "Anatomía de Cabeza y Cuello y Neuroanatomía", credits: 10, type: "normal", completed: false, prereqs: ["MEF102A"] },
      "fn2-3": { id: "fn2-3", code: "LET012F", name: "Morfosintaxis del Español", credits: 10, type: "normal", completed: false, prereqs: ["LET011F"] },
      "fn2-4": { id: "fn2-4", code: "OFG-S2", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "fn3-0": { id: "fn3-0", code: "MEF205A", name: "Bioestadística", credits: 5, type: "normal", completed: false, prereqs: ["MAT1000"] },
      "fn3-1": { id: "fn3-1", code: "MEF201B", name: "Fisiopatología", credits: 10, type: "normal", completed: false, prereqs: ["BIO135F"] },
      "fn3-2": { id: "fn3-2", code: "LET015F", name: "Semántica y Pragmática", credits: 5, type: "normal", completed: false, prereqs: ["LET012F"] },
      "fn3-3": { id: "fn3-3", code: "LET013F", name: "Fonética y Fonología", credits: 10, type: "normal", completed: false, prereqs: ["LET012F"] },
      "fn3-4": { id: "fn3-4", code: "FON206A", name: "Curso de Vida y Desarrollo Humano", credits: 10, type: "normal", completed: false, prereqs: ["FON101A"] },
      "fn3-5": { id: "fn3-5", code: "TTF", name: "Formación Teológica", credits: 10, type: "general", completed: false, prereqs: [] },
      "fn4-0": { id: "fn4-0", code: "FON208A", name: "Salud Pública y Comunitaria", credits: 5, type: "normal", completed: false, prereqs: ["MEF205A"] },
      "fn4-1": { id: "fn4-1", code: "FON204A", name: "Evaluación Audiológica Convencional", credits: 10, type: "normal", completed: false, prereqs: ["FIS122F", "MEF105A", "MEF201B"] },
      "fn4-2": { id: "fn4-2", code: "FON207A", name: "Sistema Nervioso en el Curso de Vida", credits: 10, type: "normal", completed: false, prereqs: ["MEF105A", "MEF201B"] },
      "fn4-3": { id: "fn4-3", code: "FON203A", name: "Psicolingüística Evolutiva", credits: 5, type: "normal", completed: false, prereqs: ["LET015F", "LET013F", "FON206A"] },
      "fn4-4": { id: "fn4-4", code: "FIL2001", name: "Filosofía ¿Para qué?", credits: 10, type: "normal", completed: false, prereqs: [] },
      "fn4-5": { id: "fn4-5", code: "OFG-S4", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "fn5-0": { id: "fn5-0", code: "FON314A", name: "Promoción en Salud", credits: 5, type: "normal", completed: false, prereqs: ["FON208A"] },
      "fn5-1": { id: "fn5-1", code: "FON301A", name: "Evaluación Audiológica Objetiva y Otoneurología", credits: 10, type: "normal", completed: false, prereqs: ["FON204A", "FON207A"] },
      "fn5-2": { id: "fn5-2", code: "FON303A", name: "Eufonía", credits: 5, type: "normal", completed: false, prereqs: ["FON207A"] },
      "fn5-3": { id: "fn5-3", code: "FON312A", name: "Fonoaudiología en Educación", credits: 10, type: "normal", completed: false, prereqs: ["FON203A"] },
      "fn5-4": { id: "fn5-4", code: "FON315A", name: "Motricidad Orofacial", credits: 10, type: "normal", completed: false, prereqs: ["FON207A", "FON203A"] },
      "fn5-5": { id: "fn5-5", code: "OFG-S5", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "fn6-0": { id: "fn6-0", code: "FON304A", name: "Evaluación de la Comunicación en Niñas, Niños y Adolescentes", credits: 10, type: "normal", completed: false, prereqs: ["FON314A", "FON312A", "FON315A"] },
      "fn6-1": { id: "fn6-1", code: "FON305A", name: "Intervención Auditiva", credits: 10, type: "normal", completed: false, prereqs: ["FON301A"] },
      "fn6-2": { id: "fn6-2", code: "FON313A", name: "Evaluación y Diagnóstico Vocal", credits: 10, type: "normal", completed: false, prereqs: ["FON303A", "FON315A"] },
      "fn6-3": { id: "fn6-3", code: "FON311A", name: "Bioética", credits: 5, type: "normal", completed: false, prereqs: [] },
      "fn6-4": { id: "fn6-4", code: "FON310A", name: "Neuropsicología del Lenguaje", credits: 5, type: "normal", completed: false, prereqs: ["FON207A"] },
      "fn6-5": { id: "fn6-5", code: "OFG-S6", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "fn7-0": { id: "fn7-0", code: "FON406A", name: "Intervención de la Comunicación en Niñas, Niños y Adolescentes", credits: 10, type: "normal", completed: false, prereqs: ["FON304A"] },
      "fn7-1": { id: "fn7-1", code: "FON403A", name: "Evaluación de la Comunicación en Adultos", credits: 10, type: "normal", completed: false, prereqs: ["FON304A", "FON310A"] },
      "fn7-2": { id: "fn7-2", code: "FON404A", name: "Intervención Vocal", credits: 10, type: "normal", completed: false, prereqs: ["FON313A"] },
      "fn7-3": { id: "fn7-3", code: "FON413A", name: "Fundamentos de Investigación y Formulación de Proyectos", credits: 5, type: "normal", completed: false, prereqs: ["FON304A", "FON305A", "FON311A"] },
      "fn7-4": { id: "fn7-4", code: "FON414X", name: "Optativo", credits: 5, type: "general", completed: false, prereqs: [] },
      "fn7-5": { id: "fn7-5", code: "OFG-S7", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "fn8-0": { id: "fn8-0", code: "MEF401A", name: "Gestión en Organizaciones de Salud", credits: 5, type: "normal", completed: false, prereqs: ["FON314A"] },
      "fn8-1": { id: "fn8-1", code: "FON407A", name: "Intervención Fonoaudiológica en Adultos", credits: 10, type: "normal", completed: false, prereqs: ["FON403A"] },
      "fn8-2": { id: "fn8-2", code: "FON402A", name: "Alteraciones de la Deglución y Alimentación en el Curso de Vida", credits: 10, type: "normal", completed: false, prereqs: ["FON403A", "FON404A"] },
      "fn8-3": { id: "fn8-3", code: "FON405A", name: "Investigación Fonoaudiológica Aplicada", credits: 10, type: "normal", completed: false, prereqs: ["FON413A"] },
      "fn8-4": { id: "fn8-4", code: "FON415X", name: "Optativo", credits: 5, type: "general", completed: false, prereqs: [] },
      "fn8-5": { id: "fn8-5", code: "OFG-S8", name: "Formación General", credits: 10, type: "general", completed: false, prereqs: [] },
      "fn9-0": { id: "fn9-0", code: "FON501A", name: "Internado en Educación", credits: 20, type: "normal", completed: false, prereqs: [], requiredYear: 4, requiredYearLabel: "Licenciatura" },
      "fn9-1": { id: "fn9-1", code: "FON502A", name: "Internado Clínico Adulto", credits: 20, type: "normal", completed: false, prereqs: [], requiredYear: 4, requiredYearLabel: "Licenciatura" },
      "fn9-2": { id: "fn9-2", code: "FON503A", name: "Internado Clínico Infanto-Juvenil", credits: 20, type: "normal", completed: false, prereqs: [], requiredYear: 4, requiredYearLabel: "Licenciatura" },
      "fn10-0": { id: "fn10-0", code: "FON506A", name: "Internado en Audiología", credits: 20, type: "normal", completed: false, prereqs: [], requiredYear: 4, requiredYearLabel: "Licenciatura" },
      "fn10-1": { id: "fn10-1", code: "FON504A", name: "Internado en Voz", credits: 20, type: "normal", completed: false, prereqs: [], requiredYear: 4, requiredYearLabel: "Licenciatura" },
      "fn10-2": { id: "fn10-2", code: "FON507A", name: "Internado Electivo", credits: 15, type: "normal", completed: false, prereqs: [], requiredYear: 4, requiredYearLabel: "Licenciatura" }
    },
    semesters: [
      { id: "sem-1", title: "Semestre 1", courseIds: ["fn1-0", "fn1-1", "fn1-2", "fn1-3", "fn1-4", "fn1-5"] },
      { id: "sem-2", title: "Semestre 2", courseIds: ["fn2-0", "fn2-1", "fn2-2", "fn2-3", "fn2-4"] },
      { id: "sem-3", title: "Semestre 3", courseIds: ["fn3-0", "fn3-1", "fn3-2", "fn3-3", "fn3-4", "fn3-5"] },
      { id: "sem-4", title: "Semestre 4", courseIds: ["fn4-0", "fn4-1", "fn4-2", "fn4-3", "fn4-4", "fn4-5"] },
      { id: "sem-5", title: "Semestre 5", courseIds: ["fn5-0", "fn5-1", "fn5-2", "fn5-3", "fn5-4", "fn5-5"] },
      { id: "sem-6", title: "Semestre 6", courseIds: ["fn6-0", "fn6-1", "fn6-2", "fn6-3", "fn6-4", "fn6-5"] },
      { id: "sem-7", title: "Semestre 7", courseIds: ["fn7-0", "fn7-1", "fn7-2", "fn7-3", "fn7-4", "fn7-5"] },
      { id: "sem-8", title: "Semestre 8", courseIds: ["fn8-0", "fn8-1", "fn8-2", "fn8-3", "fn8-4", "fn8-5"] },
      { id: "sem-9", title: "Semestre 9", courseIds: ["fn9-0", "fn9-1", "fn9-2"] },
      { id: "sem-10", title: "Semestre 10", courseIds: ["fn10-0", "fn10-1", "fn10-2"] }
    ],
    semesterOrder: ["sem-1", "sem-2", "sem-3", "sem-4", "sem-5", "sem-6", "sem-7", "sem-8", "sem-9", "sem-10"]
  }
};

const STORAGE_KEYS = {
  mobileMode: "malla-mobile-mode",
  mobileCols: "malla-mobile-cols",
  desktopCols: "malla-desktop-cols",
  mobileTutorialSeen: "malla-mobile-tutorial-seen",
  lastCareer: "malla-last-career",
  lineMode: "malla-line-mode"
};

const state = {
  careerId: null,
  courses: {},
  semesters: [],
  semesterOrder: [],
  colors: { ...THEMES.mint },
  dismissedAlerts: {},
  zoom: 1,
  deleteMode: false,
  currentPeriodIndex: 0,
  mobileMode: detectInitialMobileMode(),
  mobileCols: detectInitialMobileCols(),
  desktopCols: detectInitialDesktopCols(),
  lineModeEnabled: detectInitialLineMode(),
  toolsExpanded: false,
  activeMobileSemId: null,
  dockVisible: false,
  bottomDrawerOpen: false,
  portraitHintDismissed: false
};

// Cached O(N) lookup indexes rebuilt once per render
const indexes = {
  coursesByCode: new Map(),
  semestersById: new Map(),
  semesterPosByCourseId: new Map(),
  semesterIdByCourseId: new Map(),
  coreqMetaByCourseId: new Map()
};

const els = {
  launcher: document.getElementById("careerLauncher"),
  careerCards: document.getElementById("careerCards"),
  closeLauncher: document.getElementById("closeLauncher"),
  launcherModeDesktop: document.getElementById("launcherModeDesktop"),
  launcherModeMobile: document.getElementById("launcherModeMobile"),
  portraitHint: document.getElementById("portraitHint"),
  dismissPortraitHint: document.getElementById("dismissPortraitHint"),
  openCareerMenu: document.getElementById("openCareerMenu"),
  careerHeading: document.getElementById("careerHeading"),
  board: document.getElementById("board"),
  careerSelect: document.getElementById("careerSelect"),
  themeSelect: document.getElementById("themeSelect"),
  toggleLineMode: document.getElementById("toggleLineMode"),
  toggleMobileMode: document.getElementById("toggleMobileMode"),
  openHelpBtn: document.getElementById("openHelpBtn"),
  mobileHelpBtn: document.getElementById("mobileHelpBtn"),
  helpModal: document.getElementById("helpModal"),
  helpModalTitle: document.getElementById("helpModalTitle"),
  closeHelpModal: document.getElementById("closeHelpModal"),
  helpModalOk: document.getElementById("helpModalOk"),
  deskColsMinus: document.getElementById("deskColsMinus"),
  deskColsLabel: document.getElementById("deskColsLabel"),
  deskColsPlus: document.getElementById("deskColsPlus"),
  toggleToolsBtn: document.getElementById("toggleToolsBtn"),
  topControls: document.getElementById("topControls"),
  topToolsSlot: document.getElementById("topToolsSlot"),
  courseBlock: document.getElementById("courseBlock"),
  viewBlock: document.getElementById("viewBlock"),
  controlsSentinel: document.getElementById("controlsSentinel"),
  bottomDockWrap: document.getElementById("bottomDockWrap"),
  bottomDrawer: document.getElementById("bottomDrawer"),
  bottomToolsSlot: document.getElementById("bottomToolsSlot"),
  closeBottomDrawer: document.getElementById("closeBottomDrawer"),
  dockStatsChip: document.getElementById("dockStatsChip"),
  dockToggleForm: document.getElementById("dockToggleForm"),
  dockZoomOut: document.getElementById("dockZoomOut"),
  dockZoomReset: document.getElementById("dockZoomReset"),
  dockZoomIn: document.getElementById("dockZoomIn"),
  dockAddSem: document.getElementById("dockAddSem"),
  dockRemoveSem: document.getElementById("dockRemoveSem"),
  dockScrollTop: document.getElementById("dockScrollTop"),
  mobileSemNav: document.getElementById("mobileSemNav"),
  mobileSemPills: document.getElementById("mobileSemPills"),
  mobileColsMinus: document.getElementById("mobileColsMinus"),
  mobileColsLabel: document.getElementById("mobileColsLabel"),
  mobileColsPlus: document.getElementById("mobileColsPlus"),
  lineRouletteOverlay: document.getElementById("lineRouletteOverlay"),
  lineRoulette: document.getElementById("lineRoulette"),
  rouletteSvg: document.getElementById("rouletteSvg"),
  rouletteSatellites: document.getElementById("rouletteSatellites"),
  rouletteCode: document.getElementById("rouletteCode"),
  rouletteName: document.getElementById("rouletteName"),
  rouletteMeta: document.getElementById("rouletteMeta"),
  rouletteCaption: document.getElementById("rouletteCaption"),
  radialWheelOverlay: document.getElementById("radialWheelOverlay"),
  radialWheel: document.getElementById("radialWheel"),
  wheelSvg: document.getElementById("wheelSvg"),
  wheelNodes: document.getElementById("wheelNodes"),
  wheelCenter: document.getElementById("wheelCenter"),
  wheelCourseCode: document.getElementById("wheelCourseCode"),
  wheelCourseName: document.getElementById("wheelCourseName"),
  wheelTargetInfo: document.getElementById("wheelTargetInfo"),
  wheelHint: document.getElementById("wheelHint"),
  statCredits: document.getElementById("statCredits"),
  statDone: document.getElementById("statDone"),
  statPending: document.getElementById("statPending"),
  statSemProgress: document.getElementById("statSemProgress"),
  statPeriodProgress: document.getElementById("statPeriodProgress"),
  courseForm: document.getElementById("courseForm"),
  semesterSelect: document.getElementById("semesterSelect"),
  cancelEdit: document.getElementById("cancelEdit"),
  addSemester: document.getElementById("addSemester"),
  resetCareer: document.getElementById("resetCareer"),
  removeSemester: document.getElementById("removeSemester"),
  submitBtn: document.querySelector("#courseForm button[type='submit']"),
  zoomOut: document.getElementById("zoomOut"),
  zoomReset: document.getElementById("zoomReset"),
  zoomIn: document.getElementById("zoomIn"),
  lineOverlay: document.getElementById("lineOverlay"),
  lineHud: document.getElementById("lineHud"),
  moveSheet: document.getElementById("moveSheet"),
  moveSheetTitle: document.getElementById("moveSheetTitle"),
  moveSheetSubtitle: document.getElementById("moveSheetSubtitle"),
  moveSheetList: document.getElementById("moveSheetList"),
  closeMoveSheet: document.getElementById("closeMoveSheet"),
  toast: document.getElementById("toast"),
  toastMsg: document.getElementById("toastMsg"),
  toastOk: document.getElementById("toastOk")
};

let dragContext = null;
let touchDrag = null;
let editingCourseId = null;
let movingCourseId = null;
let toastAction = null;
let scrollSyncRaf = null;

// Line Mode state
let lineHoldTimer = null;
let lineHoldPending = null;
let activeLineCourseId = null;
let suppressNextCardClick = false;
let rouletteOpenTimer = null;
let rouletteCloseTimer = null;

// Radial Wheel state
let wheelState = null;

init();

function init() {
  populateCareers();
  applyColors();
  applyLineModeSetting(state.lineModeEnabled, false);
  applyMobileMode(state.mobileMode, false);
  applyMobileCols(state.mobileCols, false);
  applyDesktopCols(state.desktopCols, false);
  attachGlobalEvents();
  attachBoardDelegation();
  setupScrollDockObserver();
  checkPortraitHint();
  openCareerLauncher(false);
}

/* ==================== INITIALIZATION & LAUNCHER ==================== */
function detectInitialMobileMode() {
  const saved = safeGetItem(STORAGE_KEYS.mobileMode);
  if (saved === "1") return true;
  if (saved === "0") return false;
  return window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
}

function detectInitialMobileCols() {
  const saved = Number(safeGetItem(STORAGE_KEYS.mobileCols));
  return saved >= 1 && saved <= 4 ? saved : 3;
}

function detectInitialDesktopCols() {
  const saved = Number(safeGetItem(STORAGE_KEYS.desktopCols));
  return saved >= 2 && saved <= 6 ? saved : 5;
}

function detectInitialLineMode() {
  const saved = safeGetItem(STORAGE_KEYS.lineMode);
  return saved === "0" ? false : true;
}

function populateCareers() {
  els.careerSelect.innerHTML = "";
  Object.entries(CAREERS).forEach(([id, career]) => {
    const opt = document.createElement("option");
    opt.value = id;
    opt.textContent = career.name;
    els.careerSelect.appendChild(opt);
  });
}

function openCareerLauncher(canClose = Boolean(state.careerId)) {
  renderCareerLauncherCards();
  updateLauncherModeButtons();
  els.closeLauncher.classList.toggle("hidden", !canClose);
  els.launcher.classList.remove("hidden");
}

function closeCareerLauncher() {
  if (!state.careerId) return;
  els.launcher.classList.add("hidden");
}

function renderCareerLauncherCards() {
  const frag = document.createDocumentFragment();
  const lastCareer = safeGetItem(STORAGE_KEYS.lastCareer);

  Object.entries(CAREERS).forEach(([id, career]) => {
    const saved = readSavedState(id);
    const data = saved ? migrateSavedData(id, saved) : FALLBACK_DATA[id];
    const allCourses = Object.values(data.courses || {});
    const doneCourses = allCourses.filter((c) => c.completed);
    const totalCredits = allCourses.reduce((sum, c) => sum + (c.credits || 0), 0);
    const doneCredits = doneCourses.reduce((sum, c) => sum + (c.credits || 0), 0);
    const percent = allCourses.length ? Math.round((doneCourses.length * 100) / allCourses.length) : 0;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `career-option${state.careerId === id || (!state.careerId && lastCareer === id) ? " active" : ""}`;
    btn.dataset.careerId = id;

    const top = document.createElement("div");
    top.className = "career-option-top";

    const title = document.createElement("h3");
    title.textContent = career.name;

    const badge = document.createElement("span");
    badge.className = "career-badge";
    badge.textContent = `${data.semesters.length} semestres`;

    top.append(title, badge);

    const meta = document.createElement("div");
    meta.className = "career-meta";
    meta.textContent = `${allCourses.length} ramos · ${totalCredits} créditos totales`;

    const track = document.createElement("div");
    track.className = "career-progress-track";
    const fill = document.createElement("div");
    fill.className = "career-progress-fill";
    fill.style.width = `${percent}%`;
    track.appendChild(fill);

    const progressLabel = document.createElement("div");
    progressLabel.className = "career-progress-label";
    progressLabel.textContent = doneCourses.length > 0
      ? `Avance guardado: ${percent}% (${doneCredits}/${totalCredits} cr)`
      : "Sin ramos aprobados aún";

    btn.append(top, meta, track, progressLabel);
    frag.appendChild(btn);
  });

  els.careerCards.innerHTML = "";
  els.careerCards.appendChild(frag);
}

function updateLauncherModeButtons() {
  els.launcherModeDesktop.classList.toggle("selected", !state.mobileMode);
  els.launcherModeMobile.classList.toggle("selected", state.mobileMode);
}

/* ==================== SCROLL DOCK (TOP -> BOTTOM) ==================== */
function setupScrollDockObserver() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry || !state.careerId) return;
      const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      setBottomDockVisible(scrolledPast);
    },
    { threshold: 0 }
  );
  observer.observe(els.controlsSentinel);
}

function setBottomDockVisible(visible) {
  if (state.dockVisible === visible) return;
  state.dockVisible = visible;
  document.body.classList.toggle("dock-visible", visible);
  els.bottomDockWrap.classList.toggle("hidden", !visible);

  if (!visible && state.bottomDrawerOpen) {
    closeBottomDrawer();
  }
}

function openBottomDrawer() {
  if (!state.dockVisible) return;
  if (els.courseBlock.parentElement !== els.bottomToolsSlot) {
    els.bottomToolsSlot.append(els.courseBlock, els.viewBlock);
  }
  state.bottomDrawerOpen = true;
  els.bottomDrawer.classList.remove("hidden");
  els.dockToggleForm.textContent = "Ocultar panel";
}

function closeBottomDrawer() {
  state.bottomDrawerOpen = false;
  els.bottomDrawer.classList.add("hidden");
  els.dockToggleForm.textContent = "+ Nuevo ramo";
  if (els.courseBlock.parentElement !== els.topToolsSlot) {
    els.topToolsSlot.append(els.courseBlock, els.viewBlock);
  }
}

/* ==================== GLOBAL EVENTS ==================== */
function attachGlobalEvents() {
  els.careerCards.addEventListener("click", async (e) => {
    const btn = e.target.closest(".career-option");
    if (!btn) return;
    await loadCareer(btn.dataset.careerId, false);
    closeCareerLauncher();
    maybeShowMobileTutorial();
  });

  els.closeLauncher.addEventListener("click", closeCareerLauncher);
  els.launcher.addEventListener("click", (e) => {
    if (e.target === els.launcher && state.careerId) closeCareerLauncher();
  });

  els.openCareerMenu.addEventListener("click", () => openCareerLauncher(true));

  els.dismissPortraitHint.addEventListener("click", () => {
    state.portraitHintDismissed = true;
    els.portraitHint.classList.add("hidden");
  });

  els.launcherModeDesktop.addEventListener("click", () => {
    applyMobileMode(false, true);
    updateLauncherModeButtons();
  });

  els.launcherModeMobile.addEventListener("click", () => {
    applyMobileMode(true, true);
    updateLauncherModeButtons();
  });

  els.toggleMobileMode.addEventListener("click", () => {
    applyMobileMode(!state.mobileMode, true);
    if (state.mobileMode) maybeShowMobileTutorial();
  });

  els.openHelpBtn.addEventListener("click", () => openHelpModal(false));
  els.mobileHelpBtn.addEventListener("click", () => openHelpModal(false));
  els.closeHelpModal.addEventListener("click", closeHelpModal);
  els.helpModalOk.addEventListener("click", closeHelpModal);
  els.helpModal.addEventListener("click", (e) => {
    if (e.target === els.helpModal) closeHelpModal();
  });

  els.toggleLineMode.addEventListener("click", () => {
    applyLineModeSetting(!state.lineModeEnabled, true);
    showToast(
      state.lineModeEnabled
        ? "Modo línea activado: mantén presionado cualquier ramo para ver sus requisitos."
        : "Modo línea desactivado."
    );
  });

  els.toggleToolsBtn.addEventListener("click", () => {
    state.toolsExpanded = !state.toolsExpanded;
    updateToolsDrawerVisibility();
  });

  els.careerSelect.addEventListener("change", async (e) => {
    await loadCareer(e.target.value, false);
  });

  els.themeSelect.addEventListener("change", (e) => {
    const preset = THEMES[e.target.value];
    if (!preset) return;
    state.colors = { ...preset };
    applyColors();
    persist();
  });

  els.courseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addCourseFromForm(new FormData(els.courseForm));
  });

  els.cancelEdit.addEventListener("click", () => cancelEditingCourse());

  const handleAddSem = () => {
    addSemester();
    render();
    persist();
  };
  els.addSemester.addEventListener("click", handleAddSem);
  els.dockAddSem.addEventListener("click", handleAddSem);

  els.removeSemester.addEventListener("click", toggleDeleteMode);
  els.dockRemoveSem.addEventListener("click", toggleDeleteMode);

  els.resetCareer.addEventListener("click", async () => {
    if (!state.careerId) return;
    const careerName = CAREERS[state.careerId]?.name || "esta carrera";
    const ok = window.confirm(`¿Reiniciar ${careerName}? Se perderán los ramos aprobados y cambios guardados.`);
    if (!ok) return;
    await loadCareer(state.careerId, true);
    showToast("Carrera reiniciada a su malla original.");
  });

  els.toastOk.addEventListener("click", () => {
    if (typeof toastAction === "function") {
      const fn = toastAction;
      toastAction = null;
      fn();
    }
    hideToast();
  });

  document.addEventListener("click", () => closeAllCourseMenus());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllCourseMenus();
      closeMoveSheet();
      closeRadialWheel();
      closeHelpModal();
      closeBottomDrawer();
      deactivateLineMode();
      if (state.careerId) closeCareerLauncher();
    }
  });

  const handleZoomReset = () => { state.zoom = 1; applyZoom(); persist(); };
  const handleZoomIn = () => { state.zoom = Math.min(1.3, +(state.zoom + 0.1).toFixed(2)); applyZoom(); persist(); };
  const handleZoomOut = () => { state.zoom = Math.max(0.6, +(state.zoom - 0.1).toFixed(2)); applyZoom(); persist(); };

  els.zoomReset.addEventListener("click", handleZoomReset);
  els.zoomIn.addEventListener("click", handleZoomIn);
  els.zoomOut.addEventListener("click", handleZoomOut);
  els.dockZoomReset.addEventListener("click", handleZoomReset);
  els.dockZoomIn.addEventListener("click", handleZoomIn);
  els.dockZoomOut.addEventListener("click", handleZoomOut);

  els.dockToggleForm.addEventListener("click", () => {
    if (state.bottomDrawerOpen) closeBottomDrawer();
    else openBottomDrawer();
  });
  els.closeBottomDrawer.addEventListener("click", closeBottomDrawer);
  els.dockScrollTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.statPeriodProgress.addEventListener("click", cyclePeriodProgress);

  els.mobileSemPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".sem-pill");
    if (!pill) return;
    scrollToSemester(pill.dataset.semesterId);
  });

  els.mobileColsMinus.addEventListener("click", () => applyMobileCols(state.mobileCols - 1, true));
  els.mobileColsPlus.addEventListener("click", () => applyMobileCols(state.mobileCols + 1, true));
  els.deskColsMinus.addEventListener("click", () => applyDesktopCols(state.desktopCols - 1, true));
  els.deskColsPlus.addEventListener("click", () => applyDesktopCols(state.desktopCols + 1, true));

  // Radial Wheel interactions (click node, cancel center/backdrop, or drag inside wheel)
  els.radialWheelOverlay.addEventListener("click", (e) => {
    if (e.target === els.radialWheelOverlay && performance.now() - (wheelState?.openedAt || 0) > 260) {
      closeRadialWheel();
    }
  });
  els.wheelCenter.addEventListener("click", () => {
    if (performance.now() - (wheelState?.openedAt || 0) > 260) closeRadialWheel();
  });
  els.wheelNodes.addEventListener("click", (e) => {
    const node = e.target.closest(".wheel-node");
    if (!node || !wheelState) return;
    commitRadialWheelMove(node.dataset.semesterId);
  });
  els.radialWheel.addEventListener("pointerdown", (e) => {
    if (!wheelState || wheelState.trackingPointer) return;
    if (e.target.closest(".wheel-center")) return;
    startWheelPointerTracking(e, false);
  });

  // Track active visible semester while scrolling vertically in mobile mode & redraw active lines
  window.addEventListener("scroll", () => {
    if (activeLineCourseId) drawDependencyLines(activeLineCourseId, false);
    if (!state.mobileMode || scrollSyncRaf) return;
    scrollSyncRaf = requestAnimationFrame(() => {
      scrollSyncRaf = null;
      syncActiveMobilePill();
    });
  }, { passive: true });

  window.addEventListener("resize", () => {
    checkPortraitHint();
    updateSemesterStampAngles();
    if (activeLineCourseId) drawDependencyLines(activeLineCourseId, false);
  }, { passive: true });

  window.addEventListener("blur", () => {
    cancelLineHoldTimer();
    deactivateLineMode();
  });

  // Move course bottom sheet
  els.closeMoveSheet.addEventListener("click", closeMoveSheet);
  els.moveSheet.addEventListener("click", (e) => {
    if (e.target === els.moveSheet) closeMoveSheet();
  });
  els.moveSheetList.addEventListener("click", (e) => {
    const btn = e.target.closest(".sheet-sem-btn");
    if (!btn || !movingCourseId) return;
    const toSem = btn.dataset.semesterId;
    const fromSem = indexes.semesterIdByCourseId.get(movingCourseId);
    if (fromSem && toSem && fromSem !== toSem) {
      moveCourse(movingCourseId, fromSem, toSem);
      if (state.mobileMode) {
        requestAnimationFrame(() => scrollToSemester(toSem));
      }
      const targetTitle = indexes.semestersById.get(toSem)?.title || "el semestre seleccionado";
      showToast(`Ramo movido a ${targetTitle}.`);
    }
    closeMoveSheet();
  });
}

/* ==================== BOARD EVENT DELEGATION ==================== */
function attachBoardDelegation() {
  // Click delegation for cards, menus, prereq pills, quick move, and delete mode
  els.board.addEventListener("click", (e) => {
    const semEl = e.target.closest(".semester");
    if (!semEl) return;
    const semId = semEl.dataset.semesterId;

    if (state.deleteMode) {
      e.stopPropagation();
      handleSemesterClickForDelete(semId);
      return;
    }

    const menuItem = e.target.closest(".course-menu .menu-item");
    if (menuItem) {
      e.stopPropagation();
      const card = menuItem.closest(".course-card");
      if (!card) return;
      const courseId = card.dataset.courseId;
      const action = menuItem.dataset.action;
      closeAllCourseMenus();
      if (action === "move") {
        if (state.mobileMode) openRadialWheel(courseId);
        else openMoveSheet(courseId);
      }
      else if (action === "split-ofg") splitOfgToDeportivos(courseId);
      else if (action === "merge-ofg") handleMergeDeportivoAction(courseId);
      else if (action === "edit") startEditingCourse(courseId, semId);
      else if (action === "delete") deleteCourse(courseId);
      return;
    }

    const menuToggle = e.target.closest(".course-actions .icon-btn");
    if (menuToggle) {
      e.stopPropagation();
      const menu = menuToggle.nextElementSibling;
      const card = menuToggle.closest(".course-card");
      const wasHidden = menu.classList.contains("hidden");
      closeAllCourseMenus();
      if (wasHidden) {
        menu.classList.remove("hidden", "align-left");
        if (card) card.classList.add("menu-open");
        const rect = menu.getBoundingClientRect();
        if (rect.left < 8) {
          menu.classList.add("align-left");
        }
      }
      return;
    }

    const quickMoveBtn = e.target.closest(".move-quick-btn");
    if (quickMoveBtn) {
      e.stopPropagation();
      const card = quickMoveBtn.closest(".course-card");
      if (card) openRadialWheel(card.dataset.courseId);
      return;
    }

    const prereqPill = e.target.closest(".pill.has-prereqs");
    if (prereqPill) {
      e.stopPropagation();
      const card = prereqPill.closest(".course-card");
      const course = card ? state.courses[card.dataset.courseId] : null;
      if (course) showToast(prereqText(course));
      return;
    }

    if (e.target.closest(".drag-handle")) {
      e.stopPropagation();
      return;
    }

    const card = e.target.closest(".course-card");
    if (card) {
      if (suppressNextCardClick) {
        suppressNextCardClick = false;
        return;
      }
      if (dragContext?.dragging || touchDrag?.moved) return;
      toggleCompleted(card.dataset.courseId);
    }
  });

  // Suppress native long-press context menu on cards so touch Line Mode feels native
  els.board.addEventListener("contextmenu", (e) => {
    if (state.lineModeEnabled && e.target.closest(".course-card")) {
      e.preventDefault();
    }
  });

  // Desktop HTML5 Drag & Drop
  els.board.addEventListener("dragstart", (e) => {
    cancelLineHoldTimer();
    if (activeLineCourseId || state.mobileMode || state.deleteMode) {
      e.preventDefault();
      return;
    }
    const card = e.target.closest(".course-card");
    if (!card) return;
    closeAllCourseMenus();
    dragContext = {
      courseId: card.dataset.courseId,
      fromSem: card.dataset.semesterId,
      dragging: true
    };
    card.classList.add("dragging-source");
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", card.dataset.courseId);
    }
  });

  els.board.addEventListener("dragend", () => {
    dragContext = null;
    els.board.querySelectorAll(".dragging-source").forEach((el) => el.classList.remove("dragging-source"));
    els.board.querySelectorAll(".drag-target").forEach((el) => el.classList.remove("drag-target"));
  });

  els.board.addEventListener("dragover", (e) => {
    if (!dragContext) return;
    const semEl = e.target.closest(".semester");
    if (!semEl) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    els.board.querySelectorAll(".semester.drag-target").forEach((el) => {
      if (el !== semEl) el.classList.remove("drag-target");
    });
    semEl.classList.add("drag-target");
  });

  els.board.addEventListener("dragleave", (e) => {
    const semEl = e.target.closest(".semester");
    if (semEl && !semEl.contains(e.relatedTarget)) {
      semEl.classList.remove("drag-target");
    }
  });

  els.board.addEventListener("drop", (e) => {
    if (!dragContext) return;
    const semEl = e.target.closest(".semester");
    if (!semEl) return;
    e.preventDefault();
    semEl.classList.remove("drag-target");
    const { courseId, fromSem } = dragContext;
    const toSem = semEl.dataset.semesterId;
    dragContext = null;
    if (fromSem !== toSem) {
      moveCourse(courseId, fromSem, toSem);
    }
  });

  // Pointerdown: routes to Touch Drag (on ⋮⋮) OR Press-and-Hold Line Mode (on card)
  // Note: ◎ wheel button opens ONLY on intentional click/tap so scrolling never accidentally moves a course!
  els.board.addEventListener("pointerdown", (e) => {
    if (state.deleteMode) return;
    if (e.button !== undefined && e.button !== 0) return;

    if (e.target.closest(".move-quick-btn")) {
      return;
    }

    if (e.target.closest(".drag-handle")) {
      handleTouchDragStart(e);
      return;
    }

    if (
      state.lineModeEnabled &&
      !e.target.closest(".course-actions") &&
      !e.target.closest(".move-quick-btn") &&
      !e.target.closest(".pill.has-prereqs")
    ) {
      const card = e.target.closest(".course-card");
      if (card) startLineHoldWatch(e, card.dataset.courseId, card);
    }
  });
}

/* ==================== LINE MODE (PRESS & HOLD SVG CONNECTIONS) ==================== */
function applyLineModeSetting(enabled, savePref = true) {
  state.lineModeEnabled = Boolean(enabled);
  els.toggleLineMode.setAttribute("aria-pressed", String(state.lineModeEnabled));
  els.toggleLineMode.textContent = state.lineModeEnabled ? "Modo línea: ON" : "Modo línea: OFF";
  if (!state.lineModeEnabled) {
    cancelLineHoldTimer();
    deactivateLineMode();
  }
  if (savePref) safeSetItem(STORAGE_KEYS.lineMode, state.lineModeEnabled ? "1" : "0");
}

function startLineHoldWatch(e, courseId, cardEl) {
  cancelLineHoldTimer();
  if (cardEl) cardEl.classList.add("is-pressing");

  lineHoldPending = {
    pointerId: e.pointerId,
    courseId,
    cardEl,
    startX: e.clientX,
    startY: e.clientY
  };

  window.addEventListener("pointermove", handleLineHoldMove, { passive: true });
  window.addEventListener("pointerup", handleLineHoldRelease);
  window.addEventListener("pointercancel", handleLineHoldRelease);

  lineHoldTimer = setTimeout(() => {
    if (!lineHoldPending) return;
    suppressNextCardClick = true;
    if (lineHoldPending.cardEl) lineHoldPending.cardEl.classList.remove("is-pressing");
    activateLineMode(lineHoldPending.courseId);
  }, 240);
}

function handleLineHoldMove(e) {
  if (!lineHoldPending || e.pointerId !== lineHoldPending.pointerId) return;
  if (activeLineCourseId) return; // already showing lines while held
  const dist = Math.hypot(e.clientX - lineHoldPending.startX, e.clientY - lineHoldPending.startY);
  if (dist > 9) {
    cancelLineHoldTimer();
  }
}

function handleLineHoldRelease(e) {
  if (lineHoldPending && e.pointerId !== lineHoldPending.pointerId) return;
  const wasActive = Boolean(activeLineCourseId);
  cancelLineHoldTimer();
  deactivateLineMode();
  if (wasActive) {
    // Clear click suppression right after the browser's click phase finishes
    setTimeout(() => { suppressNextCardClick = false; }, 60);
  }
}

function cancelLineHoldTimer() {
  if (lineHoldTimer) {
    clearTimeout(lineHoldTimer);
    lineHoldTimer = null;
  }
  if (lineHoldPending?.cardEl) {
    lineHoldPending.cardEl.classList.remove("is-pressing");
  }
  lineHoldPending = null;
  window.removeEventListener("pointermove", handleLineHoldMove);
  window.removeEventListener("pointerup", handleLineHoldRelease);
  window.removeEventListener("pointercancel", handleLineHoldRelease);
}

function activateLineMode(courseId) {
  const course = state.courses[courseId];
  if (!course) return;
  activeLineCourseId = courseId;

  if (typeof navigator.vibrate === "function") {
    try { navigator.vibrate(12); } catch { /* ignore */ }
  }

  // Always draw the real animated growing SVG lines on the board (both mobile & desktop!)
  document.body.classList.add("line-mode-active");
  if (!state.mobileMode && state.zoom > 1) {
    document.documentElement.style.setProperty("--zoom", 1);
  }
  drawDependencyLines(courseId, true);

  // In Mobile Mode, as the real lines grow across the board, bloom the circular roulette simultaneously
  if (state.mobileMode) {
    if (rouletteOpenTimer) clearTimeout(rouletteOpenTimer);
    rouletteOpenTimer = setTimeout(() => {
      rouletteOpenTimer = null;
      if (activeLineCourseId === courseId) {
        openLineRoulette(courseId);
      }
    }, 90);
  }
}

function deactivateLineMode() {
  if (rouletteOpenTimer) {
    clearTimeout(rouletteOpenTimer);
    rouletteOpenTimer = null;
  }
  if (!activeLineCourseId) return;
  activeLineCourseId = null;

  closeLineRoulette();

  document.body.classList.remove("line-mode-active");
  applyZoom();

  els.lineOverlay.classList.add("hidden");
  els.lineOverlay.innerHTML = "";
  els.lineHud.classList.add("hidden");
  els.board.querySelectorAll(".line-source, .line-target, .line-target-prereq, .line-target-coreq, .line-target-year")
    .forEach((el) => el.classList.remove("line-source", "line-target", "line-target-prereq", "line-target-coreq", "line-target-year"));
}

/* ==================== EXPANDING CIRCULAR ROULETTE (MOBILE LINE MODE) ==================== */
function openLineRoulette(courseId) {
  const course = state.courses[courseId];
  if (!course) return;

  if (rouletteCloseTimer) {
    clearTimeout(rouletteCloseTimer);
    rouletteCloseTimer = null;
  }

  const mySemPos = indexes.semesterPosByCourseId.get(courseId);
  els.rouletteCode.textContent = course.code;
  els.rouletteName.textContent = course.name;
  els.rouletteMeta.textContent = `${mySemPos !== undefined ? `S${mySemPos + 1} · ` : ""}${course.credits} cr`;

  // Collect satellites: direct prerequisites, correquisites, required year, or courses unlocked by this one
  const satellites = [];
  const seenIds = new Set([courseId]);

  (course.prereqs || []).forEach((raw) => {
    const { code, isCoreq } = parsePrereq(raw);
    const match = indexes.coursesByCode.get(code)?.[0];
    if (!match || seenIds.has(match.id)) return;
    seenIds.add(match.id);
    const sPos = indexes.semesterPosByCourseId.get(match.id);
    satellites.push({
      code: match.code,
      name: match.name,
      semLabel: sPos !== undefined ? `S${sPos + 1}` : "",
      kind: isCoreq ? "coreq" : "prereq",
      done: Boolean(match.completed),
      tag: isCoreq ? "Correquisito" : (match.completed ? "Aprobado ✓" : "Necesita")
    });
  });

  if (course.requiredYear) {
    const yr = getRequiredYearStatus(course.requiredYear);
    satellites.push({
      code: course.requiredYearLabel || (course.requiredYear === 1 ? "Año 1" : `Año 1–${course.requiredYear}`),
      name: yr.satisfied
        ? "Todos los ramos aprobados"
        : `Faltan ${yr.pendingCourses.length} de ${yr.total} ramos`,
      semLabel: course.requiredYear === 1 ? "S1–S2" : `S1–S${course.requiredYear * 2}`,
      kind: "year",
      done: yr.satisfied,
      tag: yr.satisfied ? "Completo ✓" : (course.requiredYearLabel ? "Grado previo" : "Año previo")
    });
  }

  // If course has no prerequisites, show what future courses it unlocks so the roulette is always helpful!
  let showingUnlocks = false;
  if (satellites.length === 0) {
    const myCodeUpper = course.code.trim().toUpperCase();
    Object.values(state.courses).forEach((other) => {
      if (seenIds.has(other.id) || !other.prereqs?.length) return;
      const depends = other.prereqs.some((raw) => parsePrereq(raw).code === myCodeUpper);
      if (depends && satellites.length < 7) {
        seenIds.add(other.id);
        const sPos = indexes.semesterPosByCourseId.get(other.id);
        satellites.push({
          code: other.code,
          name: other.name,
          semLabel: sPos !== undefined ? `S${sPos + 1}` : "",
          kind: "unlocks",
          done: Boolean(other.completed),
          tag: "Desbloquea"
        });
      }
    });
    showingUnlocks = satellites.length > 0;
  }

  // Build satellite cards & radial SVG rays
  const ns = "http://www.w3.org/2000/svg";
  els.rouletteSvg.innerHTML = "";
  els.rouletteSatellites.innerHTML = "";

  const orbitRing = document.createElementNS(ns, "circle");
  orbitRing.setAttribute("cx", "180");
  orbitRing.setAttribute("cy", "180");
  orbitRing.setAttribute("r", "134");
  orbitRing.setAttribute("class", "roulette-orbit-ring");
  els.rouletteSvg.appendChild(orbitRing);

  const count = satellites.length;
  const radiusPct = count >= 6 ? 39.5 : 37.5;
  const rayLength = 136;
  const frag = document.createDocumentFragment();
  const rayEls = [];

  satellites.forEach((sat, idx) => {
    const angleDeg = -90 + (idx * 360) / count;
    const rad = (angleDeg * Math.PI) / 180;
    const xPct = 50 + radiusPct * Math.cos(rad);
    const yPct = 50 + radiusPct * Math.sin(rad);

    // SVG ray from center (180,180) to satellite center
    const x2 = 180 + (radiusPct / 50) * 180 * Math.cos(rad);
    const y2 = 180 + (radiusPct / 50) * 180 * Math.sin(rad);
    const ray = document.createElementNS(ns, "line");
    ray.setAttribute("x1", "180");
    ray.setAttribute("y1", "180");
    ray.setAttribute("x2", x2.toFixed(1));
    ray.setAttribute("y2", y2.toFixed(1));
    ray.setAttribute("class", `roulette-ray ${sat.kind}`);
    ray.style.strokeDasharray = `${rayLength}`;
    ray.style.strokeDashoffset = `${rayLength}`;
    ray.style.transitionDelay = `${idx * 45}ms`;
    els.rouletteSvg.appendChild(ray);
    rayEls.push(ray);

    // Satellite card
    const el = document.createElement("div");
    el.className = `roulette-sat ${sat.kind}${sat.done ? " done" : ""}`;
    el.style.setProperty("--sat-x", `${xPct.toFixed(2)}%`);
    el.style.setProperty("--sat-y", `${yPct.toFixed(2)}%`);
    el.style.setProperty("--sat-delay", `${idx * 45}ms`);

    const top = document.createElement("div");
    top.className = "sat-top";

    const codeSpan = document.createElement("span");
    codeSpan.className = "sat-code";
    codeSpan.textContent = sat.code;
    top.appendChild(codeSpan);

    if (sat.semLabel) {
      const semSpan = document.createElement("span");
      semSpan.className = "sat-sem";
      semSpan.textContent = sat.semLabel;
      top.appendChild(semSpan);
    }

    const nameSpan = document.createElement("span");
    nameSpan.className = "sat-name";
    nameSpan.textContent = sat.name;

    const tagSpan = document.createElement("span");
    tagSpan.className = "sat-tag";
    tagSpan.textContent = sat.tag;

    el.append(top, nameSpan, tagSpan);
    frag.appendChild(el);
  });

  els.rouletteSatellites.appendChild(frag);

  if (count === 0) {
    els.rouletteCaption.textContent = "Sin prerrequisitos · Puedes tomarlo libremente";
  } else if (showingUnlocks) {
    els.rouletteCaption.textContent = `Sin prerrequisitos · Este ramo abre ${count} ramo${count > 1 ? "s" : ""}`;
  } else {
    els.rouletteCaption.textContent = `Requisitos de ${course.code} · Suelta para volver`;
  }

  els.lineRouletteOverlay.classList.remove("hidden", "is-closing", "is-open");

  // Trigger slow circular bloom on next frame
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (!activeLineCourseId) return;
      els.lineRouletteOverlay.classList.add("is-open");
      rayEls.forEach((ray) => {
        ray.style.strokeDashoffset = "0";
      });
    });
  });
}

function closeLineRoulette() {
  if (els.lineRouletteOverlay.classList.contains("hidden")) return;
  els.lineRouletteOverlay.classList.remove("is-open");
  els.lineRouletteOverlay.classList.add("is-closing");
  rouletteCloseTimer = setTimeout(() => {
    rouletteCloseTimer = null;
    els.lineRouletteOverlay.classList.add("hidden");
    els.lineRouletteOverlay.classList.remove("is-closing");
    els.rouletteSvg.innerHTML = "";
    els.rouletteSatellites.innerHTML = "";
  }, 240);
}

function drawDependencyLines(courseId, animate = false) {
  const course = state.courses[courseId];
  if (!course) return;

  const sourceEl = els.board.querySelector(`.course-card[data-course-id="${CSS.escape(courseId)}"]`);
  if (!sourceEl) return;

  // Clear previous highlights
  els.board.querySelectorAll(".line-source, .line-target, .line-target-prereq, .line-target-coreq, .line-target-year")
    .forEach((el) => el.classList.remove("line-source", "line-target", "line-target-prereq", "line-target-coreq", "line-target-year"));
  sourceEl.classList.add("line-source");

  const connections = [];
  const addedTargetIds = new Set();

  // Direct prerequisites & correquisites
  (course.prereqs || []).forEach((raw) => {
    const { code, isCoreq } = parsePrereq(raw);
    const matches = indexes.coursesByCode.get(code) || [];
    matches.forEach((reqCourse) => {
      if (reqCourse.id === courseId || addedTargetIds.has(reqCourse.id)) return;
      addedTargetIds.add(reqCourse.id);
      connections.push({
        targetId: reqCourse.id,
        kind: isCoreq ? "coreq" : "prereq"
      });
    });
  });

  // Year completion requirement (e.g. Práctica 2 -> Año 1; Práctica 3 -> Hasta Año 2)
  let yearSummary = "";
  if (course.requiredYear) {
    const yr = getRequiredYearStatus(course.requiredYear);
    yearSummary = course.requiredYearLabel
      ? (yr.satisfied
        ? `${course.requiredYearLabel} completa ✓`
        : `Faltan ${yr.pendingCourses.length}/${yr.total} ramos para ${course.requiredYearLabel}`)
      : (yr.satisfied
        ? `Año ${course.requiredYear} completo ✓`
        : `Faltan ${yr.pendingCourses.length}/${yr.total} ramos hasta Año ${course.requiredYear}`);
    // Highlight all pending courses from required years and connect lines to visible ones
    yr.pendingCourses.forEach((pendingCourse) => {
      if (pendingCourse.id === courseId || addedTargetIds.has(pendingCourse.id)) return;
      addedTargetIds.add(pendingCourse.id);
      connections.push({
        targetId: pendingCourse.id,
        kind: "year"
      });
    });
  }

  // Build SVG with themed markers
  const ns = "http://www.w3.org/2000/svg";
  els.lineOverlay.innerHTML = "";
  const defs = document.createElementNS(ns, "defs");

  const markerKinds = [
    { id: "arrow-prereq", color: "var(--line-prereq)" },
    { id: "arrow-coreq", color: "var(--line-coreq)" },
    { id: "arrow-year", color: "var(--line-year)" }
  ];

  markerKinds.forEach(({ id, color }) => {
    const marker = document.createElementNS(ns, "marker");
    marker.setAttribute("id", id);
    marker.setAttribute("viewBox", "0 0 10 10");
    marker.setAttribute("refX", "8");
    marker.setAttribute("refY", "5");
    marker.setAttribute("markerWidth", "6");
    marker.setAttribute("markerHeight", "6");
    marker.setAttribute("orient", "auto-start-reverse");

    const poly = document.createElementNS(ns, "polygon");
    poly.setAttribute("points", "0 1.5, 9 5, 0 8.5");
    poly.setAttribute("fill", color);
    marker.appendChild(poly);
    defs.appendChild(marker);
  });
  els.lineOverlay.appendChild(defs);

  const srcRect = sourceEl.getBoundingClientRect();

  connections.forEach(({ targetId, kind }) => {
    const targetEl = els.board.querySelector(`.course-card[data-course-id="${CSS.escape(targetId)}"]`);
    if (!targetEl) return;

    targetEl.classList.add("line-target", `line-target-${kind}`);

    const dstRect = targetEl.getBoundingClientRect();
    const { x1, y1, x2, y2 } = computeAnchorPoints(srcRect, dstRect);

    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const curveOffset = Math.min(90, Math.max(8, dist * 0.25));
    const sideCurve = dist < 40 ? 0 : (dx >= 0 ? 24 : -24);
    const cx1 = Math.abs(dx) > Math.abs(dy) ? x1 + Math.sign(dx) * curveOffset : x1 + sideCurve;
    const cy1 = Math.abs(dx) > Math.abs(dy) ? y1 : y1 + Math.sign(dy) * curveOffset;
    const cx2 = Math.abs(dx) > Math.abs(dy) ? x2 - Math.sign(dx) * curveOffset : x2 - sideCurve;
    const cy2 = Math.abs(dx) > Math.abs(dy) ? y2 : y2 - Math.sign(dy) * curveOffset;

    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`);
    path.setAttribute("class", `line-path ${kind}-line`);
    path.setAttribute("marker-end", `url(#arrow-${kind})`);
    els.lineOverlay.appendChild(path);

    if (animate && typeof path.getTotalLength === "function") {
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          path.style.strokeDashoffset = "0";
        });
      });
      if (kind !== "prereq") {
        setTimeout(() => {
          if (path.isConnected) {
            path.style.strokeDasharray = "";
            path.style.strokeDashoffset = "";
          }
        }, 670);
      }
    }

    // Start dot at source edge
    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("cx", String(x1));
    dot.setAttribute("cy", String(y1));
    dot.setAttribute("r", "4");
    dot.setAttribute("fill", kind === "coreq" ? "var(--line-coreq)" : kind === "year" ? "var(--line-year)" : "var(--line-prereq)");
    els.lineOverlay.appendChild(dot);
  });

  els.lineOverlay.classList.remove("hidden");

  // Update clean floating HUD (in mobile mode, the roulette already shows the caption cleanly)
  if (!state.mobileMode) {
    const reqSummary = prereqText(course);
    els.lineHud.textContent = connections.length === 0 && !yearSummary
      ? `${course.code} · ${course.name} — Sin prerrequisitos`
      : `${course.code} · ${reqSummary}${yearSummary && !reqSummary.includes("Año") ? ` · ${yearSummary}` : ""}`;
    els.lineHud.classList.remove("hidden");
  } else {
    els.lineHud.classList.add("hidden");
  }
}

function computeAnchorPoints(src, dst) {
  const srcCx = src.left + src.width / 2;
  const srcCy = src.top + src.height / 2;
  const dstCx = dst.left + dst.width / 2;
  const dstCy = dst.top + dst.height / 2;
  const dx = dstCx - srcCx;
  const dy = dstCy - srcCy;

  if (Math.abs(dx) > Math.abs(dy) * 0.85) {
    // Horizontal connection
    return dx < 0
      ? { x1: src.left, y1: srcCy, x2: dst.right, y2: dstCy }
      : { x1: src.right, y1: srcCy, x2: dst.left, y2: dstCy };
  }
  // Vertical connection
  return dy < 0
    ? { x1: srcCx, y1: src.top, x2: dstCx, y2: dst.bottom }
    : { x1: srcCx, y1: src.bottom, x2: dstCx, y2: dst.top };
}

/* ==================== TOUCH POINTER DRAG & DROP (6 DOTS ⋮⋮) ==================== */
function handleTouchDragStart(e) {
  if (state.deleteMode) return;
  const handle = e.target.closest(".drag-handle");
  if (!handle) return;
  const card = handle.closest(".course-card");
  if (!card) return;

  e.preventDefault();
  e.stopPropagation();
  cancelLineHoldTimer();
  deactivateLineMode();
  closeAllCourseMenus();

  if (typeof navigator.vibrate === "function") {
    try { navigator.vibrate(12); } catch { /* ignore */ }
  }

  document.body.classList.add("touch-dragging-active");

  const rect = card.getBoundingClientRect();
  const ghost = card.cloneNode(true);
  ghost.classList.add("touch-drag-ghost");
  ghost.style.width = `${rect.width}px`;
  ghost.style.left = `${rect.left}px`;
  ghost.style.top = `${rect.top}px`;
  document.body.appendChild(ghost);

  card.classList.add("dragging-source");

  touchDrag = {
    pointerId: e.pointerId,
    courseId: card.dataset.courseId,
    fromSem: card.dataset.semesterId,
    card,
    ghost,
    offsetX: e.clientX - rect.left,
    offsetY: e.clientY - rect.top,
    lastY: e.clientY,
    targetSemId: card.dataset.semesterId,
    moved: false,
    autoScrollRaf: null
  };

  window.addEventListener("pointermove", handleTouchDragMove, { passive: false });
  window.addEventListener("pointerup", handleTouchDragEnd);
  window.addEventListener("pointercancel", handleTouchDragCancel);
  startTouchAutoScroll();
}

function startTouchAutoScroll() {
  if (!touchDrag) return;
  const step = () => {
    if (!touchDrag) return;
    const edgeThreshold = 78;
    if (touchDrag.lastY > window.innerHeight - edgeThreshold) {
      window.scrollBy(0, 10);
    } else if (touchDrag.lastY < edgeThreshold + 40) {
      window.scrollBy(0, -10);
    }
    touchDrag.autoScrollRaf = requestAnimationFrame(step);
  };
  touchDrag.autoScrollRaf = requestAnimationFrame(step);
}

function handleTouchDragMove(e) {
  if (!touchDrag || e.pointerId !== touchDrag.pointerId) return;
  e.preventDefault();
  touchDrag.moved = true;

  const x = e.clientX;
  const y = e.clientY;
  touchDrag.lastY = y;
  touchDrag.ghost.style.left = `${x - touchDrag.offsetX}px`;
  touchDrag.ghost.style.top = `${y - touchDrag.offsetY}px`;

  // Drop target can be a semester column OR any quick-nav pill in the sticky bar
  const elUnder = document.elementFromPoint(x, y);
  const pillTarget = elUnder?.closest(".sem-pill");
  const semTarget = elUnder?.closest(".semester");
  const nextTargetId = pillTarget?.dataset.semesterId || semTarget?.dataset.semesterId || null;

  document.querySelectorAll(".drag-target").forEach((el) => el.classList.remove("drag-target"));
  if (pillTarget) pillTarget.classList.add("drag-target");
  else if (semTarget) semTarget.classList.add("drag-target");

  touchDrag.targetSemId = nextTargetId;
}

function handleTouchDragEnd(e) {
  if (!touchDrag || e.pointerId !== touchDrag.pointerId) return;
  const { courseId, fromSem, targetSemId } = touchDrag;
  cleanupTouchDrag();

  if (targetSemId && targetSemId !== fromSem) {
    moveCourse(courseId, fromSem, targetSemId);
    if (state.mobileMode) {
      requestAnimationFrame(() => scrollToSemester(targetSemId));
    }
    const targetTitle = indexes.semestersById.get(targetSemId)?.title || "otro semestre";
    showToast(`Ramo movido a ${targetTitle}.`);
  }
}

function handleTouchDragCancel(e) {
  if (!touchDrag || e.pointerId !== touchDrag.pointerId) return;
  cleanupTouchDrag();
}

function cleanupTouchDrag() {
  if (!touchDrag) return;
  if (touchDrag.autoScrollRaf) cancelAnimationFrame(touchDrag.autoScrollRaf);
  touchDrag.ghost.remove();
  touchDrag.card.classList.remove("dragging-source");
  document.body.classList.remove("touch-dragging-active");
  document.querySelectorAll(".drag-target").forEach((el) => el.classList.remove("drag-target"));
  window.removeEventListener("pointermove", handleTouchDragMove);
  window.removeEventListener("pointerup", handleTouchDragEnd);
  window.removeEventListener("pointercancel", handleTouchDragCancel);
  touchDrag = null;
}

/* ==================== MOBILE MODE HELPERS ==================== */
function applyMobileMode(enabled, savePref = true) {
  state.mobileMode = Boolean(enabled);
  document.body.classList.toggle("mobile-mode", state.mobileMode);
  els.toggleMobileMode.setAttribute("aria-pressed", String(state.mobileMode));
  els.toggleMobileMode.textContent = state.mobileMode ? "Modo PC" : "Modo móvil";
  els.mobileSemNav.classList.toggle("hidden", !state.mobileMode || !state.careerId);

  if (state.mobileMode) {
    state.toolsExpanded = false;
  }
  updateToolsDrawerVisibility();
  applyZoom();
  checkPortraitHint();

  if (savePref) {
    safeSetItem(STORAGE_KEYS.mobileMode, state.mobileMode ? "1" : "0");
  }
  if (state.careerId) {
    renderMobileSemPills();
    updateDraggableAttributes();
  }
}

function checkPortraitHint() {
  const isPhoneLandscape =
    state.mobileMode &&
    !state.portraitHintDismissed &&
    window.innerWidth > window.innerHeight &&
    window.innerHeight < 560;
  els.portraitHint.classList.toggle("hidden", !isPhoneLandscape);
}

function updateToolsDrawerVisibility() {
  const shouldCollapse = state.mobileMode && !state.toolsExpanded;
  els.topToolsSlot.classList.toggle("collapsed", shouldCollapse);
  els.toggleToolsBtn.setAttribute("aria-expanded", String(!shouldCollapse));
  els.toggleToolsBtn.textContent = shouldCollapse ? "Herramientas ▾" : "Herramientas ▴";
}

function updateDraggableAttributes() {
  const draggableVal = state.mobileMode ? "false" : "true";
  els.board.querySelectorAll(".course-card").forEach((card) => {
    card.setAttribute("draggable", draggableVal);
  });
}

function renderMobileSemPills() {
  if (!state.mobileMode) {
    els.mobileSemNav.classList.add("hidden");
    return;
  }
  els.mobileSemNav.classList.remove("hidden");

  if (!state.activeMobileSemId || !indexes.semestersById.has(state.activeMobileSemId)) {
    state.activeMobileSemId = state.semesterOrder[0] || null;
  }

  const frag = document.createDocumentFragment();
  state.semesterOrder.forEach((semId, idx) => {
    const sem = indexes.semestersById.get(semId);
    if (!sem) return;
    const credits = sumCredits(sem.courseIds);
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `sem-pill${semId === state.activeMobileSemId ? " active" : ""}`;
    pill.dataset.semesterId = semId;
    pill.textContent = `S${idx + 1}`;

    const cr = document.createElement("span");
    cr.className = "pill-cr";
    cr.textContent = `${credits}cr`;
    pill.appendChild(cr);
    frag.appendChild(pill);
  });

  els.mobileSemPills.innerHTML = "";
  els.mobileSemPills.appendChild(frag);
}

function scrollToSemester(semId) {
  const target = els.board.querySelector(`.semester[data-semester-id="${CSS.escape(semId)}"]`);
  if (!target) return;
  state.activeMobileSemId = semId;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  updateActiveMobilePillClass();
}

function syncActiveMobilePill() {
  const focusY = 120;
  let closestId = null;
  let minDist = Infinity;

  els.board.querySelectorAll(".semester").forEach((semEl) => {
    const rect = semEl.getBoundingClientRect();
    const dist = Math.abs(rect.top - focusY);
    if (dist < minDist) {
      minDist = dist;
      closestId = semEl.dataset.semesterId;
    }
  });

  if (closestId && closestId !== state.activeMobileSemId) {
    state.activeMobileSemId = closestId;
    updateActiveMobilePillClass();
  }
}

function updateActiveMobilePillClass() {
  els.mobileSemPills.querySelectorAll(".sem-pill").forEach((pill) => {
    const isActive = pill.dataset.semesterId === state.activeMobileSemId;
    pill.classList.toggle("active", isActive);
    if (isActive) {
      pill.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    }
  });
}

function applyMobileCols(cols, savePref = true) {
  const clamped = Math.max(1, Math.min(4, Number(cols) || 3));
  state.mobileCols = clamped;
  document.documentElement.style.setProperty("--mobile-cols", String(clamped));
  document.body.classList.remove("mobile-cols-1", "mobile-cols-2", "mobile-cols-3", "mobile-cols-4");
  document.body.classList.add(`mobile-cols-${clamped}`);
  els.mobileColsLabel.textContent = `${clamped} col`;
  els.mobileColsMinus.disabled = clamped <= 1;
  els.mobileColsPlus.disabled = clamped >= 4;
  if (savePref) safeSetItem(STORAGE_KEYS.mobileCols, String(clamped));
  requestAnimationFrame(updateSemesterStampAngles);
}

function applyDesktopCols(cols, savePref = true) {
  const clamped = Math.max(2, Math.min(6, Number(cols) || 5));
  state.desktopCols = clamped;
  document.documentElement.style.setProperty("--desktop-cols", String(clamped));
  els.deskColsLabel.textContent = `${clamped} col`;
  els.deskColsMinus.disabled = clamped <= 2;
  els.deskColsPlus.disabled = clamped >= 6;
  if (savePref) safeSetItem(STORAGE_KEYS.desktopCols, String(clamped));
  requestAnimationFrame(updateSemesterStampAngles);
}

/* ==================== SIMPLE GUIDE / MOBILE TUTORIAL MODAL ==================== */
function maybeShowMobileTutorial() {
  if (!state.mobileMode || !state.careerId) return;
  if (safeGetItem(STORAGE_KEYS.mobileTutorialSeen) === "1") return;
  openHelpModal(true);
}

function openHelpModal(isFirstTutorial = false) {
  cancelLineHoldTimer();
  deactivateLineMode();
  closeAllCourseMenus();
  els.helpModalTitle.textContent = isFirstTutorial ? "Cómo usar en celular" : "Cómo usar la malla";
  els.helpModal.classList.remove("hidden");
}

function closeHelpModal() {
  if (els.helpModal.classList.contains("hidden")) return;
  els.helpModal.classList.add("hidden");
  if (state.mobileMode) {
    safeSetItem(STORAGE_KEYS.mobileTutorialSeen, "1");
  }
}

/* ==================== RADIAL MOVE WHEEL ==================== */
function openRadialWheel(courseId, pointerEvent = null) {
  const course = state.courses[courseId];
  if (!course) return;

  cancelLineHoldTimer();
  deactivateLineMode();
  closeAllCourseMenus();

  const fromSemId = indexes.semesterIdByCourseId.get(courseId);
  const semesters = state.semesterOrder
    .map((id) => indexes.semestersById.get(id))
    .filter(Boolean);
  if (semesters.length === 0) return;

  wheelState = {
    courseId,
    fromSemId,
    semesters,
    activeIndex: -1,
    trackingPointer: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    slid: false,
    openedByDrag: Boolean(pointerEvent),
    openedAt: performance.now()
  };

  els.wheelCourseCode.textContent = course.code;
  els.wheelCourseName.textContent = course.name;
  els.wheelTargetInfo.textContent = `${course.credits} cr`;
  els.wheelTargetInfo.classList.remove("over");
  els.wheelCenter.classList.remove("cancel-active");

  // Build circular semester nodes
  const n = semesters.length;
  const ringRadiusPct = n > 10 ? 40 : 38.5;
  const frag = document.createDocumentFragment();

  semesters.forEach((sem, idx) => {
    const angleDeg = -90 + (idx * 360) / n;
    const rad = (angleDeg * Math.PI) / 180;
    const xPct = 50 + ringRadiusPct * Math.cos(rad);
    const yPct = 50 + ringRadiusPct * Math.sin(rad);

    const credits = sumCredits(sem.courseIds);
    const isCurrent = sem.id === fromSemId;
    const hasCoreqPartner = !isCurrent && findCoreqPartnerInSemester(courseId, sem) >= 0;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = [
      "wheel-node",
      isCurrent ? "current" : "",
      hasCoreqPartner ? "coreq-partner" : ""
    ].filter(Boolean).join(" ");
    btn.style.left = `${xPct.toFixed(2)}%`;
    btn.style.top = `${yPct.toFixed(2)}%`;
    btn.dataset.semesterId = sem.id;
    btn.dataset.index = String(idx);

    const lbl = document.createElement("span");
    lbl.className = "wn-label";
    lbl.textContent = `S${idx + 1}`;

    const cr = document.createElement("span");
    cr.className = "wn-cr";
    cr.textContent = `${credits}cr`;

    btn.append(lbl, cr);
    frag.appendChild(btn);
  });

  els.wheelNodes.innerHTML = "";
  els.wheelNodes.appendChild(frag);
  renderWheelSvg(-1);

  els.radialWheelOverlay.classList.remove("hidden");

  if (pointerEvent) {
    startWheelPointerTracking(pointerEvent, true);
  }
}

function startWheelPointerTracking(e, openedFromCard) {
  if (!wheelState) return;
  wheelState.trackingPointer = true;
  wheelState.pointerId = e.pointerId;
  wheelState.startX = e.clientX;
  wheelState.startY = e.clientY;
  wheelState.slid = false;
  wheelState.openedByDrag = openedFromCard;

  window.addEventListener("pointermove", handleWheelPointerMove, { passive: false });
  window.addEventListener("pointerup", handleWheelPointerUp);
  window.addEventListener("pointercancel", handleWheelPointerCancel);
}

function handleWheelPointerMove(e) {
  if (!wheelState || !wheelState.trackingPointer || e.pointerId !== wheelState.pointerId) return;
  e.preventDefault();

  if (!wheelState.slid) {
    const moved = Math.hypot(e.clientX - wheelState.startX, e.clientY - wheelState.startY);
    if (moved < 16) return;
    wheelState.slid = true;
  }

  const rect = els.radialWheel.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  const dist = Math.hypot(dx, dy);

  if (dist < 42) {
    setWheelActiveIndex(-1, true);
    return;
  }

  // Angle clockwise from top (-90 deg = 0)
  const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const fromTopDeg = (rawDeg + 90 + 360) % 360;
  const n = wheelState.semesters.length;
  const step = 360 / n;
  const idx = Math.floor(((fromTopDeg + step / 2) % 360) / step);
  setWheelActiveIndex(idx, false);
}

function handleWheelPointerUp(e) {
  if (!wheelState || !wheelState.trackingPointer || e.pointerId !== wheelState.pointerId) return;
  stopWheelPointerTracking();

  if (!wheelState.slid) {
    // User tapped ◎ quickly: keep wheel open so they can tap any semester node!
    return;
  }

  if (wheelState.activeIndex >= 0) {
    const targetSem = wheelState.semesters[wheelState.activeIndex];
    if (targetSem && targetSem.id !== wheelState.fromSemId) {
      commitRadialWheelMove(targetSem.id);
      return;
    }
  }
  closeRadialWheel();
}

function handleWheelPointerCancel(e) {
  if (!wheelState || !wheelState.trackingPointer || e.pointerId !== wheelState.pointerId) return;
  stopWheelPointerTracking();
  closeRadialWheel();
}

function stopWheelPointerTracking() {
  if (wheelState) wheelState.trackingPointer = false;
  window.removeEventListener("pointermove", handleWheelPointerMove);
  window.removeEventListener("pointerup", handleWheelPointerUp);
  window.removeEventListener("pointercancel", handleWheelPointerCancel);
}

function setWheelActiveIndex(idx, inCancelZone) {
  if (!wheelState) return;
  const changed = wheelState.activeIndex !== idx;
  wheelState.activeIndex = idx;

  els.wheelCenter.classList.toggle("cancel-active", Boolean(inCancelZone));

  const course = state.courses[wheelState.courseId];
  const nodes = els.wheelNodes.querySelectorAll(".wheel-node");

  if (idx < 0 || !wheelState.semesters[idx]) {
    nodes.forEach((n) => n.classList.remove("active", "over"));
    els.wheelTargetInfo.textContent = inCancelZone ? "Soltar = Cancelar" : `${course?.credits || 0} cr`;
    els.wheelTargetInfo.classList.remove("over");
    renderWheelSvg(-1);
    return;
  }

  const sem = wheelState.semesters[idx];
  const isCurrent = sem.id === wheelState.fromSemId;
  const baseCr = sumCredits(sem.courseIds);
  const projectedCr = isCurrent ? baseCr : baseCr + (course?.credits || 0);
  const isOver = !isCurrent && projectedCr > 60;
  const hasCoreq = !isCurrent && findCoreqPartnerInSemester(wheelState.courseId, sem) >= 0;

  nodes.forEach((n, i) => {
    n.classList.toggle("active", i === idx);
    n.classList.toggle("over", i === idx && isOver);
  });

  if (isCurrent) {
    els.wheelTargetInfo.textContent = `${sem.title} (actual)`;
  } else if (hasCoreq) {
    els.wheelTargetInfo.textContent = `🔗 ${sem.title} (${projectedCr} cr)`;
  } else {
    els.wheelTargetInfo.textContent = `→ ${sem.title} (${projectedCr} cr)`;
  }
  els.wheelTargetInfo.classList.toggle("over", isOver);

  renderWheelSvg(idx, isOver, hasCoreq);

  if (changed && typeof navigator.vibrate === "function") {
    try { navigator.vibrate(8); } catch { /* ignore */ }
  }
}

function renderWheelSvg(activeIdx, isOver = false, hasCoreq = false) {
  if (!wheelState) return;
  const ns = "http://www.w3.org/2000/svg";
  els.wheelSvg.innerHTML = "";

  const guide = document.createElementNS(ns, "circle");
  guide.setAttribute("cx", "150");
  guide.setAttribute("cy", "150");
  guide.setAttribute("r", "115");
  guide.setAttribute("class", "wheel-ring-guide");
  els.wheelSvg.appendChild(guide);

  if (activeIdx < 0) return;

  const n = wheelState.semesters.length;
  const step = 360 / n;
  const centerAngle = -90 + activeIdx * step;
  const startRad = ((centerAngle - step / 2) * Math.PI) / 180;
  const endRad = ((centerAngle + step / 2) * Math.PI) / 180;
  const rInner = 58;
  const rOuter = 144;

  const x1 = 150 + rOuter * Math.cos(startRad);
  const y1 = 150 + rOuter * Math.sin(startRad);
  const x2 = 150 + rOuter * Math.cos(endRad);
  const y2 = 150 + rOuter * Math.sin(endRad);
  const x3 = 150 + rInner * Math.cos(endRad);
  const y3 = 150 + rInner * Math.sin(endRad);
  const x4 = 150 + rInner * Math.cos(startRad);
  const y4 = 150 + rInner * Math.sin(startRad);
  const largeArc = step > 180 ? 1 : 0;

  const d = [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    `L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${x4.toFixed(1)} ${y4.toFixed(1)}`,
    "Z"
  ].join(" ");

  const wedge = document.createElementNS(ns, "path");
  wedge.setAttribute("d", d);
  wedge.setAttribute(
    "class",
    `wheel-wedge${isOver ? " over" : hasCoreq ? " coreq-match" : ""}`
  );
  els.wheelSvg.appendChild(wedge);
}

function commitRadialWheelMove(toSemId) {
  if (!wheelState) return;
  const { courseId, fromSemId } = wheelState;
  closeRadialWheel();

  if (fromSemId && toSemId && fromSemId !== toSemId) {
    moveCourse(courseId, fromSemId, toSemId);
    if (state.mobileMode) {
      requestAnimationFrame(() => scrollToSemester(toSemId));
    }
    const targetTitle = indexes.semestersById.get(toSemId)?.title || "el semestre elegido";
    showToast(`Ramo movido a ${targetTitle}.`);
  }
}

function closeRadialWheel() {
  stopWheelPointerTracking();
  wheelState = null;
  els.radialWheelOverlay.classList.add("hidden");
  els.wheelSvg.innerHTML = "";
}

/* ==================== OFG <-> DEPORTIVO (5 + 5 CR) SIMPLE SPLIT / MERGE ==================== */
function isTransformableOfg(course) {
  if (!course) return false;
  if (course.isDeportivo || course.ofgGroup) return true;
  if (course.type !== "general") return false;
  return /^(OFG|FOGE|FG|DPT)/i.test(String(course.code || "").trim());
}

function isDeportivoCourse(course) {
  return Boolean(course && (course.isDeportivo || /^DPT/i.test(String(course.code || "").trim())));
}

function findDeportivoPartner(courseId) {
  const course = state.courses[courseId];
  if (!course) return null;
  const all = Object.values(state.courses).filter((c) => c.id !== courseId && isDeportivoCourse(c) && c.credits === 5);
  if (course.ofgGroup) {
    const exact = all.find((c) => c.ofgGroup === course.ofgGroup);
    if (exact) return exact;
  }
  const mySemId = indexes.semesterIdByCourseId.get(courseId);
  const sameSem = all.find((c) => indexes.semesterIdByCourseId.get(c.id) === mySemId);
  return sameSem || all[0] || null;
}

function handleMergeDeportivoAction(courseId) {
  const course = state.courses[courseId];
  if (!course) return;
  const partner = findDeportivoPartner(courseId);
  if (partner) {
    mergeDeportivosToOfg(courseId, partner.id);
  } else {
    course.code = course.originalCode || "OFG";
    course.name = "Electivo de Formación General";
    course.credits = 10;
    delete course.isDeportivo;
    delete course.ofgGroup;
    render();
    persist();
    showToast("Convertido nuevamente en OFG de 10 créditos.");
  }
}

function splitOfgToDeportivos(courseId) {
  const course = state.courses[courseId];
  const semId = indexes.semesterIdByCourseId.get(courseId);
  const sem = semId ? indexes.semestersById.get(semId) : null;
  if (!course || !sem) return;

  const groupId = `grp-${course.id}-${Date.now().toString(36)}`;
  const origCode = course.code;
  const halfCredits = Math.max(5, Math.round((course.credits || 10) / 2));

  course.originalCode = origCode;
  course.code = "DPT";
  course.name = "Deportivo 1 (OFG)";
  course.credits = halfCredits;
  course.type = "general";
  course.isDeportivo = true;
  course.ofgGroup = groupId;

  const secondId = `${course.id}-dpt2-${Date.now().toString(36)}`;
  state.courses[secondId] = {
    id: secondId,
    code: "DPT",
    originalCode: origCode,
    name: "Deportivo 2 (OFG)",
    credits: halfCredits,
    type: "general",
    isDeportivo: true,
    ofgGroup: groupId,
    completed: Boolean(course.completed),
    prereqs: []
  };

  const idx = sem.courseIds.indexOf(courseId);
  sem.courseIds.splice(idx + 1, 0, secondId);

  render();
  persist();
  showToast("OFG dividido en 2 Deportivos de 5 cr.");
}

function mergeDeportivosToOfg(courseId, partnerId) {
  const course = state.courses[courseId];
  const partner = state.courses[partnerId];
  if (!course || !partner) return;

  const partnerSemId = indexes.semesterIdByCourseId.get(partnerId);
  const partnerSem = partnerSemId ? indexes.semestersById.get(partnerSemId) : null;
  if (partnerSem) {
    partnerSem.courseIds = partnerSem.courseIds.filter((id) => id !== partnerId);
  }
  delete state.courses[partnerId];

  course.code = course.originalCode || partner.originalCode || "OFG";
  course.name = "Electivo de Formación General";
  course.credits = (course.credits || 5) + (partner.credits || 5);
  course.completed = Boolean(course.completed && partner.completed);
  delete course.isDeportivo;
  delete course.ofgGroup;

  render();
  persist();
  showToast("2 Deportivos unidos en 1 OFG de 10 cr.");
}

/* ==================== MOVE COURSE BOTTOM SHEET ==================== */
function openMoveSheet(courseId) {
  const course = state.courses[courseId];
  if (!course) return;
  movingCourseId = courseId;
  const currentSemId = indexes.semesterIdByCourseId.get(courseId);

  els.moveSheetTitle.textContent = `${course.code} · ${course.name}`;
  els.moveSheetSubtitle.textContent = `Selecciona el semestre destino (${course.credits} créditos).`;

  const frag = document.createDocumentFragment();
  state.semesterOrder.forEach((semId) => {
    const sem = indexes.semestersById.get(semId);
    if (!sem) return;
    const isCurrent = semId === currentSemId;
    const currentCredits = sumCredits(sem.courseIds);
    const projectedCredits = isCurrent ? currentCredits : currentCredits + (course.credits || 0);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `sheet-sem-btn${isCurrent ? " current" : ""}`;
    btn.dataset.semesterId = semId;

    const title = document.createElement("strong");
    title.textContent = isCurrent ? `${sem.title} (actual)` : sem.title;

    const cr = document.createElement("span");
    cr.className = `sem-credits${projectedCredits > 60 && !isCurrent ? " over" : ""}`;
    cr.textContent = isCurrent
      ? `${currentCredits} créditos`
      : `${currentCredits} → ${projectedCredits} cr`;

    btn.append(title, cr);
    frag.appendChild(btn);
  });

  els.moveSheetList.innerHTML = "";
  els.moveSheetList.appendChild(frag);
  els.moveSheet.classList.remove("hidden");
}

function closeMoveSheet() {
  movingCourseId = null;
  els.moveSheet.classList.add("hidden");
}

/* ==================== DATA LOADING & MIGRATION ==================== */
async function loadCareer(careerId, reset = false) {
  const career = CAREERS[careerId];
  if (!career) return;

  let baseData = null;
  try {
    const res = await fetch(career.file);
    if (res.ok) baseData = await res.json();
  } catch (err) {
    console.warn("Cargando respaldo embebido para", careerId, err);
  }
  if (!baseData) baseData = cloneData(FALLBACK_DATA[careerId]);

  state.careerId = careerId;
  safeSetItem(STORAGE_KEYS.lastCareer, careerId);

  const saved = !reset ? readSavedState(careerId) : null;
  const merged = saved ? migrateSavedData(careerId, saved) : cloneData(baseData);

  state.courses = merged.courses;
  state.semesters = merged.semesters;
  state.semesterOrder = merged.semesterOrder;
  state.dismissedAlerts = reset ? {} : (merged.dismissedAlerts || {});
  state.colors = merged.colors || state.colors || { ...THEMES.mint };
  state.zoom = merged.zoom || 1;
  state.deleteMode = false;
  state.currentPeriodIndex = 0;
  state.activeMobileSemId = state.semesterOrder[0] || null;
  cancelEditingCourse(false);
  deactivateLineMode();

  els.removeSemester.textContent = "- Semestre";
  els.dockRemoveSem.textContent = "- Sem";
  els.careerSelect.value = careerId;
  els.careerHeading.textContent = career.name;

  const detectedTheme = detectTheme(state.colors);
  if (THEMES[detectedTheme]) els.themeSelect.value = detectedTheme;

  applyColors();
  applyZoom();
  render();
  persist();
}

function migrateSavedData(careerId, saved) {
  const data = cloneData(saved);
  if (!data?.courses || !Array.isArray(data.semesters)) {
    return data;
  }

  if (careerId === "lic-mat") {
    ["c-0-0", "c-0-1", "c-0-2"].forEach((id) => {
      const c = data.courses[id];
      if (c && ["MAT1104", "MAT1304", "MAT1204"].includes(c.code) && c.credits === 15) {
        c.credits = 12;
      }
    });
    return data;
  }

  if (careerId === "fono-uc") {
    const removedCodes = new Set(["VRA100C", "VRA2000", "VRA4000"]);
    const removedIds = new Set(
      Object.values(data.courses)
        .filter((c) => c && removedCodes.has(String(c.code || "").trim().toUpperCase()))
        .map((c) => c.id)
    );
    if (removedIds.size > 0) {
      removedIds.forEach((id) => delete data.courses[id]);
      data.semesters.forEach((sem) => {
        sem.courseIds = sem.courseIds.filter((id) => !removedIds.has(id));
      });
    }
    Object.values(data.courses).forEach((c) => {
      if (Array.isArray(c?.prereqs)) {
        c.prereqs = c.prereqs.filter((p) => !removedCodes.has(parsePrereq(p).code));
      }
    });
    return data;
  }

  if (careerId !== "ped-mat-uc") {
    return data;
  }

  // Split legacy 20-credit OFGs into two 10-credit OFGs
  const splitSpecs = [
    { oldId: "pm5-3", newId: "pm5-4", codeA: "OFG2", codeB: "OFG3" },
    { oldId: "pm8-3", newId: "pm8-4", codeA: "OFG5", codeB: "OFG6" }
  ];

  if (data.courses["pm4-4"] && data.courses["pm4-4"].code === "FG") {
    data.courses["pm4-4"].code = "OFG1";
    data.courses["pm4-4"].name = "Electivo de Formación General";
  }
  if (data.courses["pm6-4"] && data.courses["pm6-4"].code === "FG2") {
    data.courses["pm6-4"].code = "OFG4";
    data.courses["pm6-4"].name = "Electivo de Formación General";
  }

  splitSpecs.forEach(({ oldId, newId, codeA, codeB }) => {
    const oldCourse = data.courses[oldId];
    if (oldCourse && oldCourse.type === "general" && oldCourse.credits === 20 && !data.courses[newId]) {
      oldCourse.code = codeA;
      oldCourse.name = "Electivo de Formación General";
      oldCourse.credits = 10;

      data.courses[newId] = {
        id: newId,
        code: codeB,
        name: "Electivo de Formación General",
        credits: 10,
        type: "general",
        completed: Boolean(oldCourse.completed),
        prereqs: []
      };

      const hostSem = data.semesters.find((s) => s.courseIds.includes(oldId));
      if (hostSem && !hostSem.courseIds.includes(newId)) {
        const idx = hostSem.courseIds.indexOf(oldId);
        hostSem.courseIds.splice(idx + 1, 0, newId);
      }
    }
  });

  // Ensure correquisite syntax, practice year requirements, and ECM409M prerequisites are present
  const edu011m = data.courses["pm4-2"];
  if (edu011m && Array.isArray(edu011m.prereqs)) {
    edu011m.prereqs = edu011m.prereqs.map((p) =>
      p.includes("Estar cursando") ? p.replace(/\s*\(Estar cursando\)/i, "(C)") : p
    );
  }
  if (data.courses["pm6-3"] && !data.courses["pm6-3"].requiredYear) {
    data.courses["pm6-3"].requiredYear = 1;
  }
  if (data.courses["pm7-3"] && !data.courses["pm7-3"].requiredYear) {
    data.courses["pm7-3"].requiredYear = 2;
  }
  if (data.courses["pm8-0"] && (!data.courses["pm8-0"].prereqs || data.courses["pm8-0"].prereqs.length === 0)) {
    data.courses["pm8-0"].prereqs = ["EDU013M", "EDU0301"];
  }
  if (data.courses["pm4-3"] && data.courses["pm4-3"].code === "EYP1610") {
    data.courses["pm4-3"].code = "EYP1016";
  }
  if (data.courses["pm8-1"] && Array.isArray(data.courses["pm8-1"].prereqs)) {
    data.courses["pm8-1"].prereqs = data.courses["pm8-1"].prereqs.map((p) => (p === "EYP1610" ? "EYP1016" : p));
  }
  if (data.courses["pm9-3"] && data.courses["pm9-3"].code === "OPT") {
    data.courses["pm9-3"].code = "OPT0001";
  }

  return data;
}

/* ==================== INDEXING, PREREQS & PAIRED COREQUISITES ==================== */
function rebuildIndexes() {
  indexes.coursesByCode.clear();
  indexes.semestersById.clear();
  indexes.semesterPosByCourseId.clear();
  indexes.semesterIdByCourseId.clear();
  indexes.coreqMetaByCourseId.clear();

  Object.values(state.courses).forEach((course) => {
    if (!course?.code) return;
    const key = course.code.trim().toUpperCase();
    const list = indexes.coursesByCode.get(key) || [];
    list.push(course);
    indexes.coursesByCode.set(key, list);
  });

  state.semesters.forEach((sem) => {
    indexes.semestersById.set(sem.id, sem);
  });

  state.semesterOrder.forEach((semId, semPos) => {
    const sem = indexes.semestersById.get(semId);
    if (!sem) return;
    sem.courseIds.forEach((cid) => {
      indexes.semesterPosByCourseId.set(cid, semPos);
      indexes.semesterIdByCourseId.set(cid, semId);
    });
  });

  // Compute paired vs split correquisite states for intuitive color highlighting
  const ensureMeta = (id) => {
    let m = indexes.coreqMetaByCourseId.get(id);
    if (!m) {
      m = { pairedWith: new Set(), splitWith: new Set() };
      indexes.coreqMetaByCourseId.set(id, m);
    }
    return m;
  };

  Object.values(state.courses).forEach((course) => {
    if (!course?.prereqs?.length) return;
    const mySemId = indexes.semesterIdByCourseId.get(course.id);
    const mySemPos = indexes.semesterPosByCourseId.get(course.id);
    if (!mySemId) return;

    course.prereqs.forEach((raw) => {
      const { code, isCoreq } = parsePrereq(raw);
      if (!isCoreq) return;
      const partners = indexes.coursesByCode.get(code) || [];
      partners.forEach((partner) => {
        if (partner.id === course.id) return;
        const pSemId = indexes.semesterIdByCourseId.get(partner.id);
        const pSemPos = indexes.semesterPosByCourseId.get(partner.id);
        if (!pSemId) return;

        if (pSemId === mySemId) {
          ensureMeta(course.id).pairedWith.add(partner.code);
          ensureMeta(partner.id).pairedWith.add(course.code);
        } else if (!partner.completed && (pSemPos === undefined || pSemPos > mySemPos)) {
          ensureMeta(course.id).splitWith.add(partner.code);
        }
      });
    });
  });
}

function parsePrereq(raw) {
  const cleaned = String(raw || "").trim();
  const correqRegex = /\s*(\(C\)|\(Estar cursando\))\s*$/i;
  const isCoreq = correqRegex.test(cleaned);
  const code = cleaned.replace(correqRegex, "").trim().toUpperCase();
  return { code, isCoreq, raw: cleaned };
}

function getRequiredYearStatus(requiredYear) {
  const semLimit = requiredYear * 2;
  const semIds = state.semesterOrder.slice(0, semLimit);
  let total = 0;
  let done = 0;
  const pendingCourses = [];

  for (const sid of semIds) {
    const sem = indexes.semestersById.get(sid);
    if (!sem) continue;
    for (const cid of sem.courseIds) {
      const c = state.courses[cid];
      if (!c) continue;
      total += 1;
      if (c.completed) done += 1;
      else pendingCourses.push(c);
    }
  }

  return { total, done, pendingCourses, satisfied: total === 0 || pendingCourses.length === 0 };
}

function hasPrereqsCompleted(course, courseSemPos) {
  if (course.requiredYear) {
    const yr = getRequiredYearStatus(course.requiredYear);
    if (!yr.satisfied) return false;
  }

  if (!course.prereqs || course.prereqs.length === 0) return true;
  return course.prereqs.every((raw) => {
    const { code, isCoreq } = parsePrereq(raw);
    const matches = indexes.coursesByCode.get(code);
    if (!matches || matches.length === 0) return false;

    return matches.some((reqCourse) => {
      if (reqCourse.completed) return true;
      if (isCoreq) {
        const reqSemPos = indexes.semesterPosByCourseId.get(reqCourse.id);
        return reqSemPos !== undefined && reqSemPos <= courseSemPos;
      }
      return false;
    });
  });
}

function prereqText(course) {
  const parts = [];
  if (course.requiredYear) {
    const yr = getRequiredYearStatus(course.requiredYear);
    const label = course.requiredYearLabel
      ? `${course.requiredYearLabel} (S1–S${course.requiredYear * 2})`
      : (course.requiredYear === 1 ? "Año 1 completo" : `Hasta Año ${course.requiredYear} completo`);
    parts.push(yr.satisfied ? `${label} ✓` : `${label} (${yr.done}/${yr.total})`);
  }
  if (course.prereqs?.length) {
    course.prereqs.forEach((raw) => {
      const { code, isCoreq } = parsePrereq(raw);
      const match = indexes.coursesByCode.get(code)?.[0];
      const label = match ? `${match.code} (${match.name})` : code;
      parts.push(isCoreq ? `${label} [Correq]` : label);
    });
  }
  return parts.length ? `Requisitos: ${parts.join(", ")}` : "Sin prerrequisitos";
}

function reqPreviewText(course) {
  const parts = [];
  if (course.requiredYear) {
    const yr = getRequiredYearStatus(course.requiredYear);
    const lbl = course.requiredYearLabel || (course.requiredYear === 1 ? "Año 1 completo" : `Hasta Año ${course.requiredYear}`);
    parts.push(yr.satisfied ? `${lbl} ✓` : `${lbl} (${yr.done}/${yr.total})`);
  }
  if (course.prereqs?.length) {
    course.prereqs.forEach((raw) => {
      const { code, isCoreq } = parsePrereq(raw);
      parts.push(isCoreq ? `${code}(C)` : code);
    });
  }
  return parts.length ? `Req: ${parts.join(", ")}` : "";
}

/* ==================== RENDERING (SINGLE-PASS DOCUMENT FRAGMENT) ==================== */
function render() {
  rebuildIndexes();

  const boardFrag = document.createDocumentFragment();
  const selectFrag = document.createDocumentFragment();
  let warnedCredits = false;

  state.semesterOrder.forEach((semId, semPos) => {
    const sem = indexes.semestersById.get(semId);
    if (!sem) return;

    const credits = sumCredits(sem.courseIds);
    const yearNum = Math.floor(semPos / 2) + 1;
    const isSemCompleted =
      sem.courseIds.length > 0 &&
      sem.courseIds.every((cid) => Boolean(state.courses[cid]?.completed));

    const column = document.createElement("section");
    column.className = `semester${state.deleteMode ? " delete-mode" : ""}${isSemCompleted ? " semester-completed" : ""}`;
    column.dataset.semesterId = sem.id;

    const header = document.createElement("div");
    header.className = "semester-header";

    const titleWrap = document.createElement("div");
    titleWrap.className = "semester-title-wrap";

    const h3 = document.createElement("h3");
    h3.textContent = sem.title;

    const yearTag = document.createElement("span");
    yearTag.className = "semester-year-tag";
    yearTag.textContent = `Año ${yearNum}`;

    titleWrap.append(h3, yearTag);

    const creditBadge = document.createElement("div");
    creditBadge.className = `credit-count${credits > 60 ? " over" : ""}`;
    creditBadge.textContent = `${credits} cr`;

    header.append(titleWrap, creditBadge);
    column.appendChild(header);

    const coursesWrap = document.createElement("div");
    coursesWrap.className = "semester-courses";

    sem.courseIds.forEach((courseId) => {
      const course = state.courses[courseId];
      if (course) {
        coursesWrap.appendChild(buildCourseCard(course, sem.id, semPos));
      }
    });

    if (isSemCompleted) {
      const stamp = document.createElement("div");
      stamp.className = "semester-done-stamp";
      stamp.setAttribute("aria-label", `${sem.title} terminado`);
      coursesWrap.appendChild(stamp);
    }

    column.appendChild(coursesWrap);
    boardFrag.appendChild(column);

    const opt = document.createElement("option");
    opt.value = sem.id;
    opt.textContent = sem.title;
    selectFrag.appendChild(opt);

    if (!warnedCredits && credits > 60 && !state.dismissedAlerts[sem.id]) {
      warnedCredits = true;
      showToast(`${sem.title} supera 60 créditos (${credits}).`, () => {
        state.dismissedAlerts[sem.id] = true;
        persist();
      });
    }
  });

  els.board.innerHTML = "";
  els.board.appendChild(boardFrag);

  const prevSelectedSem = els.semesterSelect.value;
  els.semesterSelect.innerHTML = "";
  els.semesterSelect.appendChild(selectFrag);
  if (prevSelectedSem && indexes.semestersById.has(prevSelectedSem)) {
    els.semesterSelect.value = prevSelectedSem;
  }

  updateStats();
  renderMobileSemPills();
  requestAnimationFrame(updateSemesterStampAngles);
}

function updateSemesterStampAngles() {
  const ns = "http://www.w3.org/2000/svg";
  els.board.querySelectorAll(".semester-courses").forEach((wrap) => {
    const stamp = wrap.querySelector(".semester-done-stamp");
    if (!stamp) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (!w || !h) return;

    const diag = Math.hypot(w, h);
    const angle = -(Math.atan2(h, w) * 180) / Math.PI;
    const fontSize = Math.max(14, Math.min(34, diag * 0.085));
    const targetLen = diag * 0.78;

    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("preserveAspectRatio", "none");

    const text = document.createElementNS(ns, "text");
    text.setAttribute("x", (w / 2).toFixed(1));
    text.setAttribute("y", (h / 2).toFixed(1));
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "central");
    text.setAttribute("font-size", fontSize.toFixed(1));
    text.setAttribute("textLength", targetLen.toFixed(1));
    text.setAttribute("lengthAdjust", "spacing");
    text.setAttribute("transform", `rotate(${angle.toFixed(1)} ${(w / 2).toFixed(1)} ${(h / 2).toFixed(1)})`);
    text.textContent = "TERMINADO";

    svg.appendChild(text);
    stamp.innerHTML = "";
    stamp.appendChild(svg);
  });
}

function buildCourseCard(course, semId, semPos) {
  const locked = !hasPrereqsCompleted(course, semPos);
  const hasReqs = Boolean(course.prereqs?.length || course.requiredYear);
  const coreqMeta = indexes.coreqMetaByCourseId.get(course.id);
  const isCoreqPaired = Boolean(coreqMeta && coreqMeta.pairedWith.size > 0);
  const isCoreqSplit = Boolean(coreqMeta && coreqMeta.splitWith.size > 0);
  const canTransformOfg = isTransformableOfg(course);
  const isDep = isDeportivoCourse(course);

  const card = document.createElement("article");
  card.className = [
    "course-card",
    course.completed ? "done" : "",
    locked ? "locked" : "",
    course.type || "",
    isDep ? "deportivo" : "",
    isCoreqPaired ? "coreq-paired" : "",
    isCoreqSplit ? "coreq-split" : ""
  ].filter(Boolean).join(" ");

  card.setAttribute("draggable", state.mobileMode ? "false" : "true");
  card.dataset.courseId = course.id;
  card.dataset.semesterId = semId;

  const dragHandle = document.createElement("span");
  dragHandle.className = "drag-handle";
  dragHandle.setAttribute("aria-label", "Arrastrar ramo");
  dragHandle.title = "Arrastrar a otro semestre";
  dragHandle.textContent = "⋮⋮";

  const codeEl = document.createElement("span");
  codeEl.className = "code";
  codeEl.textContent = course.code;

  const nameEl = document.createElement("div");
  nameEl.className = "name";
  nameEl.textContent = course.name;

  const preview = reqPreviewText(course);
  const reqPreviewEl = preview ? document.createElement("div") : null;
  if (reqPreviewEl) {
    reqPreviewEl.className = "req-preview";
    reqPreviewEl.textContent = preview;
  }

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const creditsEl = document.createElement("span");
  creditsEl.className = "credits";
  creditsEl.textContent = `${course.credits} cr`;

  const pillEl = document.createElement("span");
  pillEl.className = `pill${hasReqs ? " has-prereqs" : ""}`;
  pillEl.textContent = hasReqs ? "Requisitos" : "Libre";

  footer.append(creditsEl, pillEl);

  if (isCoreqPaired) {
    const cp = document.createElement("span");
    cp.className = "pill coreq-pill";
    cp.textContent = `🔗 Junto a ${[...coreqMeta.pairedWith].join(", ")}`;
    footer.appendChild(cp);
  } else if (isCoreqSplit) {
    const cw = document.createElement("span");
    cw.className = "pill coreq-warn-pill";
    cw.textContent = `⚠ Correq: ${[...coreqMeta.splitWith].join(", ")}`;
    footer.appendChild(cw);
  }

  const moveQuickBtn = document.createElement("button");
  moveQuickBtn.type = "button";
  moveQuickBtn.className = "move-quick-btn";
  moveQuickBtn.textContent = "◎";
  moveQuickBtn.title = "Mover ramo con rueda";
  moveQuickBtn.setAttribute("aria-label", `Mover ${course.code} con rueda`);
  footer.appendChild(moveQuickBtn);

  const tooltip = document.createElement("div");
  tooltip.className = "tooltip";
  tooltip.textContent = prereqText(course);

  const actions = document.createElement("div");
  actions.className = "course-actions";

  const menuBtn = document.createElement("button");
  menuBtn.type = "button";
  menuBtn.className = "icon-btn";
  menuBtn.title = "Opciones del ramo";
  menuBtn.setAttribute("aria-label", `Opciones para ${course.code}`);
  menuBtn.textContent = "⋯";

  const menu = document.createElement("div");
  menu.className = "course-menu hidden";

  const moveItem = document.createElement("button");
  moveItem.type = "button";
  moveItem.className = "menu-item";
  moveItem.dataset.action = "move";
  moveItem.textContent = "Mover de semestre";

  menu.appendChild(moveItem);

  if (canTransformOfg) {
    const ofgItem = document.createElement("button");
    ofgItem.type = "button";
    ofgItem.className = "menu-item";
    ofgItem.dataset.action = isDep ? "merge-ofg" : "split-ofg";
    ofgItem.textContent = isDep ? "Unir en 1 OFG (10 cr)" : "Dividir en 2 (5+5 cr)";
    menu.appendChild(ofgItem);
  }

  const editItem = document.createElement("button");
  editItem.type = "button";
  editItem.className = "menu-item";
  editItem.dataset.action = "edit";
  editItem.textContent = "Editar";

  const delItem = document.createElement("button");
  delItem.type = "button";
  delItem.className = "menu-item danger";
  delItem.dataset.action = "delete";
  delItem.textContent = "Eliminar";

  menu.append(editItem, delItem);
  actions.append(menuBtn, menu);

  if (reqPreviewEl) {
    card.append(dragHandle, codeEl, nameEl, reqPreviewEl, footer, tooltip, actions);
  } else {
    card.append(dragHandle, codeEl, nameEl, footer, tooltip, actions);
  }
  return card;
}

/* ==================== STATE MUTATIONS ==================== */
function toggleCompleted(courseId) {
  const course = state.courses[courseId];
  if (!course) return;
  course.completed = !course.completed;
  render();
  persist();
  const updatedCard = els.board.querySelector(`.course-card[data-course-id="${CSS.escape(courseId)}"]`);
  if (updatedCard) {
    updatedCard.classList.add("just-toggled");
    setTimeout(() => updatedCard.classList.remove("just-toggled"), 260);
  }
}

function findCoreqPartnerInSemester(courseId, sem) {
  const course = state.courses[courseId];
  if (!course || !sem) return -1;
  const myCode = course.code.trim().toUpperCase();
  const myCoreqCodes = new Set(
    (course.prereqs || [])
      .map(parsePrereq)
      .filter((p) => p.isCoreq)
      .map((p) => p.code)
  );

  for (let i = 0; i < sem.courseIds.length; i += 1) {
    const other = state.courses[sem.courseIds[i]];
    if (!other) continue;
    if (myCoreqCodes.has(other.code.trim().toUpperCase())) return i;
    const otherHasMe = (other.prereqs || []).some((raw) => {
      const p = parsePrereq(raw);
      return p.isCoreq && p.code === myCode;
    });
    if (otherHasMe) return i;
  }
  return -1;
}

function moveCourse(courseId, fromSem, toSem) {
  const from = indexes.semestersById.get(fromSem) || state.semesters.find((s) => s.id === fromSem);
  const to = indexes.semestersById.get(toSem) || state.semesters.find((s) => s.id === toSem);
  if (!from || !to || from.id === to.id) return;

  from.courseIds = from.courseIds.filter((id) => id !== courseId);
  if (!to.courseIds.includes(courseId)) {
    // If a correquisite partner is already in the destination semester, place them right next to each other!
    const partnerIdx = findCoreqPartnerInSemester(courseId, to);
    if (partnerIdx >= 0) {
      to.courseIds.splice(partnerIdx + 1, 0, courseId);
    } else {
      to.courseIds.push(courseId);
    }
  }
  delete state.dismissedAlerts[to.id];
  render();
  persist();
}

function addSemester() {
  const maxNum = state.semesters.reduce((max, s) => {
    const match = /^sem-(\d+)$/.exec(s.id);
    return match ? Math.max(max, Number(match[1])) : max;
  }, state.semesters.length);
  const nextNum = maxNum + 1;
  const id = `sem-${nextNum}`;
  state.semesters.push({ id, title: `Semestre ${nextNum}`, courseIds: [] });
  state.semesterOrder.push(id);
}

function addCourseFromForm(formData) {
  const code = String(formData.get("code") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const credits = Number(formData.get("credits"));
  const prereqsInput = String(formData.get("prereqs") || "");
  const prereqs = prereqsInput
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  const type = String(formData.get("type") || "normal");
  const semester = String(formData.get("semester") || "");

  if (!code || !name || !Number.isFinite(credits) || credits < 0 || !semester) return;

  if (editingCourseId && state.courses[editingCourseId]) {
    const course = state.courses[editingCourseId];
    course.code = code;
    course.name = name;
    course.credits = credits;
    course.prereqs = prereqs;
    course.type = type;

    const currentSemId = indexes.semesterIdByCourseId.get(editingCourseId);
    if (currentSemId && currentSemId !== semester) {
      const from = indexes.semestersById.get(currentSemId);
      const to = indexes.semestersById.get(semester);
      if (from) from.courseIds = from.courseIds.filter((id) => id !== editingCourseId);
      if (to && !to.courseIds.includes(editingCourseId)) to.courseIds.push(editingCourseId);
    } else if (!currentSemId) {
      const to = indexes.semestersById.get(semester);
      if (to) to.courseIds.push(editingCourseId);
    }
    cancelEditingCourse(false);
  } else {
    const id = `new-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    state.courses[id] = {
      id,
      code,
      name,
      credits,
      type,
      completed: false,
      prereqs
    };
    const sem = indexes.semestersById.get(semester);
    if (sem) sem.courseIds.push(id);
    els.courseForm.reset();
    els.semesterSelect.value = semester;
  }

  render();
  persist();
}

function startEditingCourse(courseId, semId) {
  const course = state.courses[courseId];
  if (!course) return;
  editingCourseId = courseId;

  if (state.dockVisible) {
    openBottomDrawer();
  } else if (state.mobileMode && !state.toolsExpanded) {
    state.toolsExpanded = true;
    updateToolsDrawerVisibility();
  }

  els.courseForm.code.value = course.code;
  els.courseForm.name.value = course.name;
  els.courseForm.credits.value = course.credits;
  els.courseForm.prereqs.value = (course.prereqs || []).join(", ");
  els.courseForm.type.value = course.type || "normal";
  els.semesterSelect.value = semId;
  els.submitBtn.textContent = "Guardar";
  els.cancelEdit.classList.remove("hidden");
  if (!state.dockVisible) {
    els.courseForm.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function cancelEditingCourse(resetForm = true) {
  editingCourseId = null;
  els.submitBtn.textContent = "Agregar";
  els.cancelEdit.classList.add("hidden");
  if (resetForm) els.courseForm.reset();
}

function deleteCourse(courseId) {
  const semId = indexes.semesterIdByCourseId.get(courseId);
  const sem = semId ? indexes.semestersById.get(semId) : null;
  if (sem) sem.courseIds = sem.courseIds.filter((id) => id !== courseId);
  delete state.courses[courseId];
  if (editingCourseId === courseId) cancelEditingCourse(true);
  render();
  persist();
}

function toggleDeleteMode() {
  state.deleteMode = !state.deleteMode;
  els.removeSemester.textContent = state.deleteMode ? "Cancelar borrado" : "- Semestre";
  els.dockRemoveSem.textContent = state.deleteMode ? "Cancelar" : "- Sem";
  if (state.deleteMode) {
    showToast("Toca el semestre que deseas borrar para confirmar.", () => {
      state.deleteMode = false;
      els.removeSemester.textContent = "- Semestre";
      els.dockRemoveSem.textContent = "- Sem";
      render();
    });
  } else {
    hideToast();
  }
  render();
}

function handleSemesterClickForDelete(semId) {
  if (!state.deleteMode) return;
  const sem = indexes.semestersById.get(semId);
  const title = sem?.title || "Semestre";
  const ok = window.confirm(`¿Borrar ${title}? Se eliminarán los ramos dentro de este semestre.`);
  state.deleteMode = false;
  els.removeSemester.textContent = "- Semestre";
  els.dockRemoveSem.textContent = "- Sem";
  hideToast();

  if (ok && sem) {
    sem.courseIds.forEach((cid) => delete state.courses[cid]);
    state.semesters = state.semesters.filter((s) => s.id !== semId);
    state.semesterOrder = state.semesterOrder.filter((id) => id !== semId);
    delete state.dismissedAlerts[semId];
    if (state.semesterOrder.length === 0) addSemester();
    render();
    persist();
  } else {
    render();
  }
}

/* ==================== STATS, THEMES & UTILITIES ==================== */
function sumCredits(courseIds) {
  return courseIds.reduce((acc, id) => acc + (state.courses[id]?.credits || 0), 0);
}

function updateStats() {
  const allCourses = Object.values(state.courses);
  let doneCount = 0;
  let totalCredits = 0;
  let doneCredits = 0;

  for (const c of allCourses) {
    const cr = c.credits || 0;
    totalCredits += cr;
    if (c.completed) {
      doneCount += 1;
      doneCredits += cr;
    }
  }

  const pending = allCourses.length - doneCount;
  const overallPercent = allCourses.length ? Math.round((doneCount * 100) / allCourses.length) : 0;
  const periodInfo = computePeriodProgress();

  els.statCredits.textContent = `Créditos: ${doneCredits}/${totalCredits}`;
  els.statDone.textContent = `Aprobados: ${doneCount}`;
  els.statPending.textContent = `Pendientes: ${pending}`;
  els.statSemProgress.textContent = `Avance total: ${overallPercent}%`;
  els.statPeriodProgress.textContent = `Año ${periodInfo.year}: ${periodInfo.percent}% ↻`;
  els.dockStatsChip.textContent = `${overallPercent}% · ${doneCredits}/${totalCredits} cr`;
}

function computePeriodProgress() {
  const totalSems = state.semesterOrder.length;
  const totalPeriods = Math.max(1, Math.ceil(totalSems / 2));
  if (state.currentPeriodIndex >= totalPeriods) state.currentPeriodIndex = 0;

  const start = state.currentPeriodIndex * 2;
  const semIds = state.semesterOrder.slice(start, start + 2);
  let total = 0;
  let done = 0;

  for (const sid of semIds) {
    const sem = indexes.semestersById.get(sid);
    if (!sem) continue;
    for (const cid of sem.courseIds) {
      const course = state.courses[cid];
      if (!course) continue;
      total += 1;
      if (course.completed) done += 1;
    }
  }

  const percent = total ? Math.round((done * 100) / total) : 0;
  return { year: state.currentPeriodIndex + 1, percent };
}

function cyclePeriodProgress() {
  const totalPeriods = Math.max(1, Math.ceil(state.semesterOrder.length / 2));
  state.currentPeriodIndex = (state.currentPeriodIndex + 1) % totalPeriods;
  updateStats();
}

function detectTheme(colors) {
  const match = Object.entries(THEMES).find(
    ([, t]) => t.bg === colors.bg && t.card === colors.card && t.text === colors.text && t.accent === colors.accent
  );
  return match ? match[0] : "custom";
}

function applyColors() {
  const themeId = detectTheme(state.colors);
  const fullTheme = THEMES[themeId] || THEMES.mint;
  const { bg, card, text, accent } = state.colors;
  const root = document.documentElement.style;

  root.setProperty("--bg", bg);
  root.setProperty("--card", card);
  root.setProperty("--text", text);
  root.setProperty("--accent", accent);
  root.setProperty("--accent-soft", lighten(accent, 0.35));
  root.setProperty("--coreq-bg", fullTheme.coreqBg);
  root.setProperty("--coreq-border", fullTheme.coreqBorder);
  root.setProperty("--coreq-badge-bg", fullTheme.coreqBadgeBg);
  root.setProperty("--coreq-badge-ink", fullTheme.coreqBadgeInk);
  root.setProperty("--line-prereq", fullTheme.linePrereq);
  root.setProperty("--line-coreq", fullTheme.lineCoreq);
  root.setProperty("--line-year", fullTheme.lineYear);

  document.body.setAttribute("data-theme", themeId || "custom");

  if (themeId === "shiba") {
    document.body.style.backgroundImage = "url('foto.jpg')";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
  } else {
    document.body.style.backgroundImage = "none";
  }
}

function applyZoom() {
  const effectiveZoom = state.mobileMode ? 1 : state.zoom;
  document.documentElement.style.setProperty("--zoom", effectiveZoom);
  els.dockZoomReset.textContent = `${Math.round(effectiveZoom * 100)}%`;
}

function lighten(hex, amount) {
  const col = hex.replace("#", "");
  const num = parseInt(col, 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + 255 * amount);
  const g = Math.min(255, ((num >> 8) & 0xff) + 255 * amount);
  const b = Math.min(255, (num & 0xff) + 255 * amount);
  return `#${((1 << 24) + (Math.round(r) << 16) + (Math.round(g) << 8) + Math.round(b)).toString(16).slice(1)}`;
}

function closeAllCourseMenus() {
  els.board.querySelectorAll(".course-menu:not(.hidden)").forEach((m) => m.classList.add("hidden"));
  els.board.querySelectorAll(".course-card.menu-open").forEach((c) => c.classList.remove("menu-open"));
}

function showToast(message, onOk = null) {
  toastAction = onOk;
  els.toastMsg.textContent = message;
  els.toast.classList.remove("hidden");
}

function hideToast() {
  toastAction = null;
  els.toast.classList.add("hidden");
}

function readSavedState(careerId) {
  const raw = safeGetItem(`malla-${careerId}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function persist() {
  if (!state.careerId) return;
  safeSetItem(
    `malla-${state.careerId}`,
    JSON.stringify({
      courses: state.courses,
      semesters: state.semesters,
      semesterOrder: state.semesterOrder,
      colors: state.colors,
      zoom: state.zoom,
      dismissedAlerts: state.dismissedAlerts
    })
  );
}

function safeGetItem(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

function cloneData(obj) {
  if (typeof structuredClone === "function") return structuredClone(obj);
  return JSON.parse(JSON.stringify(obj));
}

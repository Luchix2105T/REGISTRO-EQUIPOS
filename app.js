const PERMANENT_SHEETS_URL = "https://script.google.com/macros/s/AKfycbz1xYqVB_M7kufxGUmafP2xLyrpOvoa6U1Gc9wDH0S2oVmZQhOyzyOCD71oQNLmRb6t/exec";

const AUTHORIZED_USERS = {
  "LUIS": "LUIS@",
  "DAMIAN": "DAMIAN@",
  "ANGELES": "ANGELES@",
  "FERNANDO": "FERNANDO@",
  "ERICK": "ERICK@",
  "LORENZO": "LORENZO@",
  "BENJAMIN": "BENJAMIN@",
  "JOHAN": "JOHAN@",
  "JEANCARLOS": "JEANCARLOS@"
};

const EMPTY_CODE_TOKENS = new Set([
  "", "S/N", "SIN SERIE", "SIN CODIGO", "SIN CÓDIGO", "NO SE VISUALIZA", "EN MANTENIMIENTO"
]);

// DIRECTORIO OFICIAL UNPRG COMPLETO + ESCRITURA LIBRE TOTAL
const BASE_UNPRG_DIRECTORY = {
  "RECTORADO": [
    "SECRETARIA RECTORADO",
    "SECRETARIA GENERAL",
    "UNIDAD DE TRAMITE DOCUMENTARIO (MESA DE PARTES CENTRAL)",
    "OFICINA DE ADMINISTRACION DOCUMENTARIA Y ARCHIVO",
    "OFICINA DE GRADOS Y TITULOS",
    "ASAMBLEA UNIVERSITARIA",
    "CONSEJO UNIVERSITARIO",
    "PROYECTOS Y CONVENIOS"
  ],
  "ORGANOS ESPECIALES": [
    "DEFENSORIA UNIVERSITARIA",
    "TRIBUNAL DE HONOR UNIVERSITARIO",
    "COMISION PERMANENTE DE FISCALIZACION",
    "COMITE ELECTORAL UNIVERSITARIO (CEU)",
    "PROGRAMA DE INSERCION LABORAL Y SEGUIMIENTO AL EGRESADO"
  ],
  "ORGANO DE CONTROL INSTITUCIONAL (OCI)": [
    "JEFATURA",
    "SECRETARIA",
    "AUDITORIA Y CONTROL"
  ],
  "DIRECCION GENERAL DE ADMINISTRACION (DGA)": [
    "DIRECCION DGA",
    "SECRETARIA DGA",
    "UNIDAD DE ABASTECIMIENTO (ALMACEN, COMPRAS, MARGESI)",
    "UNIDAD DE PROGRAMACION (UP)",
    "UNIDAD DE PATRIMONIO",
    "UNIDAD DE CONTABILIDAD",
    "UNIDAD DE TESORERIA",
    "UNIDAD EJECUTORA DE INVERSIONES (UEI)",
    "UNIDAD DE SERVICIOS GENERALES (USG)",
    "OFICINA CENTRAL DE TRANSPORTES",
    "OFICINA CENTRAL DE OBRAS",
    "UNIDAD DE RECURSOS HUMANOS",
    "REMUNERACIONES (PLANILLAS, CONSTANCIAS)",
    "CAPACITACION",
    "CONTROL DE PERSONAL (SEGURIDAD Y VIGILANCIA)",
    "OFICINA DE ESCALAFON Y EVALUACION DOCUMENTARIA"
  ],
  "OFICINA DE TECNOLOGIAS DE LA INFORMACION (OTI)": [
    "JEFATURA",
    "SECRETARIA",
    "AREA ADMINISTRATIVA",
    "DESARROLLO WEB",
    "DATA CENTER",
    "SOPORTE TECNICO",
    "REDES",
    "ALMACEN PRINCIPAL",
    "RED TELEMATICA - CONECTIVIDAD, REDES Y SOPORTE",
    "RED TELEMATICA - SEGURIDAD, SERVIDORES Y BASE DE DATOS"
  ],
  "OFICINA DE PLANEAMIENTO Y PRESUPUESTO (OPP)": [
    "JEFATURA",
    "SECRETARIA",
    "UNIDAD DE PLANEAMIENTO Y PRESUPUESTO",
    "UNIDAD DE MODERNIZACION",
    "UNIDAD FORMULADORA",
    "UNIDAD DE ESTADISTICA"
  ],
  "ORGANOS DE ASESORAMIENTO": [
    "OFICINA DE ASESORIA JURIDICA",
    "OFICINA DE GESTION DE LA CALIDAD",
    "OFICINA DE COOPERACION Y RELACIONES INTERNACIONALES",
    "OFICINA DE COMUNICACION E IMAGEN INSTITUCIONAL (OCEII)",
    "RADIO UNIVERSITARIA - CABINA"
  ],
  "VICERRECTORADO ACADEMICO (VRACAD)": [
    "SECRETARIA VRACAD",
    "COMISION PERMANENTE",
    "OFICINA DE REGISTROS ACADEMICOS",
    "DIRECCION DE ADMISION",
    "DIRECCION DE SERVICIOS ACADEMICOS (DSA)",
    "UNIDAD DEL SISTEMA DE BIBLIOTECAS / BIBLIOTECA CENTRAL",
    "CENTRO DE IDIOMAS",
    "DIRECCION DE RESPONSABILIDAD SOCIAL UNIVERSITARIA (DRSU)",
    "UNIDAD DE PRODUCCION Y SERVICIOS ACADEMICOS (IMPRESIONES)",
    "DIRECCION DE BIENESTAR UNIVERSITARIO (DBU)",
    "UNIDAD DE SERVICIOS SOCIALES",
    "UNIDAD DE RECREACION Y DEPORTE DE ALTA COMPETENCIA",
    "SERVICIO MEDICO",
    "COMEDOR UNIVERSITARIO",
    "CENTRO PRE UNIVERSITARIO (CPU)"
  ],
  "VICERRECTORADO DE INVESTIGACION (VRIN)": [
    "SECRETARIA VRIN",
    "OFICINA DE PROYECCION SOCIAL Y EXTENSION UNIVERSITARIA",
    "DIRECCION DE PRODUCCION DE BIENES Y SERVICIOS",
    "DIRECCION DE INCUBADORA DE EMPRESAS",
    "DIRECCION DE INNOVACION Y TRANSFERENCIA TECNOLOGICA",
    "INSTITUTO DE INVESTIGACION",
    "UNIDAD DE EDITORIAL UNIVERSITARIA"
  ],
  "ESCUELA DE POSGRADO (EPG)": [
    "DIRECCION EPG",
    "SECRETARIA",
    "SECRETARIA DIRECCION DE ESCUELA",
    "CONTABILIDAD (EPG)",
    "SOPORTE Y LABORATORIO DE COMPUTO"
  ],
  "FACEAC": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "RECAUDACION", "CONTABILIDAD",
    "OFICINA DE ASUNTOS PEDAGOGICOS", "OFICINA DE ACREDITACION", "ALMACEN", "GRADOS Y TITULOS",
    "DEPARTAMENTOS ACADEMICOS", "BIBLIOTECA ESPECIALIZADA", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)", "CENTRO DE COMPUTO"
  ],
  "FACFYM": [
    "SECRETARIA DE DECANATO", "DIRECCION DE ESCUELA", "INVESTIGACION", "ASUNTOS PEDAGOGICOS",
    "DEPARTAMENTOS ACADEMICOS", "LABORATORIO DE COMPUTACION - SOPORTE TECNICO", "UNIDAD DE CONTROL DE PERSONAL",
    "LABORATORIO DE FISICA", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD (FACFYM)", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FACHSE": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "OFICINA DE INVESTIGACION", "DIRECCION DE ESCUELA - CIENCIAS DE LA COMUNICACION", "DIRECCION DE ESCUELA - EDUCACION",
    "DEPARTAMENTOS ACADEMICOS", "MESA DE PARTES", "BIBLIOTECA ESPECIALIZADA", "SOPORTE INFORMATICO", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FAG": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "JEFATURA DE ADMINISTRACION", "CONTABILIDAD",
    "OFICINA DE ASUNTOS PEDAGOGICOS", "DIRECCION DE ESCUELA PROFESIONAL", "GRADOS Y TITULOS",
    "BIBLIOTECA ESPECIALIZADA", "LABORATORIO DE SUELOS", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FCCBB": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "DIRECCION DE ESCUELA PROFESIONAL", "DEPARTAMENTOS ACADEMICOS / PROYECCION SOCIAL", "UNIDAD DE CONTABILIDAD (FCCBB)",
    "UNIDAD DE INVESTIGACION", "SOPORTE TECNICO", "MUSEO", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)",
    "LABORATORIO DE MICROBIOLOGIA", "LAB DE PESQUERIA A", "LAB DE PESQUERIA B", "LABORATORIO ECOLOGIA",
    "LABORATORIO BIOQUIMICA", "LAB DE BROMATOLOGIA", "LAB BIOLOGIA MOLECULAR", "LABORATORIO DE PARASITOLOGIA",
    "LABORATORIO DE ANALISIS CLINICO", "LAB DE ZOOLOGIA", "SALA DE MICROSCOPIA ESPECIALIZADA 1", "CENTRO DE COMPUTO"
  ],
  "FDCP": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "DEPARTAMENTO ACADEMICO DE DERECHO PUBLICO", "DEPARTAMENTO ACADEMICO DE DERECHO PRIVADO",
    "PROGRAMA DE TITULACION", "DIRECCION DE ESCUELA", "BIBLIOTECA", "MESA DE PARTES", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FE": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "SECCION DE POSTGRADO", "DEPARTAMENTO ACADEMICO", "CENTRO DE INVESTIGACION", "JEFATURA DE ADMINISTRACION",
    "SOPORTE DE COMPUTO", "CENTRO DE EXTENSION Y PROYECCION SOCIAL", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FIA": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "DIRECCION DE ESCUELA", "DEPARTAMENTO ACADEMICO", "LABORATORIO DE RECURSOS HIDRICOS",
    "CENTRO DE INVESTIGACION", "BIBLIOTECA ESPECIALIZADA", "SOPORTE INFORMATICO", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FICSA": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD", "OFICINA DE RELACIONES PUBLICAS",
    "OFICINA DE ASUNTOS PEDAGOGICOS", "DIRECCION DE ESC. PROFESIONAL - ING. DE SISTEMAS",
    "DIRECCION DE ESCUELA PROFESIONAL - ARQUITECTURA", "DIRECCION DE ESCUELA PROFESIONAL - ING. CIVIL",
    "SOPORTE INFORMATICO", "ALMACEN", "MESA DE PARTES",
    "GRUPO DE INVESTIGACION EN CIENCIA DE DATOS, INTELIGENCIA ARTIFICIAL Y CIBERSEGURIDAD (GICDIAC)",
    "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FIME": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "DEPARTAMENTO ACADEMICO", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "DIRECCION DE ESCUELA", "SECRETARIA DE DOCENTE", "SOPORTE INFORMATICO", "PROGRAMA DE TITULACION",
    "RECAUDACION", "BIBLIOTECA ESPECIALIZADA", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FIQUIA": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD", "ASUNTOS PEDAGOGICOS",
    "CENTRO DE INVESTIGACION", "SOPORTE INFORMATICO", "DIRECCION DE ESCUELA DE INDUSTRIAS ALIMENTARIAS",
    "DIRECCION DE ESCUELA DE INGENIERIA QUIMICA", "DEPARTAMENTO ACADEMICO DE QUIMICA",
    "SALA DE LECTURA", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FIZ": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "DIRECCION DE ESCUELA PROFESIONAL", "DEPARTAMENTO ACADEMICO", "INVESTIGACION PECUARIA",
    "BIBLIOTECA ESPECIALIZADA", "SOPORTE INFORMATICO", "SALA DE LECTURA", "SALA DE LECTURA PREFERENCIAL",
    "GESTION ACADEMICA", "DECANATO", "MESA DE PARTES", "UNIDAD DE INVESTIGACION", "UNIDAD DE POSTGRADO",
    "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FMH": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD (FMH)", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "DIRECCION DE ESCUELA PROFESIONAL", "DEPARTAMENTO ACADEMICO", "INVESTIGACION", "MESA DE PARTES",
    "BIBLIOTECA ESPECIALIZADA", "SOPORTE INFORMATICO", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ],
  "FMV": [
    "SECRETARIA DE DECANATO", "SECRETARIA DE ADMINISTRACION", "CONTABILIDAD (FMV)", "OFICINA DE ASUNTOS PEDAGOGICOS",
    "DIRECCION DE ESCUELA PROFESIONAL", "DEPARTAMENTO ACADEMICO", "INVESTIGACION", "MESA DE PARTES",
    "UNIDAD DE POSTGRADO", "CLINICA VETERINARIA", "RESPONSABILIDAD SOCIAL UNIVERSITARIA (RSU)"
  ]
};

let learnedDirectory = JSON.parse(localStorage.getItem("unprg_learned_dir_v10") || "{}");

function getMergedDirectory() {
  const merged = {};
  Object.keys(BASE_UNPRG_DIRECTORY).forEach(k => {
    merged[k] = new Set(BASE_UNPRG_DIRECTORY[k]);
  });
  Object.keys(learnedDirectory).forEach(k => {
    if (!merged[k]) merged[k] = new Set();
    (learnedDirectory[k] || []).forEach(area => merged[k].add(area));
  });
  cloudRecords.forEach(r => {
    const f = String(r.facultad || "").trim().toUpperCase();
    const a = String(r.area || "").trim().toUpperCase();
    if (f) {
      if (!merged[f]) merged[f] = new Set();
      if (a) merged[f].add(a);
    }
  });
  return merged;
}

function learnLocation(facultad, area) {
  if (!facultad || !area) return;
  if (!learnedDirectory[facultad]) learnedDirectory[facultad] = [];
  if (!learnedDirectory[facultad].includes(area)) {
    learnedDirectory[facultad].push(area);
    localStorage.setItem("unprg_learned_dir_v10", JSON.stringify(learnedDirectory));
    refreshDirectoryDatalists();
  }
}

const COMMON_MODELS = {
  "CPU": [
    "PRODESK 600 G2 SFF",
    "ELITEDESK 800 G2 SFF",
    "PRODESK 600 G4 SFF",
    "PRODESK 400 G7 SFF",
    "PRO SFF 400 G9",
    "ELITE SFF 800 G9",
    "OPTIPLEX 7040/7050 SFF (D11S)",
    "PRO MAX SLIM (FCS1250)"
  ],
  "MONITOR": [
    "PRODISPLAY P17A",
    "V241P",
    "P223",
    "ELITEDISPLAY E233",
    "V214A",
    "P24 G4",
    "P24 G5 FHD (HSD-0131-K)",
    "SERIES 5 PRO 527PU",
    "THINKVISION E24-28",
    "THINKVISION E24-29",
    "C24-40",
    "S24D400GAL"
  ],
  "TECLADO": [
    "KU-1469",
    "KBAR211",
    "HP 125 (TPA-P001K / TPA-D005K)",
    "HP 225 (TPA-L001K)",
    "320K (HSA-C001K)",
    "TPA-D002K",
    "KB216 (KB216T)"
  ],
  "UPS": [
    "UPS AUR-650-LCD-USB",
    "UPS AUR-1000-LCD-USB"
  ],
  "ESTABILIZADOR": [
    "ESTABILIZADOR FXE-10",
    "ESTABILIZADOR FES10"
  ],
  "IMPRESORA": [
    "ECOTANK L350",
    "ECOTANK L355",
    "ECOTANK L555",
    "ECOTANK M105",
    "ECOTANK L575",
    "ECOTANK L3250",
    "ECOTANK L5590",
    "ECOTANK L14150",
    "WORKFORCE PRO WF-5890",
    "WORKFORCE PRO WF-C5891",
    "WORKFORCE PRO EM-C8100",
    "MX826",
    "MP 2555",
    "SMART TANK 530",
    "DCP-T820DW"
  ],
  "ESCANER": ["FI-8950"],
  "PROYECTOR": ["BL 695WI+", "BRIGHTLINK 485WI+", "BL 475 WI+"],
  "LAPTOP": ["THINKPAD L14 GEN1", "LATITUDE 3510", "PROBOOK 650 G3"],
  "PANTALLA INTERACTIVA": ["SMART BOARD", "SAMSUNG FLIP", "VIEWSONIC VIEWBOARD"]
};

const INITIAL_PATRIMONIALS = new Set([
  "01862-25","07649-25","02450-25","01688-25","07546-25","02095-25","05903-25","01161-24","01601-24","00155-25","07593-25",
  "05928-25","01214-24","01544-24","07585-25","05858-25","00538-25","78095-18","78661-18","07580-25","78662-18","63246-12",
  "05592-25","01167-24","01594-24","07678-25","78890-18","01694-24","05870-25","00537-25","61932-12","65655-13","50784-08",
  "01832-25","02186-25","07675-25","01072-23","78787-18","05577-25","78352-18","01176-21","78136-18","78351-18","69911-15",
  "01182-21","01123-21","07180-25","78260-18","79443-18","76024-28","78259-18","07274-25","79055-18","01178-21","76367-18",
  "07204-25","01206-21","65598-13","80274-19","78283-18","07308-25","01210-21","01195-21","01188-21","05323-25","00454-25",
  "07181-25","01196-21","74779-17","07162-25","74778-17","74780-17","78378-18","07172-25","78204-18","78377-18","82422-19",
  "06128-25","82425-19","82423-19","82424-19","06149-25","82426-19","82421-19","01166-21","69912-15","64644-13","82701-19",
  "82420-19","00271-20","00439-20","01198-21","78319-18","05966-25","78186-18","00451-25","01216-23","01042-23","08164-25",
  "04975-25","71237-16","69914-15","71706-16","01108-23","01028-23","07524-25","78042-18","79092-18","07145-25","01113-23",
  "01026-23","01252-23","06908-25","78039-18","79026-18","01731-24","03109-25","01112-23","01331-23","07095-25","01111-23",
  "01021-23","06055-25","00410-22","67218-14","01110-23","01030-23","7142-25","01677-24","06795-25","68215-14","01106-23",
  "01024-23","07548-25","01105-23","01023-23","06956-25","01107-23","01027-23","07094-25","00528-25","74798-17","01109-23",
  "01025-23","07340-25","01115-23","01029-23","07389-25","01202-21","01184-21","01201-21","07399-25","65581-13","66055-13",
  "65491-13","69605-14","69397-14","69588-14","59316-11","69587-14","69403-14","69604-14","69593-14","80242-19","69608-14",
  "49817-08","69392-14","69586-14","60169-11","49148-08","78372-18","78185-18","54117-09","78302-18","78148-18","78301-18",
  "82427-19","01204-21","01190-21","01203-21","07192-25","06561-25","79614-18","74993-17","78274-18","78167-18","78273-18",
  "49074-08","02089-25","01878-25","07568-25","01837-25","02209-25","07567-25","00527-25","05896-25","01215-24","01596-24",
  "00196-24","01162-24","01600-24","005396-25","05897-25","07619-25","78116-18","78813-18","78814-18","07645-25","01218-24",
  "01431-24","06959-25","01220-28","01595-24","07658-25","00741-25","05868-25","69404-14","65461-13","69589-14","07329-25",
  "01181-21","01205-21","06796-25","01194-21","82225-19","77972-18","01209-21","05907-25","78284-18","64643-13","07669-25",
  "01867-25","02092-25","07583-25","01693-25","02449-25","06926-25","63243-12","07618-25","01946-25","02231-25","07660-25",
  "01796-25","02091-25","05606-25","61883-12","63245-12","07624-25","01834-25","02203-25","07670-25","01835-25","02204-25",
  "07671-25","78133-18","78887-18","78888-18","80108-19","79593-18","07674-25","01830-25","02170-25","00535-25","05878-25",
  "63244-12","05874-25","01221-24","01597-24","07694-25","01831-25","02171-25","05599-25","80126-19","80107-19","05590-25",
  "01183-21","07118-25","01215-21","79624-18","01216-21","81408-18","80289-19","78788-18","07103-25","71703-16","80106-19",
  "05595-25","01179-21","01211-21","06883-25","80105-19","05594-25","01934-25","02129-25","0768-25","03572-25","07700-25",
  "03695-25","04478-25","07710-25","03793-25","04246-25","07409-25","03795-25","04486-25","07696-25","03575-25","04511-25",
  "07424-25","03621-25","04528-25","07714-25","03694-25","04086-25","07699-25","03574-25","04342-25","07683-25","03696-25",
  "04481-25","07716-25","79449-18","01187-21","01197-21","49266-08","78376-18","72310-17","03626-25","04507-25","7695-25",
  "03758-25","04503-25","07412-25","03625-25","04489-25","07729-25","03693-25","04494-25","07715-25","03552-25","04501-25",
  "07719-25","03554-25","04512-25","07703-25","03816-25","04496-25","05600-25","74998-17"
]);

// BASE MAESTRA CON RANGO EXACTO (minLen - maxLen) PARA RESTRINGIR DÍGITOS AL ESCRIBIR
const SERIES_PATTERNS = [
  // 1. CPU / SFF
  {
    prefixes: ["USH709", "USH"],
    suggestPrefixes: ["USH709"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "USH709 + [4 car.] (Ej. L03P) — Exactamente 10 caracteres.",
    equipo: "CPU", marca: "HP", models: ["PRODESK 600 G2 SFF"]
  },
  {
    prefixes: ["MXL636", "MXL637", "MXL639", "MXL63"],
    suggestPrefixes: ["MXL6371", "MXL6392", "MXL636"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "MXL6371 + [3 car.] o MXL6392 + [3 car.] — Exactamente 10 caracteres.",
    equipo: "CPU", marca: "HP", models: ["ELITEDESK 800 G2 SFF"]
  },
  {
    prefixes: ["MXL835", "MXL930", "MXL935", "MXL936", "MXL83", "MXL93", "MXL8", "MXL9"],
    suggestPrefixes: ["MXL8351", "MXL9353", "MXL930", "MXL936"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "MXL8351 + [3 car.] (ej. Q5G, R3H) o MXL9353 + [3 car.] — Exactamente 10 caracteres.",
    equipo: "CPU", marca: "HP", models: ["PRODESK 600 G4 SFF"]
  },
  {
    prefixes: ["1CZ221", "1CZ22", "1CZ"],
    suggestPrefixes: ["1CZ22104"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "1CZ22104 + [2 car.] (ej. BJ, J5, K5, TT) — Exactamente 10 caracteres.",
    equipo: "CPU", marca: "HP", models: ["PRODESK 400 G7 SFF"]
  },
  {
    prefixes: ["4CE315", "4CE323", "4CE324", "4CE343", "4CE504", "4CE508", "4CE513", "4CE526", "4CE"],
    suggestPrefixes: ["4CE323D", "4CE513BW", "4CE526D2", "4CE343", "4CE504", "4CE508"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "4CE323D + [3 car.] | 4CE513BW + [2 car.] | 4CE526D2 + [2 car.] — Exactamente 10 car.",
    equipo: "CPU", marca: "HP", models: ["PRO SFF 400 G9"]
  },
  {
    prefixes: ["MXL439", "MXL441", "MXL4"],
    suggestPrefixes: ["MXL4394", "MXL4413"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "MXL4394 + [3 car.] o MXL4413 + [3 car.] — Exactamente 10 caracteres.",
    equipo: "CPU", marca: "HP", models: ["ELITE SFF 800 G9"]
  },
  {
    prefixes: ["1W6M"],
    suggestPrefixes: ["1W6MXG2"],
    minLen: 7, maxLen: 7,
    expectedLen: "7 car.",
    templateHint: "1W6MXG2 (único) — Exactamente 7 caracteres.",
    equipo: "CPU", marca: "DELL", models: ["OPTIPLEX 7040/7050 SFF (D11S)"]
  },
  {
    prefixes: ["MJ01", "WJ01"],
    suggestPrefixes: ["MJ01A", "WJ01A"],
    minLen: 8, maxLen: 8,
    expectedLen: "8 car.",
    templateHint: "MJ01A + [3 car.] — Exactamente 8 caracteres.",
    equipo: "CPU", marca: "LENOVO", models: ["THINKCENTRE M73"]
  },

  // 2. MONITORES
  {
    prefixes: ["3CQ534", "3CQ53"],
    suggestPrefixes: ["3CQ5340KGS"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "3CQ5340KGS — Exactamente 10 caracteres.",
    equipo: "MONITOR", marca: "HP", models: ["PRODISPLAY P17A"]
  },
  {
    prefixes: ["3CQ603", "3CQ607", "3CQ60"],
    suggestPrefixes: ["3CQ60702", "3CQ60326NM"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "3CQ60702 + [2 car.] (ej. QF, QR, RF) — Exactamente 10 caracteres.",
    equipo: "MONITOR", marca: "HP", models: ["V241P"]
  },
  {
    prefixes: ["CNK805", "CNK"],
    suggestPrefixes: ["CNK805098S"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "CNK805098S — Exactamente 10 caracteres.",
    equipo: "MONITOR", marca: "HP", models: ["P223"]
  },
  {
    prefixes: ["3CQ8261", "3CQB261", "3CQ826", "3CQ8"],
    suggestPrefixes: ["3CQ8261K"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "3CQ8261K + [2 car.] (ej. RB, S7, VC, VL) — Exactamente 10 caracteres.",
    equipo: "MONITOR", marca: "HP", models: ["ELITEDISPLAY E233"]
  },
  {
    prefixes: ["CNC822", "CNC837", "CNC8"],
    suggestPrefixes: ["CNC83718", "CNC83719", "CNC8222CWF"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "CNC83718 + [2 car.] o CNC83719 + [2 car.] — Exactamente 10 caracteres.",
    equipo: "MONITOR", marca: "HP", models: ["V214A"]
  },
  {
    prefixes: ["3CM226"],
    suggestPrefixes: ["3CM2262PZ"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "3CM2262PZ + [1 car.] (ej. 4, 8, C) — Exactamente 10 caracteres.",
    equipo: "MONITOR", marca: "HP", models: ["P24 G4"]
  },
  {
    prefixes: ["3CM246", "3CM314", "3CM321", "3CM333", "3CM"],
    suggestPrefixes: ["3CM2460J", "3CM32114", "3CM3141K73"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "3CM2460J + [2 car.] (2022) o 3CM32114 + [2 car.] (2023) — Exactamente 10 car.",
    equipo: "MONITOR", marca: "HP", models: ["P24 G5 FHD (HSD-0131-K)"]
  },
  {
    prefixes: ["CNC450", "CNC451", "CNC502", "CNC45", "CNC50"],
    suggestPrefixes: ["CNC45002", "CNC4510P", "CNC50222", "CNC50223"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "CNC45002 / CNC4510P / CNC50222 / CNC50223 + [2 car.] — Exactamente 10 car.",
    equipo: "MONITOR", marca: "HP", models: ["SERIES 5 PRO 527PU"]
  },
  {
    prefixes: ["1C63D0MAR3LAVVM6", "1C63D", "1C63"],
    suggestPrefixes: ["1C63D0MAR3LAVVM6"],
    minLen: 20, maxLen: 20,
    expectedLen: "20 car.",
    templateHint: "1C63D0MAR3LAVVM6 + [4 núm.] (ej. 1400) — Exactamente 20 caracteres.",
    equipo: "MONITOR", marca: "LENOVO", models: ["THINKVISION E24-28"]
  },
  {
    prefixes: ["1S63D0MAR3LAVVM6", "1S63D", "1S63"],
    suggestPrefixes: ["1S63D0MAR3LAVVM6"],
    minLen: 20, maxLen: 20,
    expectedLen: "20 car.",
    templateHint: "1S63D0MAR3LAVVM6 + [4 núm.] (ej. 1351, 1635) — Exactamente 20 caracteres.",
    equipo: "MONITOR", marca: "LENOVO", models: ["THINKVISION E24-29"]
  },
  {
    prefixes: ["V9-0DW1", "V9-0DW2", "V9-0DW", "V9-", "Y9-", "63DCKAR"],
    suggestPrefixes: ["V9-0DW1", "V9-0DW2"],
    minLen: 9, maxLen: 9,
    expectedLen: "9 car.",
    templateHint: "V9-0DW1 + [2 car.] o V9-0DW2 + [2 car.] — Exactamente 9 caracteres.",
    equipo: "MONITOR", marca: "LENOVO", models: ["C24-40"]
  },
  {
    prefixes: ["0WUXHNAY3", "0WUXHNAY4", "0WUXHNAY5", "0WUXHNAY6", "0WUX", "OWUX"],
    suggestPrefixes: ["0WUXHNAY400", "0WUXHNAY500", "0WUXHNAY600", "0WUXHNAY601", "0WUXHNAY3"],
    minLen: 15, maxLen: 15,
    expectedLen: "15 car.",
    templateHint: "0WUXHNAY + [3 díg. lote] + [4 car.] (3 núm. + 1 letra) — Exactamente 15 car.",
    equipo: "MONITOR", marca: "SAMSUNG", models: ["S24D400GAL"]
  },

  // 3. TECLADOS
  {
    prefixes: ["BEXJL0B5YB26", "BEXJL0B5YB28", "BEXJL0BTJC30", "BEXJL0BTJC40", "BEXJL0BTJC52", "BEXJL0BGA38", "BEXJL0B", "BEXJ", "BECJ"],
    suggestPrefixes: ["BEXJL0B5YB26", "BEXJL0B5YB28", "BEXJL0BTJC52", "BEXJL0BTJC30", "BEXJL0BTJC40"],
    minLen: 13, maxLen: 14,
    expectedLen: "13-14 car.",
    templateHint: "BEXJL0B5YB26 / BEXJL0B5YB28 / BEXJL0BTJC52 + [2 car.] — 13 a 14 caracteres.",
    equipo: "TECLADO", marca: "HP", models: ["KU-1469"]
  },
  {
    prefixes: ["BEXJL0ALA361", "BXJL0ALA33", "BEXHP0ALA39", "BEXJL0ALA", "BXJL0ALA", "BEXHP0ALA"],
    suggestPrefixes: ["BEXJL0ALA361", "BXJL0ALA33", "BEXHP0ALA39"],
    minLen: 13, maxLen: 14,
    expectedLen: "13-14 car.",
    templateHint: "BEXJL0ALA361 + [2 núm.] — 13 a 14 caracteres.",
    equipo: "TECLADO", marca: "HP", models: ["KBAR211"]
  },
  {
    prefixes: ["9CP212Q", "9CP406NY", "9CP410PH", "9CP410PQ", "9CP416P", "9CT5170D", "9CP", "9CT5"],
    suggestPrefixes: ["9CP410PH", "9CT5170D", "9CP410PQ"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "9CP410PH / 9CT5170D + [2 car.] — Exactamente 10 caracteres.",
    equipo: "TECLADO", marca: "HP", models: ["HP 125 (TPA-P001K / TPA-D005K)"]
  },
  {
    prefixes: ["BKTAR0CCPI4A", "BKTAR0CCPK05", "BKTAR0CCPK06", "BKTAR0CCPI49", "BKTAR"],
    suggestPrefixes: ["BKTAR0CCPK05", "BKTAR0CCPK06", "BKTAR0CCPI49"],
    minLen: 14, maxLen: 14,
    expectedLen: "14 car.",
    templateHint: "BKTAR0CCPK05 / BKTAR0CCPK06 + [2 car.] — Exactamente 14 caracteres.",
    equipo: "TECLADO", marca: "HP", models: ["HP 125 / HP 225"]
  },
  {
    prefixes: ["7CL317", "7CL3", "7CL"],
    suggestPrefixes: ["7CL317006U"],
    minLen: 9, maxLen: 10,
    expectedLen: "9-10 car.",
    templateHint: "7CL317006U — 9 a 10 caracteres.",
    equipo: "TECLADO", marca: "HP", models: ["320K (HSA-C001K)"]
  },
  {
    prefixes: ["9CT310", "9CT3"],
    suggestPrefixes: ["9CT31004C7"],
    minLen: 9, maxLen: 10,
    expectedLen: "9-10 car.",
    templateHint: "9CT31004C7 — 9 a 10 caracteres.",
    equipo: "TECLADO", marca: "HP", models: ["TPA-D002K"]
  },
  {
    prefixes: ["55F01", "55F04", "55S06"],
    suggestPrefixes: ["55F04", "55F01", "55S06"],
    suffixAnchor: "A00",
    minLen: 11, maxLen: 13,
    expectedLen: "11 o 13 car.",
    templateHint: "Doble anclaje: 55F04 + [3 car.] + A00 (ej. 55F04LAAA00) — 11 o 13 car.",
    equipo: "TECLADO", marca: "DELL", models: ["KB216 (KB216T)"]
  },

  // 4. UPS Y ESTABILIZADORES
  {
    prefixes: ["EL4325100", "EL4325200", "EL432", "EL43"],
    suggestPrefixes: ["EL4325100", "EL4325200"],
    minLen: 12, maxLen: 12,
    expectedLen: "12 car.",
    templateHint: "EL4325100 + [3 núm.] o EL4325200 + [3 núm.] — Exactamente 12 caracteres.",
    equipo: "UPS", marca: "@FASE", models: ["UPS AUR-650-LCD-USB"]
  },
  {
    prefixes: ["EL6324B0", "EL632510", "EL632520", "EL632", "EL63"],
    suggestPrefixes: ["EL6324B0", "EL632510", "EL632520"],
    minLen: 12, maxLen: 12,
    expectedLen: "12 car.",
    templateHint: "EL6324B0 / EL632510 / EL632520 + [4 núm.] — Exactamente 12 caracteres.",
    equipo: "UPS", marca: "@FASE", models: ["UPS AUR-1000-LCD-USB"]
  },
  {
    prefixes: ["2208"],
    suggestPrefixes: ["2208"],
    minLen: 8, maxLen: 8,
    expectedLen: "8 car.",
    templateHint: "2208 + [4 núm.] (ej. 22087400) — Exactamente 8 caracteres.",
    equipo: "ESTABILIZADOR", marca: "@FASE", models: ["ESTABILIZADOR FXE-10"]
  },
  {
    prefixes: ["1305"],
    suggestPrefixes: ["1305"],
    minLen: 8, maxLen: 8,
    expectedLen: "8 car.",
    templateHint: "1305 + [4 núm.] (ej. 13050002, 13051464) — Exactamente 8 caracteres.",
    equipo: "ESTABILIZADOR", marca: "@FASE", models: ["ESTABILIZADOR FES10"]
  },

  // 5. IMPRESORAS Y ESCÁNERES
  {
    prefixes: ["Q8DK01", "Q8DK"],
    suggestPrefixes: ["Q8DK01"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "Q8DK01 + [4 núm.] (ej. 0739, 1204) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L350"]
  },
  {
    prefixes: ["S42K20", "S42K"],
    suggestPrefixes: ["S42K20"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "S42K20 + [4 núm.] (ej. 1488) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L355"]
  },
  {
    prefixes: ["S4XY03", "S4XY"],
    suggestPrefixes: ["S4XY03"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "S4XY03 + [4 núm.] (ej. 4428) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L555"]
  },
  {
    prefixes: ["S2SY00", "S2SY"],
    suggestPrefixes: ["S2SY00"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "S2SY00 + [4 núm.] (ej. 5436) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK M105"]
  },
  {
    prefixes: ["W9AY1", "W9AY"],
    suggestPrefixes: ["W9AY1"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "W9AY1 + [5 núm.] (ej. 11133, 39642) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L575"]
  },
  {
    prefixes: ["XAH351", "XAH3"],
    suggestPrefixes: ["XAH351"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "XAH351 + [4 núm.] (ej. 2191) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L3250"]
  },
  {
    prefixes: ["XBBX02", "XBBX04", "XBBX0", "XBBX"],
    suggestPrefixes: ["XBBX02", "XBBX04"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "XBBX0 + [5 núm.] (ej. XBBX025873) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L5590"]
  },
  {
    prefixes: ["X6QL02", "X6QL03", "X6QL"],
    suggestPrefixes: ["X6QL03", "X6QL02"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "X6QL03 + [4 núm.] (ej. 9271, 0612, 1946) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L14150"]
  },
  {
    prefixes: ["XBJZ043", "XBJZ04", "XBJZ"],
    suggestPrefixes: ["XBJZ043"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "XBJZ043 + [3 núm.] (ej. 795, 800) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["WORKFORCE PRO WF-5890"]
  },
  {
    prefixes: ["XCRC00", "XCRC01", "XCRC"],
    suggestPrefixes: ["XCRC00"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "XCRC00 + [4 núm.] (ej. 0310, 0717, 1060) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["WORKFORCE PRO WF-C5891"]
  },
  {
    prefixes: ["X6VD0019", "X6VD00", "XCVD00", "X6VD", "XCVD"],
    suggestPrefixes: ["X6VD0019", "XCVD00"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "X6VD0019 + [2 núm.] o XCVD00 + [4 núm.] — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "EPSON", models: ["WORKFORCE PRO EM-C8100"]
  },
  {
    prefixes: ["7465243222", "7465225", "7465241", "7465243", "74652"],
    suggestPrefixes: ["7465243222", "7465225", "7465241"],
    minLen: 12, maxLen: 13,
    expectedLen: "12-13 car.",
    templateHint: "7465243222 + [3 car.] (ej. HP7, LGR, LHF) — 12 a 13 caracteres.",
    equipo: "IMPRESORA", marca: "LEXMARK", models: ["MX826"]
  },
  {
    prefixes: ["C398P3", "C398"],
    suggestPrefixes: ["C398P3"],
    minLen: 11, maxLen: 11,
    expectedLen: "11 car.",
    templateHint: "C398P3 + [5 núm.] (ej. 00615) — Exactamente 11 caracteres.",
    equipo: "IMPRESORA", marca: "RICOH", models: ["MP 2555"]
  },
  {
    prefixes: ["CLAC00", "CLAC"],
    suggestPrefixes: ["CLAC00"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "CLAC00 + [4 núm.] (ej. 1171) — Exactamente 10 caracteres.",
    equipo: "ESCANER", marca: "RICOH", models: ["FI-8950"]
  },
  {
    prefixes: ["CN1CQ4", "CN1CQ"],
    suggestPrefixes: ["CN1CQ4"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "CN1CQ4 + [4 car.] (ej. S27N) — Exactamente 10 caracteres.",
    equipo: "IMPRESORA", marca: "HP", models: ["SMART TANK 530"]
  },
  {
    prefixes: ["U66055J1H", "U66055"],
    suggestPrefixes: ["U66055J1H"],
    minLen: 15, maxLen: 15,
    expectedLen: "15 car.",
    templateHint: "U66055J1H + [6 núm.] (ej. 376436) — Exactamente 15 caracteres.",
    equipo: "IMPRESORA", marca: "BROTHER", models: ["DCP-T820DW"]
  },
  {
    prefixes: ["X28E00", "X28E"],
    suggestPrefixes: ["X28E00"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "X28E00 + [4 núm.] — Exactamente 10 caracteres.",
    equipo: "PROYECTOR", marca: "EPSON", models: ["BL 695WI+"]
  },
  {
    prefixes: ["QTUF45", "QTUF"],
    suggestPrefixes: ["QTUF45"],
    minLen: 10, maxLen: 10,
    expectedLen: "10 car.",
    templateHint: "QTUF45 + [4 núm.] — Exactamente 10 caracteres.",
    equipo: "PROYECTOR", marca: "EPSON", models: ["BRIGHTLINK 485WI+"]
  }
];

const DELL_PROMAX_SUFFIXES = ["54D4", "74D4", "44D4", "34D4", "34DA", "54T4"];

const MODEL_SERIAL_LENGTHS = {
  "PRODESK 600 G2 SFF": { min: 10, max: 10, label: "10 car. (USH709 + 4 car.)" },
  "ELITEDESK 800 G2 SFF": { min: 10, max: 10, label: "10 car. (MXL6371/6392 + 3 car.)" },
  "PRODESK 600 G4 SFF": { min: 10, max: 10, label: "10 car. (MXL8351/9353 + 3 car.)" },
  "PRODESK 400 G7 SFF": { min: 10, max: 10, label: "10 car. (1CZ22104 + 2 car.)" },
  "PRO SFF 400 G9": { min: 10, max: 10, label: "10 car. (4CE513BW/526D2 + 2 car.)" },
  "ELITE SFF 800 G9": { min: 10, max: 10, label: "10 car. (MXL4394/4413 + 3 car.)" },
  "OPTIPLEX 7040/7050 SFF (D11S)": { min: 7, max: 7, label: "7 car. (1W6MXG2)" },
  "PRO MAX SLIM (FCS1250)": { min: 7, max: 7, label: "7 car. ([3 car.] + 54D4/74D4/44D4)" },
  "PRODISPLAY P17A": { min: 10, max: 10, label: "10 car. (3CQ5340KGS)" },
  "V241P": { min: 10, max: 10, label: "10 car. (3CQ60702 + 2 car.)" },
  "P223": { min: 10, max: 10, label: "10 car. (CNK805098S)" },
  "ELITEDISPLAY E233": { min: 10, max: 10, label: "10 car. (3CQ8261K + 2 car.)" },
  "V214A": { min: 10, max: 10, label: "10 car. (CNC83718/19 + 2 car.)" },
  "P24 G4": { min: 10, max: 10, label: "10 car. (3CM2262PZ + 1 car.)" },
  "P24 G5 FHD (HSD-0131-K)": { min: 10, max: 10, label: "10 car. (3CM2460J/32114 + 2 car.)" },
  "SERIES 5 PRO 527PU": { min: 10, max: 10, label: "10 car. (CNC45002/50222 + 2 car.)" },
  "THINKVISION E24-28": { min: 20, max: 20, label: "20 car. (1C63D0MAR3LAVVM6 + 4 núm.)" },
  "THINKVISION E24-29": { min: 20, max: 20, label: "20 car. (1S63D0MAR3LAVVM6 + 4 núm.)" },
  "C24-40": { min: 9, max: 9, label: "9 car. (V9-0DW1/2 + 2 car.)" },
  "S24D400GAL": { min: 15, max: 15, label: "15 car. (0WUXHNAY400/500/600 + 4 car.)" },
  "KU-1469": { min: 13, max: 14, label: "13-14 car. (BEXJL0B5YB26 + 2 car.)" },
  "KBAR211": { min: 13, max: 14, label: "13-14 car. (BEXJL0ALA361 + 2 núm.)" },
  "HP 125 (TPA-P001K / TPA-D005K)": { min: 10, max: 14, label: "10 o 14 car. (9CP410PH / BKTAR0CCPK05 + 2)" },
  "HP 225 (TPA-L001K)": { min: 14, max: 14, label: "14 car. (BKTAR0CCPK05/06 + 2 car.)" },
  "320K (HSA-C001K)": { min: 9, max: 10, label: "9-10 car. (7CL317006U)" },
  "TPA-D002K": { min: 9, max: 10, label: "9-10 car. (9CT31004C7)" },
  "KB216 (KB216T)": { min: 11, max: 13, label: "11 o 13 car. (55F04 + [3 car.] + A00)" },
  "UPS AUR-650-LCD-USB": { min: 12, max: 12, label: "12 car. (EL4325100/200 + 3 núm.)" },
  "UPS AUR-1000-LCD-USB": { min: 12, max: 12, label: "12 car. (EL6324B0/510/520 + 4 núm.)" },
  "ESTABILIZADOR FXE-10": { min: 8, max: 8, label: "8 car. (2208 + 4 núm.)" },
  "ESTABILIZADOR FES10": { min: 8, max: 8, label: "8 car. (1305 + 4 núm.)" },
  "ECOTANK L350": { min: 10, max: 10, label: "10 car. (Q8DK01 + 4 núm.)" },
  "ECOTANK L355": { min: 10, max: 10, label: "10 car. (S42K20 + 4 núm.)" },
  "ECOTANK L555": { min: 10, max: 10, label: "10 car. (S4XY03 + 4 núm.)" },
  "ECOTANK M105": { min: 10, max: 10, label: "10 car. (S2SY00 + 4 núm.)" },
  "ECOTANK L575": { min: 10, max: 10, label: "10 car. (W9AY1 + 5 núm.)" },
  "ECOTANK L3250": { min: 10, max: 10, label: "10 car. (XAH351 + 4 núm.)" },
  "ECOTANK L5590": { min: 10, max: 10, label: "10 car. (XBBX0 + 5 núm.)" },
  "ECOTANK L14150": { min: 10, max: 10, label: "10 car. (X6QL03 + 4 núm.)" },
  "WORKFORCE PRO WF-5890": { min: 10, max: 10, label: "10 car. (XBJZ043 + 3 núm.)" },
  "WORKFORCE PRO WF-C5891": { min: 10, max: 10, label: "10 car. (XCRC00 + 4 núm.)" },
  "WORKFORCE PRO EM-C8100": { min: 10, max: 10, label: "10 car. (X6VD0019 + 2 / XCVD00 + 4)" },
  "MX826": { min: 12, max: 13, label: "12-13 car. (7465243222 + 3 car.)" },
  "MP 2555": { min: 11, max: 11, label: "11 car. (C398P3 + 5 núm.)" },
  "FI-8950": { min: 10, max: 10, label: "10 car. (CLAC00 + 4 núm.)" },
  "SMART TANK 530": { min: 10, max: 10, label: "10 car. (CN1CQ4 + 4 car.)" },
  "DCP-T820DW": { min: 15, max: 15, label: "15 car. (U66055J1H + 6 núm.)" }
};

const LABEL_MODEL_RULES = [
  { keywords: ["600 G2"], equipo: "CPU", marca: "HP", modelo: "PRODESK 600 G2 SFF" },
  { keywords: ["800 G2"], equipo: "CPU", marca: "HP", modelo: "ELITEDESK 800 G2 SFF" },
  { keywords: ["600 G4"], equipo: "CPU", marca: "HP", modelo: "PRODESK 600 G4 SFF" },
  { keywords: ["400 G7"], equipo: "CPU", marca: "HP", modelo: "PRODESK 400 G7 SFF" },
  { keywords: ["400 G9"], equipo: "CPU", marca: "HP", modelo: "PRO SFF 400 G9" },
  { keywords: ["800 G9"], equipo: "CPU", marca: "HP", modelo: "ELITE SFF 800 G9" },
  { keywords: ["7040", "7050", "D11S"], equipo: "CPU", marca: "DELL", modelo: "OPTIPLEX 7040/7050 SFF (D11S)" },
  { keywords: ["FCS1250", "PRO MAX SLIM"], equipo: "CPU", marca: "DELL", modelo: "PRO MAX SLIM (FCS1250)" },
  { keywords: ["P17A"], equipo: "MONITOR", marca: "HP", modelo: "PRODISPLAY P17A" },
  { keywords: ["V241P"], equipo: "MONITOR", marca: "HP", modelo: "V241P" },
  { keywords: ["P223"], equipo: "MONITOR", marca: "HP", modelo: "P223" },
  { keywords: ["E233"], equipo: "MONITOR", marca: "HP", modelo: "ELITEDISPLAY E233" },
  { keywords: ["V214A"], equipo: "MONITOR", marca: "HP", modelo: "V214A" },
  { keywords: ["P24 G4"], equipo: "MONITOR", marca: "HP", modelo: "P24 G4" },
  { keywords: ["HSD-0131", "0131-K", "P24 G5"], equipo: "MONITOR", marca: "HP", modelo: "P24 G5 FHD (HSD-0131-K)" },
  { keywords: ["527PU", "SERIES 5 PRO"], equipo: "MONITOR", marca: "HP", modelo: "SERIES 5 PRO 527PU" },
  { keywords: ["E24-28"], equipo: "MONITOR", marca: "LENOVO", modelo: "THINKVISION E24-28" },
  { keywords: ["E24-29"], equipo: "MONITOR", marca: "LENOVO", modelo: "THINKVISION E24-29" },
  { keywords: ["C24-40", "C2440", "63DC-KAR"], equipo: "MONITOR", marca: "LENOVO", modelo: "C24-40" },
  { keywords: ["S24D400", "LS24D400"], equipo: "MONITOR", marca: "SAMSUNG", modelo: "S24D400GAL" },
  { keywords: ["KU-1469"], equipo: "TECLADO", marca: "HP", modelo: "KU-1469" },
  { keywords: ["KBAR211", "KABAR211"], equipo: "TECLADO", marca: "HP", modelo: "KBAR211" },
  { keywords: ["TPA-P001K", "TPA-D005K", "HP 125"], equipo: "TECLADO", marca: "HP", modelo: "HP 125 (TPA-P001K / TPA-D005K)" },
  { keywords: ["TPA-L001K", "HP 225"], equipo: "TECLADO", marca: "HP", modelo: "HP 225 (TPA-L001K)" },
  { keywords: ["HSA-C001K", "320K"], equipo: "TECLADO", marca: "HP", modelo: "320K (HSA-C001K)" },
  { keywords: ["TPA-D002K"], equipo: "TECLADO", marca: "HP", modelo: "TPA-D002K" },
  { keywords: ["KB216"], equipo: "TECLADO", marca: "DELL", modelo: "KB216 (KB216T)" },
  { keywords: ["AUR-1000", "1000-LCD"], equipo: "UPS", marca: "@FASE", modelo: "UPS AUR-1000-LCD-USB" },
  { keywords: ["AUR-650", "650-LCD"], equipo: "UPS", marca: "@FASE", modelo: "UPS AUR-650-LCD-USB" },
  { keywords: ["FXE-10"], equipo: "ESTABILIZADOR", marca: "@FASE", modelo: "ESTABILIZADOR FXE-10" },
  { keywords: ["FES10"], equipo: "ESTABILIZADOR", marca: "@FASE", modelo: "ESTABILIZADOR FES10" },
  { keywords: ["L350"], equipo: "IMPRESORA", marca: "EPSON", modelo: "ECOTANK L350" },
  { keywords: ["L355"], equipo: "IMPRESORA", marca: "EPSON", modelo: "ECOTANK L355" },
  { keywords: ["L555"], equipo: "IMPRESORA", marca: "EPSON", modelo: "ECOTANK L555" },
  { keywords: ["M105"], equipo: "IMPRESORA", marca: "EPSON", modelo: "ECOTANK M105" },
  { keywords: ["L575"], equipo: "IMPRESORA", marca: "EPSON", modelo: "ECOTANK L575" },
  { keywords: ["L3250"], equipo: "IMPRESORA", marca: "EPSON", modelo: "ECOTANK L3250" },
  { keywords: ["L5590"], equipo: "IMPRESORA", marca: "EPSON", modelo: "ECOTANK L5590" },
  { keywords: ["L14150"], equipo: "IMPRESORA", marca: "EPSON", modelo: "ECOTANK L14150" },
  { keywords: ["5890"], equipo: "IMPRESORA", marca: "EPSON", modelo: "WORKFORCE PRO WF-5890" },
  { keywords: ["C5891", "5891"], equipo: "IMPRESORA", marca: "EPSON", modelo: "WORKFORCE PRO WF-C5891" },
  { keywords: ["C8100"], equipo: "IMPRESORA", marca: "EPSON", modelo: "WORKFORCE PRO EM-C8100" },
  { keywords: ["MX826"], equipo: "IMPRESORA", marca: "LEXMARK", modelo: "MX826" },
  { keywords: ["2555"], equipo: "IMPRESORA", marca: "RICOH", modelo: "MP 2555" },
  { keywords: ["8950"], equipo: "ESCANER", marca: "RICOH", modelo: "FI-8950" },
  { keywords: ["530"], equipo: "IMPRESORA", marca: "HP", modelo: "SMART TANK 530" },
  { keywords: ["T820DW"], equipo: "IMPRESORA", marca: "BROTHER", modelo: "DCP-T820DW" }
];

const FORBIDDEN_SERIAL_WORDS = new Set([
  "NUMBER", "NUMBRE", "NUMER", "SERIAL", "SERIE", "MODEL", "MODELO",
  "PRODUCT", "DESKTOP", "MONITOR", "LENOVO", "SAMSUNG", "EPSON", "HEWLETT",
  "PACKARD", "CHINA", "VIETNAM", "INPUT", "OUTPUT", "VOLTAGE", "CURRENT",
  "WARRANTY", "LIMITED", "VERSION", "COPYRIGHT", "RESERVED", "RIGHTS"
]);

const NON_SERIAL_PREFIXES = ["8Y974", "9E66", "5D11K", "LS24D", "63DC-", "CA03", "RUC", "20300", "210164", "266C9A", "M27527", "M27881"];

let currentUser = localStorage.getItem("unprg_active_user_v10") || "";
let sessionRecords = JSON.parse(localStorage.getItem("unprg_session_v10") || "[]");
let offlineQueue = JSON.parse(localStorage.getItem("unprg_offline_v10") || "[]");
let cloudRecords = [];
let hasInitialCloudSync = false;
let isSyncing = false;
let mediaStream = null;
let videoTrack = null;
let torchEnabled = false;
let scanLoopActive = false;
let activeField = "serie";
let activeMode = "barcode";
let zxingReader = null;
let savedModalTimer = null;
let ocrWorker = null;

// PRE-CARGA WORKER DE OCR EN SEGUNDO PLANO PARA QUE LA FOTO SEA INSTANTÁNEA
async function getFastOcrWorker() {
  if (ocrWorker) return ocrWorker;
  ocrWorker = await Tesseract.createWorker("eng", 1, {
    logger: () => {}
  });
  return ocrWorker;
}

function selectLoginUser(name, el) {
  pickUser(name, el);
}

function doLogin() {
  const rawUser = document.getElementById("login-user").value || "";
  const rawPass = document.getElementById("login-pass").value || "";
  const user = rawUser.trim().toUpperCase();
  const pass = rawPass.trim().toUpperCase();
  const errBox = document.getElementById("login-error");

  if (!user) {
    errBox.textContent = "⛔ Selecciona tu usuario antes de continuar.";
    errBox.style.display = "block";
    return;
  }

  if (!AUTHORIZED_USERS[user]) {
    errBox.textContent = "⛔ Usuario no autorizado.";
    errBox.style.display = "block";
    return;
  }

  if (!pass) {
    errBox.textContent = "⛔ Ingresa tu contraseña.";
    errBox.style.display = "block";
    return;
  }

  if (pass !== AUTHORIZED_USERS[user]) {
    errBox.textContent = "⛔ Usuario o contraseña incorrectos.";
    errBox.style.display = "block";
    return;
  }

  currentUser = user;
  localStorage.setItem("unprg_active_user_v10", currentUser);
  errBox.style.display = "none";
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("active-user-badge").textContent = `👤 ${currentUser}`;
  playBeep(1050, 120);
  getFastOcrWorker().catch(() => {});
}

function logoutUser() {
  currentUser = "";
  localStorage.removeItem("unprg_active_user_v10");
  document.getElementById("login-pass").value = "";
  document.getElementById("login-screen").style.display = "flex";
}

window.onload = () => {
  const statusEl = document.getElementById("script-status");
  if (statusEl) {
    statusEl.textContent = "✅ Sistema listo (v17)";
  }

  if (currentUser && AUTHORIZED_USERS[currentUser]) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("active-user-badge").textContent = `👤 ${currentUser}`;
    getFastOcrWorker().catch(() => {});
  }

  refreshDirectoryDatalists();
  document.getElementById("facultad").value = "FIZ";
  onFacultadChange();
  updateHelperChips();
  renderLiveFeed();
  updateOfflineUI();
  syncCloud(false);

  setInterval(() => {
    syncCloud(false);
  }, 6000);
};

function refreshDirectoryDatalists() {
  const merged = getMergedDirectory();
  const facDl = document.getElementById("facultades-list");
  facDl.innerHTML = "";
  Object.keys(merged).sort().forEach(f => {
    const o = document.createElement("option");
    o.value = f;
    facDl.appendChild(o);
  });
  onFacultadChange();
}

function onFacultadChange() {
  const f = (document.getElementById("facultad").value || "").trim().toUpperCase();
  const merged = getMergedDirectory();
  const dl = document.getElementById("areas-list");
  dl.innerHTML = "";
  const areas = merged[f] ? Array.from(merged[f]).sort() : [];
  areas.forEach(a => {
    const o = document.createElement("option");
    o.value = a;
    dl.appendChild(o);
  });
}

function sanitizeCode(raw) {
  return String(raw || "")
    .trim()
    .toUpperCase()
    .replace(/^\*+|\*+$/g, "")
    .replace(/^(?:SERIAL\s*(?:NUMBER|NUMBRE|NO\.?)?|S\/N|SN|N[°º]\s*SERIE)[:\s.-]*/i, "")
    .trim();
}

function setSinCodigoPat() {
  const inp = document.getElementById("cod-patrimonial");
  inp.value = "SIN CODIGO";
  validateCodes();
  playBeep(880, 80);
}

function setSinSerie() {
  const inp = document.getElementById("serie");
  inp.removeAttribute("maxlength");
  inp.value = "SIN SERIE";
  document.getElementById("serie-prefix-chips").innerHTML = "";
  document.getElementById("serie-pattern-tip").style.display = "none";
  document.getElementById("serie-length-hint").textContent = "Sin número de serie";
  validateCodes();
  playBeep(880, 80);
}

function onPatrimonialInput() {
  const inp = document.getElementById("cod-patrimonial");
  let raw = String(inp.value || "").toUpperCase();

  if (raw === "SIN CODIGO" || raw === "SIN CÓDIGO") {
    inp.value = "SIN CODIGO";
    validateCodes();
    return;
  }

  if (/^S(I(N(\s*(C(O(D(I(G(O)?)?)?)?)?)?)?)?)?$/.test(raw)) {
    inp.value = raw;
    validateCodes();
    return;
  }

  const digits = raw.replace(/\D/g, "").slice(0, 7);
  if (digits.length <= 5) {
    inp.value = digits;
  } else {
    inp.value = `${digits.slice(0, 5)}-${digits.slice(5, 7)}`;
  }

  validateCodes();
}

function isValidPatrimonialFormat(val) {
  if (val === "SIN CODIGO") return true;
  return /^\d{5}-\d{2}$/.test(val);
}

function updateSerieLengthHint() {
  const mod = (document.getElementById("modelo").value || "").trim().toUpperCase();
  const serieInp = document.getElementById("serie");
  const currentLen = sanitizeCode(serieInp.value).length;
  const hintEl = document.getElementById("serie-length-hint");
  if (!hintEl) return;

  if (mod && MODEL_SERIAL_LENGTHS[mod]) {
    const spec = MODEL_SERIAL_LENGTHS[mod];
    serieInp.maxLength = spec.max;
    hintEl.textContent = currentLen > 0
      ? `🔒 Máx ${spec.max} car. (${currentLen}/${spec.max}) — ${spec.label}`
      : `🔒 Restringido a ${spec.label}`;
    return;
  }

  serieInp.removeAttribute("maxlength");
  hintEl.textContent = currentLen > 0 ? `Longitud libre (llevas ${currentLen} car.)` : "Longitud libre según modelo";
}

function findBestSeriesRule(cleanSerial) {
  let bestRule = null;
  let bestLen = 0;

  for (const rule of SERIES_PATTERNS) {
    for (const pref of rule.prefixes) {
      if (cleanSerial.startsWith(pref) && pref.length > bestLen) {
        bestRule = rule;
        bestLen = pref.length;
      }
    }
  }

  if (!bestRule && cleanSerial.length === 7) {
    const last4 = cleanSerial.slice(3);
    if (DELL_PROMAX_SUFFIXES.includes(last4)) {
      return {
        prefixes: [last4],
        suggestPrefixes: [],
        minLen: 7, maxLen: 7,
        expectedLen: "7 car.",
        templateHint: `[3 car.] + ${last4} — Exactamente 7 caracteres.`,
        equipo: "CPU",
        marca: "DELL",
        models: ["PRO MAX SLIM (FCS1250)"]
      };
    }
  }

  return bestRule;
}

function onSerieInput() {
  const inp = document.getElementById("serie");
  let clean = sanitizeCode(inp.value);

  if (clean.startsWith("OWUX")) {
    clean = "0WUX" + clean.slice(4);
  } else if (clean.startsWith("Y9-")) {
    clean = "V9-" + clean.slice(3);
  } else if (clean.startsWith("3CQB261")) {
    clean = "3CQ8261" + clean.slice(7);
  }

  if (/^(55F01|55F04|55S06)[A-Z0-9]{3}$/.test(clean) && !clean.endsWith("A00")) {
    clean = clean + "A00";
  }

  const matchedRule = !EMPTY_CODE_TOKENS.has(clean) ? findBestSeriesRule(clean) : null;

  // RESTRICCIÓN ESTRICTA DE DÍGITOS SEGÚN PATRÓN DETECTADO
  if (matchedRule && matchedRule.maxLen) {
    inp.maxLength = matchedRule.maxLen;
    if (clean.length > matchedRule.maxLen) {
      clean = clean.slice(0, matchedRule.maxLen);
    }
  } else {
    const mod = (document.getElementById("modelo").value || "").trim().toUpperCase();
    if (mod && MODEL_SERIAL_LENGTHS[mod]) {
      inp.maxLength = MODEL_SERIAL_LENGTHS[mod].max;
      if (clean.length > MODEL_SERIAL_LENGTHS[mod].max) {
        clean = clean.slice(0, MODEL_SERIAL_LENGTHS[mod].max);
      }
    } else {
      inp.removeAttribute("maxlength");
    }
  }

  if (inp.value !== clean) {
    inp.value = clean;
  }

  const prefixContainer = document.getElementById("serie-prefix-chips");
  prefixContainer.innerHTML = "";
  const hintEl = document.getElementById("serie-length-hint");
  const tipBox = document.getElementById("serie-pattern-tip");
  tipBox.style.display = "none";

  if (!EMPTY_CODE_TOKENS.has(clean) && clean.length >= 2 && clean.length <= 16) {
    const suggestions = new Map();

    SERIES_PATTERNS.forEach(rule => {
      (rule.suggestPrefixes || []).forEach(sp => {
        if (sp.startsWith(clean) && sp !== clean) {
          const suffixNote = rule.suffixAnchor ? ` + [3] + ${rule.suffixAnchor}` : ` (${rule.expectedLen})`;
          suggestions.set(sp, `${rule.marca} ${rule.models[0]}${suffixNote}`);
        }
      });
    });

    if (clean.length === 3 && /^[A-Z0-9]{3}$/.test(clean) && !["MXL", "4CE", "USH", "1CZ", "3CQ", "3CM", "CNC", "CNK", "9CP", "9CT", "7CL"].includes(clean)) {
      ["54D4", "74D4", "44D4"].forEach(suf => {
        suggestions.set(`${clean}${suf}`, `DELL PRO MAX SLIM (7 car. fijos)`);
      });
    }

    Array.from(suggestions.entries()).slice(0, 6).forEach(([pref, label]) => {
      const chip = document.createElement("span");
      chip.className = "chip chip-serie";
      chip.textContent = label ? `⚡ ${pref}... → ${label}` : `⚡ ${pref}...`;
      chip.onclick = () => {
        inp.value = pref;
        inp.focus();
        onSerieInput();
      };
      prefixContainer.appendChild(chip);
    });
  }

  const autoBox = document.getElementById("alert-auto");
  autoBox.style.display = "none";

  if (!EMPTY_CODE_TOKENS.has(clean) && matchedRule) {
    const minL = matchedRule.minLen;
    const maxL = matchedRule.maxLen;
    const faltan = Math.max(0, minL - clean.length);
    const statusTxt = faltan > 0
      ? `🔒 Faltan ${faltan} car. (${clean.length}/${minL === maxL ? maxL : `${minL}-${maxL}`})`
      : `✅ Longitud exacta (${clean.length}/${maxL} car.)`;

    if (hintEl) hintEl.textContent = statusTxt;
    if (matchedRule.templateHint) {
      tipBox.textContent = `💡 Plantilla: ${matchedRule.templateHint}`;
      tipBox.style.display = "block";
    }

    if (!document.getElementById("lock-equipment").checked) {
      setEquipo(matchedRule.equipo);
      setMarca(matchedRule.marca);
      document.getElementById("modelo").value = matchedRule.models[0];
      autoBox.textContent = `✨ Patrón detectado: ${matchedRule.equipo} ${matchedRule.marca} → ${matchedRule.models[0]} (Restringido a ${matchedRule.expectedLen})`;
      autoBox.style.display = "block";
    }
  } else {
    updateSerieLengthHint();
  }

  validateCodes();
}

function setEquipo(eq) {
  document.getElementById("equipo").value = eq;
  document.querySelectorAll("#equipo-chips .chip").forEach(c => {
    c.classList.toggle("active", c.textContent === eq);
  });
  updateHelperChips();
}

function setMarca(m) {
  document.getElementById("marca").value = m;
  document.querySelectorAll("#marca-chips .chip").forEach(c => {
    c.classList.toggle("active", c.textContent === m);
  });
  updateHelperChips();
}

function updateHelperChips() {
  const eq = document.getElementById("equipo").value.trim().toUpperCase();
  const modContainer = document.getElementById("modelo-chips");
  modContainer.innerHTML = "";
  const list = COMMON_MODELS[eq] || [];
  list.forEach(mod => {
    const span = document.createElement("span");
    span.className = "chip chip-sub";
    span.textContent = mod;
    span.onclick = () => {
      document.getElementById("modelo").value = mod;
      updateSerieLengthHint();
      validateCodes();
    };
    modContainer.appendChild(span);
  });
  updateSerieLengthHint();
}

function getExpectedLengthRangeForCurrentInput(ser) {
  const rule = findBestSeriesRule(ser);
  if (rule && rule.minLen && rule.maxLen) {
    return { min: rule.minLen, max: rule.maxLen, source: rule.models[0] };
  }
  const mod = (document.getElementById("modelo").value || "").trim().toUpperCase();
  if (mod && MODEL_SERIAL_LENGTHS[mod]) {
    return { min: MODEL_SERIAL_LENGTHS[mod].min, max: MODEL_SERIAL_LENGTHS[mod].max, source: mod };
  }
  return null;
}

function validateCodes() {
  const pat = sanitizeCode(document.getElementById("cod-patrimonial").value);
  const ser = sanitizeCode(document.getElementById("serie").value);
  const dupBox = document.getElementById("alert-dup");
  const patWarnBox = document.getElementById("alert-pat-warn");
  const btnSave = document.getElementById("btn-save");

  let blockMsg = "";
  let warnPatMsg = "";
  const allRecords = getMergedLiveRecords();

  if (pat && !isValidPatrimonialFormat(pat)) {
    warnPatMsg = "⚠️ Formato Patrimonial: debe tener 5 dígitos, guion y 2 dígitos (ej. 77797-18) o presionar SIN CODIGO.";
  }

  if (!EMPTY_CODE_TOKENS.has(ser) && ser.length >= 3) {
    const lenSpec = getExpectedLengthRangeForCurrentInput(ser);
    if (lenSpec) {
      if (ser.length < lenSpec.min) {
        const faltan = lenSpec.min - ser.length;
        blockMsg = `⛔ SERIE INCOMPLETA PARA ${lenSpec.source}: Llevas ${ser.length} caracteres y debe tener ${lenSpec.min === lenSpec.max ? lenSpec.min : `${lenSpec.min} a ${lenSpec.max}`} caracteres (faltan ${faltan}).`;
      } else if (ser.length > lenSpec.max) {
        blockMsg = `⛔ EXCESO DE DÍGITOS PARA ${lenSpec.source}: Máximo permitido ${lenSpec.max} caracteres (tienes ${ser.length}).`;
      }
    }
  }

  if (!blockMsg && !EMPTY_CODE_TOKENS.has(ser)) {
    const serHit = allRecords.find(r => String(r.serie || "").trim().toUpperCase() === ser);
    if (serHit) {
      blockMsg = `⛔ CÓDIGO DE SERIE SE REPITE CON DATA ANTERIOR: La Serie "${ser}" ya pertenece a ID #${serHit.id} → ${serHit.equipo} ${serHit.marca || ""} ${serHit.modelo || ""} | Pat: ${serHit.codPatrimonial} | Ubicación: ${serHit.facultad} - ${serHit.area} (Registró: ${serHit.registrador || "EQUIPO"}).`;
    }
  }

  if (!blockMsg && !EMPTY_CODE_TOKENS.has(pat) && isValidPatrimonialFormat(pat)) {
    const inInitial = INITIAL_PATRIMONIALS.has(pat);
    const patHits = allRecords.filter(r => String(r.codPatrimonial || "").trim().toUpperCase() === pat);

    if (patHits.length > 0) {
      const lastHit = patHits[0];
      if (!EMPTY_CODE_TOKENS.has(ser) && String(lastHit.serie || "").trim().toUpperCase() === ser) {
        blockMsg = `⛔ CÓDIGO SE REPITE IDÉNTICO CON DATA ANTERIOR: Patrimonial "${pat}" y Serie "${ser}" ya registrados en ID #${lastHit.id} (${lastHit.equipo} ${lastHit.modelo} en ${lastHit.facultad} - ${lastHit.area}).`;
      } else {
        warnPatMsg = `⚠️ AVISO — CÓDIGO PATRIMONIAL SE REPITE CON DATA ANTERIOR (${pat}): Ya existe en ID #${lastHit.id} → ${lastHit.equipo} ${lastHit.marca || ""} ${lastHit.modelo || ""} | Serie anterior: "${lastHit.serie}" | Ubicación: ${lastHit.facultad} - ${lastHit.area} (Registró: ${lastHit.registrador || "EQUIPO"}). Si es otro equipo físico, puedes guardarlo y quedará marcado en ROJO.`;
      }
    } else if (inInitial) {
      warnPatMsg = `⚠️ AVISO — CÓDIGO PATRIMONIAL SE REPITE CON DATA BASE ANTERIOR (${pat}): Este código ya figura en el inventario inicial de 407 equipos previos de la UNPRG. Verifica la serie; puedes guardarlo y quedará marcado en ROJO.`;
    }
  }

  if (blockMsg) {
    dupBox.textContent = blockMsg;
    dupBox.style.display = "block";
    patWarnBox.style.display = "none";
    btnSave.disabled = true;
  } else {
    dupBox.style.display = "none";
    btnSave.disabled = false;
    if (warnPatMsg) {
      patWarnBox.textContent = warnPatMsg;
      patWarnBox.style.display = "block";
    } else {
      patWarnBox.style.display = "none";
    }
  }
}

function showSavedModal(rec) {
  const modal = document.getElementById("saved-modal");
  const detail = document.getElementById("saved-modal-detail");
  if (!modal || !detail) return;
  detail.innerHTML = `
    <b>ID #${rec.id}</b> — <b>${rec.equipo}</b> (${rec.marca} ${rec.modelo})<br>
    Patrimonial: <b>${rec.codPatrimonial}</b> | Serie: <b>${rec.serie}</b><br>
    Ubicación: <b>${rec.facultad} - ${rec.area}</b>
  `;
  modal.style.display = "flex";
  if (savedModalTimer) clearTimeout(savedModalTimer);
  savedModalTimer = setTimeout(() => {
    closeSavedModal();
  }, 2400);
}

function closeSavedModal() {
  const modal = document.getElementById("saved-modal");
  if (modal) modal.style.display = "none";
}

function openEditModal(id) {
  const rec = getMergedLiveRecords().find(r => Number(r.id) === Number(id));
  if (!rec) {
    alert("No se encontró el registro seleccionado.");
    return;
  }
  document.getElementById("edit-id").value = rec.id;
  document.getElementById("edit-id-label").textContent = rec.id;
  document.getElementById("edit-facultad").value = rec.facultad || "";
  document.getElementById("edit-area").value = rec.area || "";
  document.getElementById("edit-patrimonial").value = rec.codPatrimonial || "";
  document.getElementById("edit-serie").value = rec.serie || "";
  document.getElementById("edit-equipo").value = rec.equipo || "";
  document.getElementById("edit-marca").value = rec.marca || "";
  document.getElementById("edit-modelo").value = rec.modelo || "";
  document.getElementById("edit-modal").style.display = "flex";
}

function closeEditModal() {
  document.getElementById("edit-modal").style.display = "none";
}

async function submitEditRecord() {
  const id = Number(document.getElementById("edit-id").value);
  const rawPat = sanitizeCode(document.getElementById("edit-patrimonial").value);
  const updated = {
    action: "edit",
    id: id,
    facultad: document.getElementById("edit-facultad").value.trim().toUpperCase(),
    area: document.getElementById("edit-area").value.trim().toUpperCase(),
    codPatrimonial: rawPat === "SIN CÓDIGO" ? "SIN CODIGO" : rawPat,
    serie: sanitizeCode(document.getElementById("edit-serie").value),
    equipo: document.getElementById("edit-equipo").value.trim().toUpperCase(),
    marca: document.getElementById("edit-marca").value.trim().toUpperCase(),
    modelo: document.getElementById("edit-modelo").value.trim().toUpperCase(),
    registrador: currentUser || "EQUIPO"
  };

  if (!updated.facultad || !updated.area || !updated.codPatrimonial || !updated.serie || !updated.equipo || !updated.marca || !updated.modelo) {
    alert("⛔ Todos los campos son obligatorios al editar.");
    return;
  }

  if (!isValidPatrimonialFormat(updated.codPatrimonial)) {
    alert("⛔ El Código Patrimonial debe tener 5 dígitos - 2 dígitos (ej. 77797-18) o ser SIN CODIGO.");
    return;
  }

  const btn = document.getElementById("btn-save-edit");
  btn.disabled = true;
  btn.textContent = "⏳ Guardando cambios...";

  try {
    const res = await fetch(PERMANENT_SHEETS_URL, {
      method: "POST",
      body: JSON.stringify(updated)
    });
    const out = await res.json();
    if (out.result === "not_found") {
      alert("⚠️ No se encontró ese ID en Excel para editar.");
    } else {
      cloudRecords = cloudRecords.map(r => Number(r.id) === id ? { ...r, ...updated } : r);
      sessionRecords = sessionRecords.map(r => Number(r.id) === id ? { ...r, ...updated } : r);
      localStorage.setItem("unprg_session_v10", JSON.stringify(sessionRecords));
      closeEditModal();
      renderLiveFeed();
      playBeep(1100, 120);
      await syncCloud(false);
    }
  } catch (e) {
    alert("❌ Error de conexión al guardar la edición. Intenta nuevamente con señal.");
  } finally {
    btn.disabled = false;
    btn.textContent = "💾 Guardar Cambios";
  }
}

async function openCamera(field, mode) {
  activeField = field;
  activeMode = mode;
  torchEnabled = false;
  const torchBtn = document.getElementById("btn-torch");
  torchBtn.textContent = "🔦 Linterna OFF";
  torchBtn.classList.remove("on");

  const snapBtn = document.getElementById("btn-snap-ocr");
  const actionsDiv = document.getElementById("cam-actions");
  const guideBar = document.getElementById("cam-guide-bar");
  const guideQr = document.getElementById("cam-guide-qr");
  const videoWrap = document.getElementById("video-wrap");
  const zoomBar = document.getElementById("zoom-bar");

  guideBar.style.display = "none";
  guideQr.style.display = "none";
  zoomBar.style.display = "none";

  if (mode === "photo") {
    videoWrap.classList.remove("scan-border");
    snapBtn.style.display = "flex";
    actionsDiv.style.gridTemplateColumns = "1fr 1fr";
    document.getElementById("cam-title").textContent =
      `📸 FOTO → ${field === 'patrimonial' ? 'CÓDIGO PATRIMONIAL' : 'SERIE + DATOS'}`;
    document.getElementById("cam-hint").textContent =
      "Enfoca con claridad la etiqueta o código y presiona Tomar Foto.";
  } else if (mode === "barcode") {
    guideBar.style.display = "block";
    videoWrap.classList.add("scan-border");
    snapBtn.style.display = "none";
    actionsDiv.style.gridTemplateColumns = "1fr";
    document.getElementById("cam-title").textContent =
      `📊 ENFOQUE BARRAS → ${field === 'patrimonial' ? 'PATRIMONIAL' : 'SERIE'}`;
    document.getElementById("cam-hint").textContent =
      "Centra las barras dentro del marco naranja y usa el Zoom si son pequeñas.";
  } else {
    guideQr.style.display = "block";
    videoWrap.classList.add("scan-border");
    snapBtn.style.display = "none";
    actionsDiv.style.gridTemplateColumns = "1fr";
    document.getElementById("cam-title").textContent =
      `📱 ENFOQUE CUADRADO QR → ${field === 'patrimonial' ? 'PATRIMONIAL' : 'SERIE'}`;
    document.getElementById("cam-hint").textContent =
      "Encuadra el QR en el cuadrado celeste. Usa Zoom si es un QR pequeño.";
  }

  document.getElementById("camera-modal").style.display = "flex";
  const video = document.getElementById("cam-video");

  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "environment",
        width: { ideal: 1280 },
        height: { ideal: 720 },
        focusMode: { ideal: "continuous" }
      }
    });
    video.srcObject = mediaStream;
    videoTrack = mediaStream.getVideoTracks()[0];
    await video.play();

    if (videoTrack && typeof videoTrack.getCapabilities === "function") {
      const caps = videoTrack.getCapabilities();
      if (caps.zoom) {
        const slider = document.getElementById("zoom-slider");
        slider.min = caps.zoom.min || 1;
        slider.max = Math.min(caps.zoom.max || 4, 5);
        slider.step = caps.zoom.step || 0.1;
        const initialZoom = (mode === "qr" && caps.zoom.max >= 1.5) ? 1.5 : (caps.zoom.min || 1);
        slider.value = initialZoom;
        document.getElementById("zoom-val").textContent = `${Number(initialZoom).toFixed(1)}x`;
        zoomBar.style.display = "flex";
        if (initialZoom > 1) {
          try { await videoTrack.applyConstraints({ advanced: [{ zoom: initialZoom }] }); } catch (e) {}
        }
      }
      if (caps.focusMode && caps.focusMode.includes("continuous")) {
        try { await videoTrack.applyConstraints({ advanced: [{ focusMode: "continuous" }] }); } catch (e) {}
      }
    }

    if (mode === "barcode" || mode === "qr") {
      scanLoopActive = true;
      const allowedFormats = mode === "barcode"
        ? ["code_128", "code_39", "code_93", "codabar", "ean_13", "ean_8", "itf"]
        : ["qr_code", "data_matrix", "aztec"];

      let nativeDetector = null;
      if ("BarcodeDetector" in window) {
        try {
          nativeDetector = new BarcodeDetector({ formats: allowedFormats });
        } catch (e) {}
      }

      const hints = new Map();
      if (window.ZXing) {
        const zFormats = mode === "barcode"
          ? [ZXing.BarcodeFormat.CODE_128, ZXing.BarcodeFormat.CODE_39, ZXing.BarcodeFormat.CODE_93, ZXing.BarcodeFormat.CODABAR, ZXing.BarcodeFormat.EAN_13]
          : [ZXing.BarcodeFormat.QR_CODE, ZXing.BarcodeFormat.DATA_MATRIX];
        hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, zFormats);
        hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
        zxingReader = new ZXing.BrowserMultiFormatReader(hints);
      }

      let frameCount = 0;
      const loop = async () => {
        if (!scanLoopActive) return;
        frameCount++;
        try {
          if (nativeDetector && video.readyState === video.HAVE_ENOUGH_DATA) {
            const barcodes = await nativeDetector.detect(video);
            if (barcodes && barcodes.length > 0) {
              handleDetectedValue(barcodes[0].rawValue);
              return;
            }
          }
          if (zxingReader && video.readyState === video.HAVE_ENOUGH_DATA) {
            const canvas = document.getElementById("ocr-canvas");
            const vw = video.videoWidth;
            const vh = video.videoHeight;

            if (mode === "qr" && frameCount % 2 === 1) {
              const side = Math.floor(Math.min(vw, vh) * 0.65);
              const sx = Math.floor((vw - side) / 2);
              const sy = Math.floor((vh - side) / 2);
              canvas.width = side;
              canvas.height = side;
              canvas.getContext("2d").drawImage(video, sx, sy, side, side, 0, 0, side, side);
            } else {
              canvas.width = vw;
              canvas.height = vh;
              canvas.getContext("2d").drawImage(video, 0, 0);
            }

            const lum = new ZXing.HTMLCanvasElementLuminanceSource(canvas);
            const bmp = new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(lum));
            const res = zxingReader.decodeBitmap(bmp);
            if (res && res.getText()) {
              handleDetectedValue(res.getText());
              return;
            }
          }
        } catch (e) {}
        if (scanLoopActive) requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  } catch (err) {
    alert("No se pudo acceder a la cámara. Revisa los permisos del navegador.");
    closeCamera();
  }
}

async function applyCameraZoom(val) {
  document.getElementById("zoom-val").textContent = `${Number(val).toFixed(1)}x`;
  if (!videoTrack) return;
  try {
    await videoTrack.applyConstraints({ advanced: [{ zoom: Number(val) }] });
  } catch (e) {}
}

async function toggleTorch() {
  if (!videoTrack) return;
  const btn = document.getElementById("btn-torch");
  try {
    torchEnabled = !torchEnabled;
    await videoTrack.applyConstraints({ advanced: [{ torch: torchEnabled }] });
    btn.textContent = torchEnabled ? "🔦 Linterna ON" : "🔦 Linterna OFF";
    btn.classList.toggle("on", torchEnabled);
  } catch (e) {
    alert("Tu navegador no permite activar el flash desde la web.");
    torchEnabled = false;
  }
}

function handleDetectedValue(raw) {
  let extracted = String(raw || "");
  const snInQr = extracted.match(/(?:SN|S\/N|SERIAL)\s*[:.#-]?\s*([A-Z0-9-]{6,22})/i);
  if (snInQr && snInQr[1]) {
    extracted = snInQr[1];
  }

  const clean = sanitizeCode(extracted);
  if (!clean) return;
  playBeep(980, 130);
  if (navigator.vibrate) navigator.vibrate(120);

  if (activeField === "patrimonial") {
    document.getElementById("cod-patrimonial").value = clean;
    onPatrimonialInput();
  } else {
    document.getElementById("serie").value = clean;
    onSerieInput();
  }
  closeCamera();
}

function closeCamera() {
  scanLoopActive = false;
  torchEnabled = false;
  document.getElementById("camera-modal").style.display = "none";
  if (mediaStream) {
    mediaStream.getTracks().forEach(t => t.stop());
    mediaStream = null;
    videoTrack = null;
  }
}

function captureFrameForOCR() {
  const video = document.getElementById("cam-video");
  const canvas = document.getElementById("ocr-canvas");

  // Escala óptima (máx 1150px) para duplicar velocidad de OCR sin perder nitidez
  const maxDim = 1150;
  let w = video.videoWidth;
  let h = video.videoHeight;
  if (w > maxDim || h > maxDim) {
    const ratio = Math.min(maxDim / w, maxDim / h);
    w = Math.round(w * ratio);
    h = Math.round(h * ratio);
  }

  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d").drawImage(video, 0, 0, w, h);

  playBeep(750, 90);
  const target = activeField;
  closeCamera();
  runFastSmartOCR(canvas, target);
}

function rotateCanvas(src, deg, highContrastMode) {
  const c = document.createElement("canvas");
  const rad = (deg * Math.PI) / 180;
  if (deg === 90 || deg === 270) {
    c.width = src.height;
    c.height = src.width;
  } else {
    c.width = src.width;
    c.height = src.height;
  }
  const ctx = c.getContext("2d");
  ctx.filter = highContrastMode ? "contrast(185%) grayscale(100%) brightness(105%)" : "contrast(140%) grayscale(100%)";
  ctx.translate(c.width / 2, c.height / 2);
  ctx.rotate(rad);
  ctx.drawImage(src, -src.width / 2, -src.height / 2);
  return c;
}

// DETECCIÓN RÁPIDA Y LIMPIA (SIN MOSTRAR GRADOS AL USUARIO)
async function runFastSmartOCR(sourceCanvas, targetField) {
  const ocrBox = document.getElementById("alert-ocr");
  ocrBox.textContent = targetField === "serie"
    ? "⏳ Analizando y detectando serie..."
    : "⏳ Analizando y detectando código patrimonial...";
  ocrBox.style.display = "block";

  const angles = [0, 270, 90];
  let result = { found: false };

  try {
    const worker = await getFastOcrWorker();

    for (const deg of angles) {
      const rotated = rotateCanvas(sourceCanvas, deg, targetField === "patrimonial");
      const attempt = await extractAllFromPhoto(rotated, targetField, worker);
      if (attempt.found && (attempt.serie || attempt.patrimonial)) {
        result = attempt;
        break;
      }
      if (!result.found && attempt.found) {
        result = attempt;
      }
    }

    if (targetField === "patrimonial") {
      if (result.patrimonial) {
        document.getElementById("cod-patrimonial").value = result.patrimonial;
        onPatrimonialInput();
      }
      if (result.equipo && !document.getElementById("equipo").value && !document.getElementById("lock-equipment").checked) {
        setEquipo(result.equipo);
      }
      if (result.facultad && !document.getElementById("area").value) {
        document.getElementById("facultad").value = result.facultad;
        onFacultadChange();
      }
      validateCodes();
    } else if (targetField === "serie") {
      if (result.serie) {
        document.getElementById("serie").value = result.serie;
        onSerieInput();
      }
      if (!document.getElementById("lock-equipment").checked) {
        if (result.equipo) setEquipo(result.equipo);
        if (result.marca) setMarca(result.marca);
        if (result.modelo) document.getElementById("modelo").value = result.modelo;
      }
      validateCodes();
    }

    if (result.found) {
      playBeep(950, 140);
      ocrBox.textContent = `✅ Detectado: ${result.summary}`;
    } else {
      ocrBox.textContent = targetField === "serie"
        ? `⚠️ No se detectó serie clara. Acerca un poco más la cámara o enciende la 🔦 Linterna.`
        : `⚠️ No se detectó código patrimonial de 5-2 dígitos. Digítalo o toca "SIN CODIGO".`;
    }
  } catch (e) {
    ocrBox.textContent = "❌ Error al analizar la imagen.";
  }
}

function isValidSerialCandidate(code) {
  if (!code || code.length < 6 || code.length > 22) return false;
  if (FORBIDDEN_SERIAL_WORDS.has(code)) return false;
  if (!/\d/.test(code)) return false;
  if (/^\d{4,6}-\d{2}$/.test(code)) return false;
  if (NON_SERIAL_PREFIXES.some(bad => code.startsWith(bad))) return false;
  return true;
}

async function extractAllFromPhoto(canvas, targetField, worker) {
  const res = await worker.recognize(canvas);
  const rawText = res.data.text.toUpperCase();
  const lines = rawText.split(/\n+/).map(l => l.trim()).filter(Boolean);

  if (targetField === "patrimonial") {
    const normalizedForDigits = rawText
      .replace(/[OQCD]/g, "0")
      .replace(/[IL|!]/g, "1")
      .replace(/\bZ(?=\d{4})/g, "2")
      .replace(/\bS(?=\d{4})/g, "5")
      .replace(/\bB(?=\d{4})/g, "8");

    const patMatch = normalizedForDigits.match(/\b\d{5}\s*[-–—.·•_]\s*\d{2}\b/);
    let equipo = "";
    let facultad = "";

    if (rawText.includes("ACUMULADOR") || rawText.includes("UPS")) equipo = "UPS";
    else if (rawText.includes("MONITOR") || rawText.includes("PANTALLA")) equipo = "MONITOR";
    else if (rawText.includes("CPU") || rawText.includes("DESKTOP") || rawText.includes("COMPUTADORA")) equipo = "CPU";
    else if (rawText.includes("IMPRESORA")) equipo = "IMPRESORA";
    else if (rawText.includes("PROYECTOR")) equipo = "PROYECTOR";
    else if (rawText.includes("TECLADO") || rawText.includes("KEYBOARD")) equipo = "TECLADO";

    if (/\bOTI\b/.test(rawText) || rawText.includes("TECNOLOGIAS DE LA INFORMACION")) {
      facultad = "OFICINA DE TECNOLOGIAS DE LA INFORMACION (OTI)";
    }

    if (patMatch) {
      const cleanPat = patMatch[0].replace(/\s+/g, "").replace(/[-–—.·•_]/g, "-");
      return {
        found: true,
        patrimonial: cleanPat,
        equipo,
        facultad,
        summary: `Patrimonial: ${cleanPat}${equipo ? ` | Equipo: ${equipo}` : ""}`
      };
    }
    return { found: false };
  }

  let serie = "";
  let equipo = "";
  let marca = "";
  let modelo = "";

  for (const line of lines) {
    if (/(?:PRODUCT|MODEL|MTM|FRU|P\/N|SPS|VERSION|TYPE|RUC|DATE|FECHA)/i.test(line)) continue;
    const labelMatch = line.match(/(?:SERIAL\s*(?:NUMBER|NUMBRE|NO\.?)?|S\/N|SN|N[°º]?\s*SERIE|SERIE)\s*[:.#-]?\s*\*?([A-Z0-9-]{6,22})\*?/);
    if (labelMatch && labelMatch[1]) {
      const candidate = sanitizeCode(labelMatch[1]);
      if (isValidSerialCandidate(candidate)) {
        serie = candidate;
        break;
      }
    }
  }

  if (!serie) {
    const blockMatch = rawText.match(/(?:SERIAL\s*(?:NUMBER|NUMBRE|NO\.?)?|S\/N|SN|SERIE)\s*[:.#-]?\s*[\r\n\s]*\*?([A-Z0-9-]{6,22})\*?/);
    if (blockMatch && blockMatch[1]) {
      const candidate = sanitizeCode(blockMatch[1]);
      if (isValidSerialCandidate(candidate)) serie = candidate;
    }
  }

  if (!serie) {
    const tokens = rawText.split(/[\s\n:*]+/);
    for (const tk of tokens) {
      const cleanTk = tk.replace(/[^A-Z0-9-]/g, "");
      if (isValidSerialCandidate(cleanTk) && findBestSeriesRule(cleanTk)) {
        serie = cleanTk;
        break;
      }
    }
  }

  if (serie.startsWith("OWUX")) serie = "0WUX" + serie.slice(4);
  if (serie.startsWith("Y9-")) serie = "V9-" + serie.slice(3);

  if (serie) {
    const rule = findBestSeriesRule(serie);
    if (rule) {
      equipo = rule.equipo;
      marca = rule.marca;
      modelo = rule.models[0];
    }
  }

  if (rawText.includes("LENOVO")) marca = "LENOVO";
  else if (rawText.includes("SAMSUNG")) marca = "SAMSUNG";
  else if (rawText.includes("EPSON")) marca = "EPSON";
  else if (rawText.includes("FASE")) marca = "@FASE";
  else if (rawText.includes("LEXMARK")) marca = "LEXMARK";
  else if (rawText.includes("RICOH")) marca = "RICOH";
  else if (rawText.includes("BROTHER")) marca = "BROTHER";
  else if (rawText.includes("DELL")) marca = "DELL";
  else if (rawText.includes("HP ") || rawText.includes("HP INC") || rawText.includes("PRO SFF") || rawText.includes("ELITE SFF") || rawText.includes("PRODESK")) marca = "HP";

  for (const mRule of LABEL_MODEL_RULES) {
    if (mRule.keywords.some(kw => rawText.includes(kw))) {
      equipo = mRule.equipo;
      marca = mRule.marca;
      modelo = mRule.modelo;
      break;
    }
  }

  if (!equipo) {
    if (rawText.includes("MONITOR") || rawText.includes("DISPLAY") || rawText.includes("PANTALLA")) equipo = "MONITOR";
    else if (rawText.includes("DESKTOP") || rawText.includes("COMPUTER")) equipo = "CPU";
    else if (rawText.includes("UPS") || rawText.includes("ACUMULADOR")) equipo = "UPS";
    else if (rawText.includes("ESTABILIZADOR")) equipo = "ESTABILIZADOR";
    else if (rawText.includes("SCANNER") || rawText.includes("ESCANER")) equipo = "ESCANER";
    else if (rawText.includes("PRINTER") || rawText.includes("IMPRESORA")) equipo = "IMPRESORA";
    else if (rawText.includes("PROJECTOR") || rawText.includes("PROYECTOR")) equipo = "PROYECTOR";
    else if (rawText.includes("KEYBOARD") || rawText.includes("TECLADO")) equipo = "TECLADO";
  }

  const found = Boolean(serie || equipo || marca || modelo);
  const parts = [];
  if (serie) parts.push(`Serie: ${serie}`);
  if (equipo) parts.push(`Equipo: ${equipo}`);
  if (marca) parts.push(`Marca: ${marca}`);
  if (modelo) parts.push(`Modelo: ${modelo}`);

  return { found, serie, equipo, marca, modelo, summary: parts.join(" | ") };
}

async function syncCloud(manual) {
  if (isSyncing) return;
  isSyncing = true;
  const status = document.getElementById("cloud-status");
  if (manual) {
    status.innerHTML = `<span class="live-dot"></span>Actualizando progreso en vivo...`;
  }

  try {
    const r = await fetch(`${PERMANENT_SHEETS_URL}?t=${Date.now()}`);
    const data = await r.json();
    if (data.status === "ok" && Array.isArray(data.registros)) {
      cloudRecords = data.registros.filter(rec =>
        (rec.equipo && String(rec.equipo).trim() !== "") ||
        (rec.serie && String(rec.serie).trim() !== "")
      );
      hasInitialCloudSync = true;
      refreshDirectoryDatalists();

      if (offlineQueue.length === 0 && sessionRecords.length > 0) {
        const cloudIds = new Set(cloudRecords.map(x => Number(x.id)));
        const cloudSeries = new Set(
          cloudRecords
            .map(x => String(x.serie || "").trim().toUpperCase())
            .filter(s => !EMPTY_CODE_TOKENS.has(s))
        );
        const pruned = sessionRecords.filter(loc =>
          cloudIds.has(Number(loc.id)) ||
          (!EMPTY_CODE_TOKENS.has(String(loc.serie || "").toUpperCase()) && cloudSeries.has(String(loc.serie || "").toUpperCase()))
        );
        if (pruned.length !== sessionRecords.length) {
          sessionRecords = pruned;
          localStorage.setItem("unprg_session_v10", JSON.stringify(sessionRecords));
        }
      }

      const hora = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      status.innerHTML = `<span class="live-dot"></span>En Vivo: ${cloudRecords.length} nuevos compartidos`;
      document.getElementById("last-sync-time").textContent = `Sincronizado: ${hora}`;
      updateCorrelativeID();
      renderLiveFeed();
      validateCodes();
    }
  } catch (e) {
    status.textContent = "⚠️ Sin conexión temporal (guardando local)";
  } finally {
    isSyncing = false;
  }
}

async function saveEquipment() {
  if (!currentUser) {
    document.getElementById("login-screen").style.display = "flex";
    return;
  }

  const rawPat = sanitizeCode(document.getElementById("cod-patrimonial").value);
  const rawSer = sanitizeCode(document.getElementById("serie").value);

  const rec = {
    id: parseInt(document.getElementById("id-equipo").value, 10) || 408,
    equipo: document.getElementById("equipo").value.trim().toUpperCase(),
    codPatrimonial: rawPat === "SIN CÓDIGO" ? "SIN CODIGO" : rawPat,
    marca: document.getElementById("marca").value.trim().toUpperCase(),
    modelo: document.getElementById("modelo").value.trim().toUpperCase(),
    serie: rawSer,
    facultad: document.getElementById("facultad").value.trim().toUpperCase(),
    area: document.getElementById("area").value.trim().toUpperCase(),
    registrador: currentUser
  };

  const missing = [];
  if (!rec.facultad) missing.push("FACULTAD / DEPENDENCIA");
  if (!rec.area) missing.push("ÁREA / AMBIENTE");
  if (!rec.codPatrimonial) missing.push("CÓDIGO PATRIMONIAL (o toca SIN CODIGO)");
  if (!rec.serie) missing.push("NÚMERO DE SERIE (o toca SIN SERIE)");
  if (!rec.equipo) missing.push("TIPO DE EQUIPO");
  if (!rec.marca) missing.push("MARCA");
  if (!rec.modelo) missing.push("MODELO");

  if (missing.length > 0) {
    alert(`⛔ Todos los campos son obligatorios.\nFalta completar:\n• ${missing.join("\n• ")}`);
    return;
  }

  if (!isValidPatrimonialFormat(rec.codPatrimonial)) {
    alert("⛔ El Código Patrimonial debe tener exactamente 5 dígitos, guion y 2 dígitos (ej. 77797-18) o usar el botón SIN CODIGO.");
    document.getElementById("cod-patrimonial").focus();
    return;
  }

  if (!EMPTY_CODE_TOKENS.has(rec.serie)) {
    const lenSpec = getExpectedLengthRangeForCurrentInput(rec.serie);
    if (lenSpec && (rec.serie.length < lenSpec.min || rec.serie.length > lenSpec.max)) {
      alert(`⛔ La Serie "${rec.serie}" tiene ${rec.serie.length} caracteres y para ${lenSpec.source} debe tener exactamente ${lenSpec.min === lenSpec.max ? lenSpec.min : `${lenSpec.min} a ${lenSpec.max}`} caracteres.`);
      document.getElementById("serie").focus();
      return;
    }
  }

  const btnSave = document.getElementById("btn-save");
  btnSave.disabled = true;
  btnSave.textContent = "⏳ GUARDANDO...";

  learnLocation(rec.facultad, rec.area);

  sessionRecords.unshift(rec);
  localStorage.setItem("unprg_session_v10", JSON.stringify(sessionRecords));
  renderLiveFeed();
  showSavedModal(rec);
  playBeep(1150, 110);

  document.getElementById("cod-patrimonial").value = "";
  const serInp = document.getElementById("serie");
  serInp.value = "";
  serInp.removeAttribute("maxlength");
  document.getElementById("serie-prefix-chips").innerHTML = "";
  document.getElementById("serie-pattern-tip").style.display = "none";
  document.getElementById("alert-auto").style.display = "none";
  document.getElementById("alert-ocr").style.display = "none";
  document.getElementById("alert-pat-warn").style.display = "none";

  if (!document.getElementById("lock-equipment").checked) {
    document.getElementById("equipo").value = "";
    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    updateHelperChips();
  }

  if (!document.getElementById("lock-loc").checked) {
    document.getElementById("area").value = "";
  }

  updateCorrelativeID();
  btnSave.disabled = false;
  btnSave.textContent = "💾 GUARDAR EN EXCEL COMPARTIDO";

  const status = document.getElementById("cloud-status");
  status.innerHTML = `<span class="live-dot"></span>Sincronizando ID #${rec.id} en segundo plano...`;

  try {
    const res = await fetch(PERMANENT_SHEETS_URL, {
      method: "POST",
      body: JSON.stringify(rec)
    });
    const out = await res.json();
    if (out.result === "duplicate_serie") {
      closeSavedModal();
      alert(`⛔ Otro compañero acaba de registrar esa misma Serie (${rec.serie}).`);
      sessionRecords = sessionRecords.filter(x => x.id !== rec.id);
      localStorage.setItem("unprg_session_v10", JSON.stringify(sessionRecords));
    } else {
      if (out.id) {
        rec.id = Number(out.id);
        const idx = sessionRecords.findIndex(x => x.serie === rec.serie && x.codPatrimonial === rec.codPatrimonial);
        if (idx >= 0) sessionRecords[idx].id = rec.id;
        localStorage.setItem("unprg_session_v10", JSON.stringify(sessionRecords));
      }
      cloudRecords.push(rec);
    }
    await syncCloud(false);
  } catch (e) {
    offlineQueue.push(rec);
    localStorage.setItem("unprg_offline_v10", JSON.stringify(offlineQueue));
    updateOfflineUI();
    status.textContent = "📥 Guardado en celular (pendiente de subir por señal)";
  }

  updateCorrelativeID();
  renderLiveFeed();
}

async function flushOffline() {
  if (offlineQueue.length === 0) return;
  const pending = [];
  for (const item of offlineQueue) {
    try {
      await fetch(PERMANENT_SHEETS_URL, { method: "POST", body: JSON.stringify(item) });
    } catch (e) {
      pending.push(item);
    }
  }
  offlineQueue = pending;
  localStorage.setItem("unprg_offline_v10", JSON.stringify(offlineQueue));
  updateOfflineUI();
  await syncCloud(true);
}

function updateOfflineUI() {
  document.getElementById("offline-num").textContent = offlineQueue.length;
  document.getElementById("btn-offline").style.display = offlineQueue.length > 0 ? "flex" : "none";
}

function updateCorrelativeID() {
  let maxId = 407;
  cloudRecords.forEach(r => { if (Number(r.id) > maxId) maxId = Number(r.id); });
  if (!hasInitialCloudSync || offlineQueue.length > 0) {
    sessionRecords.forEach(r => { if (Number(r.id) > maxId) maxId = Number(r.id); });
  }
  const next = maxId + 1;
  document.getElementById("id-equipo").value = next;
  document.getElementById("id-display").textContent = next;
  document.getElementById("badge-total").textContent = `${maxId} total`;
  document.getElementById("stat-total-global").textContent = maxId;
}

function getMergedLiveRecords() {
  const buildUniqueKey = (r) => {
    const ser = String(r.serie || "").trim().toUpperCase();
    const pat = String(r.codPatrimonial || "").trim().toUpperCase();
    if (!EMPTY_CODE_TOKENS.has(ser)) return `SER:${ser}`;
    return `ID:${r.id}|PAT:${pat}`;
  };

  const myMap = new Map();
  sessionRecords.forEach(r => {
    if (!r || (!r.equipo && !r.serie)) return;
    myMap.set(buildUniqueKey(r), r);
  });

  const map = new Map();
  cloudRecords.forEach(r => {
    if (!r || (!r.equipo && !r.serie)) return;
    const key = buildUniqueKey(r);
    const localMatch = myMap.get(key);
    map.set(key, {
      ...r,
      registrador: r.registrador || (localMatch ? localMatch.registrador : "EQUIPO"),
      isMine: Boolean(localMatch)
    });
  });

  if (!hasInitialCloudSync || offlineQueue.length > 0) {
    sessionRecords.forEach(r => {
      if (!r || (!r.equipo && !r.serie)) return;
      const key = buildUniqueKey(r);
      if (!map.has(key)) {
        map.set(key, { ...r, registrador: r.registrador || currentUser || "TÚ", isMine: true });
      }
    });
  }

  const list = Array.from(map.values()).sort((a, b) => Number(b.id) - Number(a.id));

  const patCounts = {};
  list.forEach(r => {
    const p = String(r.codPatrimonial || "").trim().toUpperCase();
    if (!EMPTY_CODE_TOKENS.has(p)) {
      patCounts[p] = (patCounts[p] || 0) + 1;
    }
  });

  list.forEach(r => {
    const p = String(r.codPatrimonial || "").trim().toUpperCase();
    r.isRepeatedPat = !EMPTY_CODE_TOKENS.has(p) && (patCounts[p] > 1 || INITIAL_PATRIMONIALS.has(p));
  });

  return list;
}

function renderLiveFeed() {
  const merged = getMergedLiveRecords();
  const query = (document.getElementById("search-live").value || "").trim().toUpperCase();

  const myCount = merged.filter(r => String(r.registrador).toUpperCase() === currentUser || r.isMine).length;
  const dupPatCount = merged.filter(r => r.isRepeatedPat).length;

  document.getElementById("stat-cloud-new").textContent = merged.length;
  document.getElementById("stat-my-count").textContent = myCount;
  document.getElementById("stat-dup-pat").textContent = dupPatCount;

  const filtered = query
    ? merged.filter(r =>
        String(r.id).includes(query) ||
        String(r.registrador).toUpperCase().includes(query) ||
        String(r.equipo).toUpperCase().includes(query) ||
        String(r.marca).toUpperCase().includes(query) ||
        String(r.modelo).toUpperCase().includes(query) ||
        String(r.codPatrimonial).toUpperCase().includes(query) ||
        String(r.serie).toUpperCase().includes(query) ||
        String(r.facultad).toUpperCase().includes(query) ||
        String(r.area).toUpperCase().includes(query)
      )
    : merged;

  const infoEl = document.getElementById("visible-rows-info");
  if (infoEl) {
    infoEl.textContent = `Mostrando ${filtered.length} de ${merged.length} registros completos`;
  }

  if (filtered.length === 0) {
    document.getElementById("tbody-recent").innerHTML =
      `<tr><td colspan="7" style="text-align:center; color:var(--muted); padding:14px;">No hay registros que coincidan con la búsqueda.</td></tr>`;
    return;
  }

  document.getElementById("tbody-recent").innerHTML = filtered.map(r => `
    <tr class="${r.isRepeatedPat ? 'row-dup-pat' : ''}">
      <td><b>${r.id}</b></td>
      <td><span class="tag-user">👤 ${r.registrador || "EQUIPO"}</span></td>
      <td><b>${r.equipo || ""}</b><br><span style="color:var(--muted); font-size:0.74rem;">${r.marca || ""} ${r.modelo || ""}</span></td>
      <td><b>${r.codPatrimonial || "SIN CODIGO"}</b>${r.isRepeatedPat ? '<br><span style="font-size:0.68rem; color:#fca5a5;">⚠️ PAT. REPETIDO</span>' : ''}</td>
      <td>${r.serie || "SIN SERIE"}</td>
      <td><b>${r.facultad || ""}</b><br><span style="color:#bae6fd; font-size:0.74rem;">${r.area || ""}</span></td>
      <td><button type="button" class="btn-edit-row" onclick="openEditModal(${r.id})">✏️ Editar</button></td>
    </tr>
  `).join("");
}

function downloadCSV() {
  const merged = getMergedLiveRecords();
  if (merged.length === 0) return alert("No hay registros nuevos aún.");
  const head = ["ID", "EQUIPO", "COD PATRIMONIAL", "MARCA", "MODELO", "SERIE", "FACULTAD", "AREA", "REGISTRADOR", "PATRIMONIAL REPETIDO"];
  const lines = merged.map(r => [
    r.id, r.equipo, r.codPatrimonial, r.marca, r.modelo, r.serie, r.facultad, r.area,
    r.registrador || "EQUIPO", r.isRepeatedPat ? "SI" : "NO"
  ].map(v => `"${String(v || "").replace(/"/g, '""')}"`).join(","));
  const blob = new Blob(["\uFEFF" + [head.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `inventario_unprg_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
}

function playBeep(freq, ms) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.value = freq;
    osc.connect(ctx.destination);
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, ms);
  } catch (e) {}
}

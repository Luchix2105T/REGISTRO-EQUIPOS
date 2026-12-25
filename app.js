const PERMANENT_SHEETS_URL = "https://script.google.com/macros/s/AKfycbz1xYqVB_M7kufxGUmafP2xLyrpOvoa6U1Gc9wDH0S2oVmZQhOyzyOCD71oQNLmRb6t/exec";

// Lista de respaldo (sin contraseñas) si aún no responde la nube
let availableUsers = [
  { name: "LUIS", role: "editor" },
  { name: "DAMIAN", role: "editor" },
  { name: "ANGELES", role: "editor" },
  { name: "FERNANDO", role: "editor" },
  { name: "JOHAN", role: "editor" },
  { name: "JEANCARLOS", role: "editor" },
  { name: "HUGO", role: "editor" },
  { name: "BENJAMIN", role: "editor" },
  { name: "ERICK", role: "editor" },
  { name: "LORENZO", role: "editor" },
  { name: "SUPERVISOR", role: "readonly" }
];

const EMPTY_CODE_TOKENS = new Set([
  "", "S/N", "SIN SERIE", "SIN CODIGO", "SIN CÓDIGO", "NO SE VISUALIZA", "EN MANTENIMIENTO"
]);

// DIRECTORIO OFICIAL UNPRG COMPLETO + ESCRITURA LIBRE TOTAL
const BASE_UNPRG_DIRECTORY = {
  "RECTORADO": [
    "SECRETARIA RECTORADO", "SECRETARIA GENERAL", "UNIDAD DE TRAMITE DOCUMENTARIO (MESA DE PARTES CENTRAL)",
    "OFICINA DE ADMINISTRACION DOCUMENTARIA Y ARCHIVO", "OFICINA DE GRADOS Y TITULOS",
    "ASAMBLEA UNIVERSITARIA", "CONSEJO UNIVERSITARIO", "PROYECTOS Y CONVENIOS"
  ],
  "ORGANOS ESPECIALES": [
    "DEFENSORIA UNIVERSITARIA", "TRIBUNAL DE HONOR UNIVERSITARIO", "COMISION PERMANENTE DE FISCALIZACION",
    "COMITE ELECTORAL UNIVERSITARIO (CEU)", "PROGRAMA DE INSERCION LABORAL Y SEGUIMIENTO AL EGRESADO"
  ],
  "ORGANO DE CONTROL INSTITUCIONAL (OCI)": ["JEFATURA", "SECRETARIA", "AUDITORIA Y CONTROL"],
  "DIRECCION GENERAL DE ADMINISTRACION (DGA)": [
    "DIRECCION DGA", "SECRETARIA DGA", "UNIDAD DE ABASTECIMIENTO (ALMACEN, COMPRAS, MARGESI)",
    "UNIDAD DE PROGRAMACION (UP)", "UNIDAD DE PATRIMONIO", "UNIDAD DE CONTABILIDAD",
    "UNIDAD DE TESORERIA", "UNIDAD EJECUTORA DE INVERSIONES (UEI)", "UNIDAD DE SERVICIOS GENERALES (USG)",
    "OFICINA CENTRAL DE TRANSPORTES", "OFICINA CENTRAL DE OBRAS", "UNIDAD DE RECURSOS HUMANOS",
    "REMUNERACIONES (PLANILLAS, CONSTANCIAS)", "CAPACITACION", "CONTROL DE PERSONAL (SEGURIDAD Y VIGILANCIA)",
    "OFICINA DE ESCALAFON Y EVALUACION DOCUMENTARIA"
  ],
  "OFICINA DE TECNOLOGIAS DE LA INFORMACION (OTI)": [
    "JEFATURA", "SECRETARIA", "AREA ADMINISTRATIVA", "DESARROLLO WEB", "DATA CENTER",
    "SOPORTE TECNICO", "REDES", "ALMACEN PRINCIPAL",
    "RED TELEMATICA - CONECTIVIDAD, REDES Y SOPORTE",
    "RED TELEMATICA - SEGURIDAD, SERVIDORES Y BASE DE DATOS"
  ],
  "OFICINA DE PLANEAMIENTO Y PRESUPUESTO (OPP)": [
    "JEFATURA", "SECRETARIA", "UNIDAD DE PLANEAMIENTO Y PRESUPUESTO",
    "UNIDAD DE MODERNIZACION", "UNIDAD FORMULADORA", "UNIDAD DE ESTADISTICA"
  ],
  "ORGANOS DE ASESORAMIENTO": [
    "OFICINA DE ASESORIA JURIDICA", "OFICINA DE GESTION DE LA CALIDAD",
    "OFICINA DE COOPERACION Y RELACIONES INTERNACIONALES",
    "OFICINA DE COMUNICACION E IMAGEN INSTITUCIONAL (OCEII)", "RADIO UNIVERSITARIA - CABINA"
  ],
  "VICERRECTORADO ACADEMICO (VRACAD)": [
    "SECRETARIA VRACAD", "COMISION PERMANENTE", "OFICINA DE REGISTROS ACADEMICOS",
    "DIRECCION DE ADMISION", "DIRECCION DE SERVICIOS ACADEMICOS (DSA)",
    "UNIDAD DEL SISTEMA DE BIBLIOTECAS / BIBLIOTECA CENTRAL", "CENTRO DE IDIOMAS",
    "DIRECCION DE RESPONSABILIDAD SOCIAL UNIVERSITARIA (DRSU)",
    "UNIDAD DE PRODUCCION Y SERVICIOS ACADEMICOS (IMPRESIONES)",
    "DIRECCION DE BIENESTAR UNIVERSITARIO (DBU)", "UNIDAD DE SERVICIOS SOCIALES",
    "UNIDAD DE RECREACION Y DEPORTE DE ALTA COMPETENCIA", "SERVICIO MEDICO",
    "COMEDOR UNIVERSITARIO", "CENTRO PRE UNIVERSITARIO (CPU)"
  ],
  "VICERRECTORADO DE INVESTIGACION (VRIN)": [
    "SECRETARIA VRIN", "OFICINA DE PROYECCION SOCIAL Y EXTENSION UNIVERSITARIA",
    "DIRECCION DE PRODUCCION DE BIENES Y SERVICIOS", "DIRECCION DE INCUBADORA DE EMPRESAS",
    "DIRECCION DE INNOVACION Y TRANSFERENCIA TECNOLOGICA", "INSTITUTO DE INVESTIGACION",
    "UNIDAD DE EDITORIAL UNIVERSITARIA"
  ],
  "ESCUELA DE POSGRADO (EPG)": [
    "DIRECCION EPG", "SECRETARIA", "SECRETARIA DIRECCION DE ESCUELA",
    "CONTABILIDAD (EPG)", "SOPORTE Y LABORATORIO DE COMPUTO"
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

const COMMON_MODELS = {
  "CPU": ["PRODESK 600 G2 SFF", "ELITEDESK 800 G2 SFF", "PRODESK 600 G4 SFF", "PRODESK 400 G7 SFF", "PRO SFF 400 G9", "ELITE SFF 800 G9", "OPTIPLEX 7040/7050 SFF (D11S)", "PRO MAX SLIM (FCS1250)"],
  "MONITOR": ["PRODISPLAY P17A", "V241P", "P223", "ELITEDISPLAY E233", "V214A", "P24 G4", "P24 G5 FHD (HSD-0131-K)", "SERIES 5 PRO 527PU", "THINKVISION E24-28", "THINKVISION E24-29", "C24-40", "S24D400GAL"],
  "TECLADO": ["KU-1469", "KBAR211", "HP 125 (TPA-P001K / TPA-D005K)", "HP 225 (TPA-L001K)", "320K (HSA-C001K)", "TPA-D002K", "KB216 (KB216T)"],
  "UPS": ["UPS AUR-650-LCD-USB", "UPS AUR-1000-LCD-USB"],
  "ESTABILIZADOR": ["ESTABILIZADOR FXE-10", "ESTABILIZADOR FES10"],
  "IMPRESORA": ["ECOTANK L350", "ECOTANK L355", "ECOTANK L555", "ECOTANK M105", "ECOTANK L575", "ECOTANK L3250", "ECOTANK L5590", "ECOTANK L14150", "WORKFORCE PRO WF-5890", "WORKFORCE PRO WF-C5891", "WORKFORCE PRO EM-C8100", "MX826", "MP 2555", "SMART TANK 530", "DCP-T820DW"],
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

const SERIES_PATTERNS = [
  // === CPUs ===
  { prefixes: ["USH709", "USH"], suggestPrefixes: ["USH709"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "USH709 + [4 car.]", equipo: "CPU", marca: "HP", models: ["PRODESK 600 G2 SFF"] },
  { prefixes: ["MXL636", "MXL637", "MXL639", "MXL63"], suggestPrefixes: ["MXL6371", "MXL6392", "MXL636"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "MXL6371 / MXL6392 + [3 car.]", equipo: "CPU", marca: "HP", models: ["ELITEDESK 800 G2 SFF"] },
  { prefixes: ["MXL8151", "MXL815"], suggestPrefixes: ["MXL8151"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "MXL8151 + [3 car.]", equipo: "CPU", marca: "HP", models: ["ELITEDESK 800 G3 SFF"] },
  { prefixes: ["MXL8282", "MXL828"], suggestPrefixes: ["MXL8282"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "MXL8282 + [3 car.]", equipo: "CPU", marca: "HP", models: ["PRODESK 400 G5 SFF"] },
  { prefixes: ["MXL835", "MXL930", "MXL935", "MXL936", "MXL83", "MXL93"], suggestPrefixes: ["MXL8351", "MXL9303", "MXL9353"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "MXL8351 / MXL9303 + [3 car.]", equipo: "CPU", marca: "HP", models: ["PRODESK 600 G4 SFF"] },
  { prefixes: ["MXL3461", "MXL346"], suggestPrefixes: ["MXL3461"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "MXL3461 + [3 car.]", equipo: "CPU", marca: "HP", models: ["PRODESK 600 G1 SFF"] },
  { prefixes: ["MXL2012", "MXL201"], suggestPrefixes: ["MXL2012"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "MXL2012 + [3 car.]", equipo: "CPU", marca: "HP", models: ["PRO 3400 SERIES MT"] },
  { prefixes: ["MXJ8180", "MXJ818"], suggestPrefixes: ["MXJ8180"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "MXJ8180 + [3 car.]", equipo: "CPU", marca: "HP", models: ["COMPAQ DC5750"] },
  { prefixes: ["1CZ119", "1CZ221", "1CZ"], suggestPrefixes: ["1CZ11909", "1CZ22104"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "1CZ11909 / 1CZ22104 + [2 car.]", equipo: "CPU", marca: "HP", models: ["PRODESK 400 G7 SFF"] },
  { prefixes: ["4CE251", "4CE315", "4CE323", "4CE324", "4CE343", "4CE437", "4CE504", "4CE508", "4CE513", "4CE522", "4CE526", "4CE"], suggestPrefixes: ["4CE513BW", "4CE526D2", "4CE522BM", "4CE437BN", "4CE504BB", "4CE323D"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "4CE513BW / 4CE526D2 + [2 car.]", equipo: "CPU", marca: "HP", models: ["PRO SFF 400 G9"] },
  { prefixes: ["MXL439", "MXL441", "MXL4"], suggestPrefixes: ["MXL4413", "MXL4394"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "MXL4413 / MXL4394 + [3 car.]", equipo: "CPU", marca: "HP", models: ["ELITE SFF 800 G9"] },
  { prefixes: ["1W6M"], suggestPrefixes: ["1W6MXG2"], minLen: 7, maxLen: 7, expectedLen: "7 car.", templateHint: "1W6MXG2", equipo: "CPU", marca: "DELL", models: ["OPTIPLEX 7040/7050 SFF (D11S)"] },
  { prefixes: ["8D8"], suggestPrefixes: ["8D8MHQ2", "8D8JHQ2"], minLen: 7, maxLen: 7, expectedLen: "7 car.", templateHint: "8D8 + [4 car.]", equipo: "CPU", marca: "DELL", models: ["OPTIPLEX XE2"] },
  { prefixes: ["MJ01", "WJ01"], suggestPrefixes: ["MJ01FSC", "WJ01FSC"], minLen: 8, maxLen: 8, expectedLen: "8 car.", templateHint: "MJ01 + [4 car.]", equipo: "CPU", marca: "LENOVO", models: ["THINKCENTRE M73"] },

  // === LAPTOPS ===
  { prefixes: ["PF-2N", "PF-2B", "PF-2"], suggestPrefixes: ["PF-2N1", "PF-2N2", "PF-2N4"], minLen: 9, maxLen: 9, expectedLen: "9 car.", templateHint: "PF-2N + [4 car.]", equipo: "LAPTOP", marca: "LENOVO", models: ["THINKPAD L14 GEN1"] },
  { prefixes: ["5CG538", "5CG544", "5CG5"], suggestPrefixes: ["5CG5384", "5CG5440"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "5CG5384 / 5CG5440 + [3 car.]", equipo: "LAPTOP", marca: "HP", models: ["HP 240 G4"] },
  { prefixes: ["5CG819", "5CG8"], suggestPrefixes: ["5CG8196"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "5CG8196 + [3 car.]", equipo: "LAPTOP", marca: "HP", models: ["PROBOOK 650 G3"] },
  { prefixes: ["CND9313", "CND931"], suggestPrefixes: ["CND9313"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CND9313 + [3 car.]", equipo: "LAPTOP", marca: "HP", models: ["HP 15-DA0029LA"] },

  // === MONITORES ===
  { prefixes: ["3CQ534", "3CQ53"], suggestPrefixes: ["3CQ5340KGS"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "3CQ5340KGS", equipo: "MONITOR", marca: "HP", models: ["PRODISPLAY P17A"] },
  { prefixes: ["3CQ603", "3CQ607", "3CQ60"], suggestPrefixes: ["3CQ60702", "3CQ60326NM"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "3CQ60702 + [2 car.]", equipo: "MONITOR", marca: "HP", models: ["V241P"] },
  { prefixes: ["6CM805", "6CM8"], suggestPrefixes: ["6CM8051"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "6CM8051 + [3 car.]", equipo: "MONITOR", marca: "HP", models: ["V203P"] },
  { prefixes: ["CNK805"], suggestPrefixes: ["CNK805098S"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CNK805098S", equipo: "MONITOR", marca: "HP", models: ["P223"] },
  { prefixes: ["CNK7501", "CNK750"], suggestPrefixes: ["CNK7501"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CNK7501 + [3 car.]", equipo: "MONITOR", marca: "HP", models: ["V244H"] },
  { prefixes: ["CNC146R", "CNC146"], suggestPrefixes: ["CNC146R"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CNC146R + [3 car.]", equipo: "MONITOR", marca: "HP", models: ["S1933"] },
  { prefixes: ["CNC325P", "CNC325"], suggestPrefixes: ["CNC325P"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CNC325P + [3 car.]", equipo: "MONITOR", marca: "HP", models: ["HSTND-3481-A"] },
  { prefixes: ["3CQ8261", "3CQB261", "3CQ826", "3CQ8"], suggestPrefixes: ["3CQ8261K"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "3CQ8261K + [2 car.]", equipo: "MONITOR", marca: "HP", models: ["ELITEDISPLAY E233"] },
  { prefixes: ["CNC8371", "CNC8372", "CNC837"], suggestPrefixes: ["CNC83718", "CNC83719", "CNC8372"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CNC83718 / CNC83719 + [2 car.]", equipo: "MONITOR", marca: "HP", models: ["E233"] },
  { prefixes: ["CNC8222", "CNC822", "CNC82"], suggestPrefixes: ["CNC8222"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CNC8222 + [3 car.]", equipo: "MONITOR", marca: "HP", models: ["V214A"] },
  { prefixes: ["3CM1122", "3CM112"], suggestPrefixes: ["3CM1122L", "3CM1122R"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "3CM1122 + [3 car.]", equipo: "MONITOR", marca: "HP", models: ["P22H G4"] },
  { prefixes: ["3CM226"], suggestPrefixes: ["3CM2262PZ"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "3CM2262PZ + [1 car.]", equipo: "MONITOR", marca: "HP", models: ["P24 G4"] },
  { prefixes: ["3CM246", "3CM314", "3CM321", "3CM333", "3CM"], suggestPrefixes: ["3CM2460J", "3CM3140", "3CM32114"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "3CM2460J / 3CM3140 + [2 car.]", equipo: "MONITOR", marca: "HP", models: ["P24 G5 FHD (HSD-0131-K)"] },
  { prefixes: ["CNC450", "CNC451", "CNC502", "CNC45", "CNC50"], suggestPrefixes: ["CNC45002", "CNC4510P", "CNC50222", "CNC50223"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CNC45002 / CNC50222 + [2 car.]", equipo: "MONITOR", marca: "HP", models: ["SERIES 5 PRO 527PU"] },
  { prefixes: ["1C63D0MAR3LAVVM6", "1C63D", "1C63"], suggestPrefixes: ["1C63D0MAR3LAVVM6"], minLen: 20, maxLen: 20, expectedLen: "20 car.", templateHint: "1C63D0MAR3LAVVM6 + [4 núm.]", equipo: "MONITOR", marca: "LENOVO", models: ["THINKVISION E24-28"] },
  { prefixes: ["1S63D0MAR3LAVVM6", "1S63D", "1S63"], suggestPrefixes: ["1S63D0MAR3LAVVM6"], minLen: 20, maxLen: 20, expectedLen: "20 car.", templateHint: "1S63D0MAR3LAVVM6 + [4 núm.]", equipo: "MONITOR", marca: "LENOVO", models: ["THINKVISION E24-29"] },
  { prefixes: ["VTS37", "VTS"], suggestPrefixes: ["VTS37"], minLen: 8, maxLen: 8, expectedLen: "8 car.", templateHint: "VTS37 + [3 núm.]", equipo: "MONITOR", marca: "LENOVO", models: ["THINKVISION T24V-30"] },
  { prefixes: ["V5285", "V5286", "V528"], suggestPrefixes: ["V5285", "V5286"], minLen: 8, maxLen: 8, expectedLen: "8 car.", templateHint: "V5285 / V5286 + [3 núm.]", equipo: "MONITOR", marca: "LENOVO", models: ["LT2013SWA"] },
  { prefixes: ["V9-0DW1", "V9-0DW2", "V9-0DW", "V9-"], suggestPrefixes: ["V9-0DW1", "V9-0DW2"], minLen: 9, maxLen: 9, expectedLen: "9 car.", templateHint: "V9-0DW1 / V9-0DW2 + [2 car.]", equipo: "MONITOR", marca: "LENOVO", models: ["C24-40"] },
  { prefixes: ["V90DW1", "V90DW2", "V90DX1", "V90D"], suggestPrefixes: ["V90DW1", "V90DW2"], minLen: 8, maxLen: 8, expectedLen: "8 car.", templateHint: "V90DW1 / V90DW2 + [2 car.]", equipo: "MONITOR", marca: "LENOVO", models: ["C24-40"] },
  { prefixes: ["0WUXHNAY3", "0WUXHNAY4", "0WUXHNAY5", "0WUXHNAY6", "0WUX", "OWUX"], suggestPrefixes: ["0WUXHNAY400", "0WUXHNAY500", "0WUXHNAY600"], minLen: 15, maxLen: 15, expectedLen: "15 car.", templateHint: "0WUXHNAY + [3 lote] + [4 car.]", equipo: "MONITOR", marca: "SAMSUNG", models: ["S24D400GAL"] },
  { prefixes: ["ZZSXH4Z", "ZZSX"], suggestPrefixes: ["ZZSXH4ZH"], minLen: 15, maxLen: 15, expectedLen: "15 car.", templateHint: "ZZSXH4Z + [8 car.]", equipo: "MONITOR", marca: "SAMSUNG", models: ["LS22F350FHLXPE"] },

  // === TECLADOS ===
  { prefixes: ["BEXJL0BTJC", "BKJL0BTJC"], suggestPrefixes: ["BEXJL0BTJC"], minLen: 14, maxLen: 14, expectedLen: "14 car.", templateHint: "BEXJL0BTJC + [4 car.]", equipo: "TECLADO", marca: "HP", models: ["KBAR211"] },
  { prefixes: ["BEXJL0B5Y", "BECJL0B5Y", "BEXJL0BVB", "BEXJL0B"], suggestPrefixes: ["BEXJL0B5YB2"], minLen: 14, maxLen: 14, expectedLen: "14 car.", templateHint: "BEXJL0B5YB2 + [3 car.]", equipo: "TECLADO", marca: "HP", models: ["KU-1469"] },
  { prefixes: ["7CL117", "7CL120", "7CL317", "BJRNH0B9HF"], suggestPrefixes: ["7CL11706", "7CL12000", "BJRNH0B9HF"], minLen: 10, maxLen: 14, expectedLen: "10 o 14 car.", templateHint: "7CL11706 / 7CL12000 + [2 car.]", equipo: "TECLADO", marca: "HP", models: ["HSA-C001K"] },
  { prefixes: ["BKTAR0AWY", "9CT517"], suggestPrefixes: ["BKTAR0AWYKWD", "9CT5170"], minLen: 10, maxLen: 14, expectedLen: "10 o 14 car.", templateHint: "BKTAR0AWYKWD + [2 car.]", equipo: "TECLADO", marca: "HP", models: ["TPA-D005K"] },
  { prefixes: ["BKTAR0DTJJ", "BKTAR0D42K", "9CP410"], suggestPrefixes: ["BKTAR0DTJJ9", "9CP410P"], minLen: 10, maxLen: 14, expectedLen: "10 o 14 car.", templateHint: "BKTAR0DTJJ9 + [3 car.]", equipo: "TECLADO", marca: "HP", models: ["TPA-P001K"] },
  { prefixes: ["BKTAR0CCPK", "BKTAR0CCPI", "BKTAR0CCPJ", "BKTAR0CCP"], suggestPrefixes: ["BKTAR0CCPK05", "BKTAR0CCPKQ"], minLen: 14, maxLen: 14, expectedLen: "14 car.", templateHint: "BKTAR0CCPK05 + [2 car.]", equipo: "TECLADO", marca: "HP", models: ["HP 125 (TPA-P001K / TPA-D005K)"] },
  { prefixes: ["BAUDU0", "BAUDU"], suggestPrefixes: ["BAUDU0HVBY4"], minLen: 14, maxLen: 14, expectedLen: "14 car.", templateHint: "BAUDU0HVBY4 + [3 car.]", equipo: "TECLADO", marca: "HP", models: ["KB-0316"] },
  { prefixes: ["BDMEP0", "BDMEP"], suggestPrefixes: ["BDMEP0CVB5K"], minLen: 14, maxLen: 14, expectedLen: "14 car.", templateHint: "BDMEP0 + [8 car.]", equipo: "TECLADO", marca: "HP", models: ["KB-1156"] },
  { prefixes: ["55F01", "55F04", "55S06"], suggestPrefixes: ["55F04", "55F01", "55S06"], suffixAnchor: "A00", minLen: 11, maxLen: 13, expectedLen: "11 o 13 car.", templateHint: "55F04 + [3 car.] + A00", equipo: "TECLADO", marca: "DELL", models: ["KB216 (KB216T)"] },

  // === IMPRESORAS Y ESCÁNERES ===
  { prefixes: ["XBJZ"], suggestPrefixes: ["XBJZ04"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "XBJZ + [6 núm.]", equipo: "IMPRESORA", marca: "EPSON", models: ["WORKFORCE PRO WF-5890"] },
  { prefixes: ["XCRC"], suggestPrefixes: ["XCRC00"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "XCRC00 + [4 núm.]", equipo: "IMPRESORA", marca: "EPSON", models: ["WORKFORCE PRO WF-C5891"] },
  { prefixes: ["XCVD"], suggestPrefixes: ["XCVD00"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "XCVD00 + [4 núm.]", equipo: "IMPRESORA", marca: "EPSON", models: ["WORKFORCE PRO EM-C8100"] },
  { prefixes: ["XBBX"], suggestPrefixes: ["XBBX02"], minLen: 11, maxLen: 11, expectedLen: "11 car.", templateHint: "XBBX + [7 núm.]", equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L5590"] },
  { prefixes: ["X6QL"], suggestPrefixes: ["X6QL03"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "X6QL03 + [4 núm.]", equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L14150"] },
  { prefixes: ["X4ET"], suggestPrefixes: ["X4ET00"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "X4ET00 + [4 núm.]", equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L6171"] },
  { prefixes: ["W9AY"], suggestPrefixes: ["W9AY01"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "W9AY + [6 núm.]", equipo: "IMPRESORA", marca: "EPSON", models: ["ECOTANK L575"] },
  { prefixes: ["746524"], suggestPrefixes: ["746524"], minLen: 13, maxLen: 13, expectedLen: "13 car.", templateHint: "746524 + [7 car.]", equipo: "IMPRESORA", marca: "LEXMARK", models: ["MX826"] },
  { prefixes: ["CLAC"], suggestPrefixes: ["CLAC00"], minLen: 10, maxLen: 10, expectedLen: "10 car.", templateHint: "CLAC + [6 núm.]", equipo: "ESCANER", marca: "RICOH", models: ["FI-8950"] },

  // === PROYECTORES ===
  { prefixes: ["X28E8", "X28E9", "X28ES", "X28E"], suggestPrefixes: ["X28E8900", "X28E9300"], minLen: 11, maxLen: 11, expectedLen: "11 car.", templateHint: "X28E9300 + [3 núm.]", equipo: "PROYECTOR", marca: "EPSON", models: ["BL 695WI+"] },
  { prefixes: ["QTUF"], suggestPrefixes: ["QTUF250", "QTUF260"], minLen: 11, maxLen: 12, expectedLen: "11 car.", templateHint: "QTUF + [6 núm.] + L", equipo: "PROYECTOR", marca: "EPSON", models: ["BRIGHTLINK 485WI+"] },
  { prefixes: ["QUEF", "QEF2"], suggestPrefixes: ["QUEF2X0", "QUEF290"], minLen: 10, maxLen: 11, expectedLen: "11 car.", templateHint: "QUEF + [6 car.] + L", equipo: "PROYECTOR", marca: "EPSON", models: ["BL 475 WI+"] },
  { prefixes: ["X8B419", "X8B4"], suggestPrefixes: ["X8B41900"], minLen: 11, maxLen: 11, expectedLen: "11 car.", templateHint: "X8B41900 + [3 núm.]", equipo: "PROYECTOR", marca: "EPSON", models: ["POWERLITE X49"] },
  { prefixes: ["UHWK"], suggestPrefixes: ["UHWK4900", "UHWK5800", "UHWK6800"], minLen: 11, maxLen: 11, expectedLen: "11 car.", templateHint: "UHWK + [7 núm.]", equipo: "PROYECTOR", marca: "EPSON", models: ["BRIGHTLINK 585WI+"] },

  // === UPS Y ESTABILIZADORES ===
  { prefixes: ["EL4325100", "EL4325200", "EL432", "EL43"], suggestPrefixes: ["EL4325100", "EL4325200"], minLen: 12, maxLen: 12, expectedLen: "12 car.", templateHint: "EL4325100 + [3 núm.]", equipo: "UPS", marca: "@FASE", models: ["UPS AUR-650-LCD-USB"] },
  { prefixes: ["EL6324B0", "EL632510", "EL632520", "EL632", "EL63"], suggestPrefixes: ["EL6324B0", "EL632510", "EL632520"], minLen: 12, maxLen: 12, expectedLen: "12 car.", templateHint: "EL6324B0 / EL632510 + [4 núm.]", equipo: "UPS", marca: "@FASE", models: ["UPS AUR-1000-LCD-USB"] },
  { prefixes: ["2208"], suggestPrefixes: ["2208"], minLen: 8, maxLen: 8, expectedLen: "8 car.", templateHint: "2208 + [4 núm.]", equipo: "ESTABILIZADOR", marca: "@FASE", models: ["ESTABILIZADOR FXE-10"] },
  { prefixes: ["1305", "1406", "1010", "2112", "8015", "8016"], suggestPrefixes: ["140602", "211260"], minLen: 7, maxLen: 8, expectedLen: "7-8 car.", templateHint: "1406 / 2112 + [4 núm.]", equipo: "ESTABILIZADOR", marca: "@FASE", models: ["ESTABILIZADOR FES10"] }
];

const MODEL_SERIAL_LENGTHS = {
  "PRODESK 600 G1 SFF": { min: 10, max: 10, label: "10 car." },
  "PRODESK 600 G2 SFF": { min: 10, max: 10, label: "10 car." },
  "ELITEDESK 800 G2 SFF": { min: 10, max: 10, label: "10 car." },
  "ELITEDESK 800 G3 SFF": { min: 10, max: 10, label: "10 car." },
  "PRODESK 400 G5 SFF": { min: 10, max: 10, label: "10 car." },
  "PRODESK 600 G4 SFF": { min: 10, max: 10, label: "10 car." },
  "PRODESK 400 G7 SFF": { min: 10, max: 10, label: "10 car." },
  "PRO SFF 400 G9": { min: 10, max: 10, label: "10 car." },
  "ELITE SFF 800 G9": { min: 10, max: 10, label: "10 car." },
  "OPTIPLEX 7040/7050 SFF (D11S)": { min: 7, max: 7, label: "7 car." },
  "OPTIPLEX XE2": { min: 7, max: 7, label: "7 car." },
  "V214A": { min: 10, max: 10, label: "10 car." },
  "E233": { min: 10, max: 10, label: "10 car." },
  "P22H G4": { min: 10, max: 10, label: "10 car." },
  "P24 G5 FHD (HSD-0131-K)": { min: 10, max: 10, label: "10 car." },
  "S24D400GAL": { min: 15, max: 15, label: "15 car." },
  "LS22F350FHLXPE": { min: 15, max: 15, label: "15 car." },
  "THINKVISION E24-28": { min: 20, max: 20, label: "20 car." },
  "THINKVISION E24-29": { min: 20, max: 20, label: "20 car." },
  "THINKVISION T24V-30": { min: 8, max: 8, label: "8 car." },
  "C24-40": { min: 8, max: 9, label: "8-9 car." },
  "UPS AUR-650-LCD-USB": { min: 12, max: 12, label: "12 car." },
  "UPS AUR-1000-LCD-USB": { min: 12, max: 12, label: "12 car." }
};

const FORBIDDEN_SERIAL_WORDS = new Set([
  "NUMBER", "NUMBRE", "NUMER", "SERIAL", "SERIE", "MODEL", "MODELO",
  "PRODUCT", "DESKTOP", "MONITOR", "LENOVO", "SAMSUNG", "EPSON", "HEWLETT",
  "PACKARD", "CHINA", "VIETNAM", "INPUT", "OUTPUT", "VOLTAGE", "CURRENT"
]);

let learnedDirectory = JSON.parse(localStorage.getItem("unprg_learned_dir_v10") || "{}");
let learnedSeries = JSON.parse(localStorage.getItem("unprg_learned_series_v18") || "{}");
let currentUser = localStorage.getItem("unprg_active_user_v10") || "";
let currentRole = localStorage.getItem("unprg_active_role_v18") || "editor";
let sessionRecords = JSON.parse(localStorage.getItem("unprg_session_v10") || "[]");
let offlineQueue = JSON.parse(localStorage.getItem("unprg_offline_v10") || "[]");
let recentScans = JSON.parse(localStorage.getItem("unprg_recent_scans_v18") || "[]");
let lastSavedRecord = JSON.parse(localStorage.getItem("unprg_last_saved_v18") || "null");

let cloudRecords = [];
let hasInitialCloudSync = false;
let isSyncing = false;
let isAutoSaving = false;
let mediaStream = null;
let videoTrack = null;
let torchEnabled = false;
let scanLoopActive = false;
let activeField = "serie";
let activeMode = "barcode";
let galleryTargetField = "serie";
let zxingReader = null;
let savedModalTimer = null;
let ocrWorker = null;

function isReadOnly() {
  return currentRole === "readonly";
}

async function getFastOcrWorker() {
  if (ocrWorker) return ocrWorker;
  ocrWorker = await Tesseract.createWorker("eng", 1, { logger: () => {} });
  return ocrWorker;
}

// 1. BOTONES DINÁMICOS DE USUARIOS
function renderUserButtons() {
  const container = document.getElementById("user-pills-container");
  if (!container) return;
  container.innerHTML = "";
  availableUsers.forEach(u => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "user-pill" + (u.role === "readonly" ? " readonly-pill" : "");
    btn.dataset.user = u.name;
    btn.textContent = u.role === "readonly" ? `👁️ ${u.name}` : `👤 ${u.name}`;
    btn.onclick = () => pickUser(u.name, btn);
    container.appendChild(btn);
  });
}

async function loadUsersFromServer() {
  try {
    const r = await fetch(`${PERMANENT_SHEETS_URL}?action=users&t=${Date.now()}`);
    const data = await r.json();
    if (data.status === "ok" && Array.isArray(data.users) && data.users.length > 0) {
      availableUsers = data.users;
      renderUserButtons();
    }
  } catch (e) {}
}

// 2. LOGIN VALIDADO EN CÓDIGO.GS
async function doLogin() {
  const user = (document.getElementById("login-user").value || "").trim().toUpperCase();
  const pass = (document.getElementById("login-pass").value || "").trim().toUpperCase();
  const errBox = document.getElementById("login-error");
  const btn = document.getElementById("btn-login");

  if (!user || !pass) {
    errBox.textContent = "⛔ Ingresa tu usuario y contraseña.";
    errBox.style.display = "block";
    return;
  }

  btn.disabled = true;
  btn.textContent = "⏳ Verificando...";
  errBox.style.display = "none";

  try {
    const res = await fetch(PERMANENT_SHEETS_URL, {
      method: "POST",
      body: JSON.stringify({ action: "login", user, pass })
    });
    const out = await res.json();

    if (out.status === "ok" && out.user) {
      currentUser = out.user;
      currentRole = out.role || "editor";
      localStorage.setItem("unprg_active_user_v10", currentUser);
      localStorage.setItem("unprg_active_role_v18", currentRole);
      applySessionRoleUI();
      document.getElementById("login-screen").style.display = "none";
      playBeep(1050, 120);
      if (!isReadOnly()) getFastOcrWorker().catch(() => {});
    } else {
      errBox.textContent = `⛔ ${out.message || "Usuario o contraseña incorrectos (verifica que hayas publicado el nuevo Código.gs)."}`;
      errBox.style.display = "block";
    }
  } catch (e) {
    errBox.textContent = "⚠️ Sin conexión para validar acceso. Verifica tu internet.";
    errBox.style.display = "block";
  } finally {
    btn.disabled = false;
    btn.textContent = "🚀 INGRESAR AL SISTEMA";
  }
}

function applySessionRoleUI() {
  const badge = document.getElementById("active-user-badge");
  const formSec = document.getElementById("form-section");
  const roBanner = document.getElementById("readonly-banner");
  const thAction = document.getElementById("th-action");

  badge.textContent = isReadOnly() ? `👁️ ${currentUser}` : `👤 ${currentUser}`;
  formSec.style.display = isReadOnly() ? "none" : "block";
  roBanner.style.display = isReadOnly() ? "block" : "none";
  if (thAction) thAction.style.display = isReadOnly() ? "none" : "";
  renderLiveFeed();
}

function logoutUser() {
  currentUser = "";
  currentRole = "editor";
  localStorage.removeItem("unprg_active_user_v10");
  localStorage.removeItem("unprg_active_role_v18");
  document.getElementById("login-pass").value = "";
  document.getElementById("login-screen").style.display = "flex";
}

// 3. SINCRONIZACIÓN AUTOMÁTICA AL VOLVER EL INTERNET
window.addEventListener("online", () => {
  if (offlineQueue.length > 0) flushOffline();
});

window.onload = () => {
  renderUserButtons();
  loadUsersFromServer();

  const statusEl = document.getElementById("script-status");
  if (statusEl) statusEl.textContent = "✅ Sistema listo (v18 PWA)";

  if (currentUser && currentUser !== "UNDEFINED") {
    document.getElementById("login-screen").style.display = "none";
    applySessionRoleUI();
    if (!isReadOnly()) getFastOcrWorker().catch(() => {});
  } else {
    currentUser = "";
    localStorage.removeItem("unprg_active_user_v10");
  }

  refreshDirectoryDatalists();
  // Campo vacío al iniciar para que Chrome despliegue todas las facultades al escribir "FI"
  document.getElementById("facultad").value = "";
  onFacultadChange();
  updateHelperChips();
  renderRecentScans();
  renderLiveFeed();
  updateOfflineUI();
  syncCloud(false);

  setInterval(() => syncCloud(false), 6000);
};

// DIRECTORIO Y AUTOCOMPLETADO
function getMergedDirectory() {
  const merged = {};
  Object.keys(BASE_UNPRG_DIRECTORY).forEach(k => merged[k] = new Set(BASE_UNPRG_DIRECTORY[k]));
  Object.keys(learnedDirectory).forEach(k => {
    if (!merged[k]) merged[k] = new Set();
    (learnedDirectory[k] || []).forEach(a => merged[k].add(a));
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

// APRENDIZAJE AUTOMÁTICO DE SERIES NUEVAS (deja libres las 2 últimas cifras)
function learnSeriesPattern(serie, equipo, marca, modelo) {
  if (!serie || EMPTY_CODE_TOKENS.has(serie) || serie.length < 5 || !equipo || !modelo) return;
  const prefix = serie.slice(0, -2);
  if (prefix.length < 4) return;
  learnedSeries[prefix] = { equipo, marca, modelo };
  localStorage.setItem("unprg_learned_series_v18", JSON.stringify(learnedSeries));
}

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
  (merged[f] ? Array.from(merged[f]).sort() : []).forEach(a => {
    const o = document.createElement("option");
    o.value = a;
    dl.appendChild(o);
  });
}

// ESTADO FÍSICO Y COPIAR ÚLTIMO
function setEstadoFisico(val) {
  document.getElementById("estado-fisico").value = val;
  document.querySelectorAll("#estado-chips .chip").forEach(c => {
    c.classList.toggle("active", c.textContent.replace("Ó", "O") === val || c.textContent === val);
  });
}

function copyLastRecord() {
  const source = lastSavedRecord || getMergedLiveRecords()[0];
  if (!source) return alert("Aún no hay registros previos para copiar.");
  document.getElementById("facultad").value = source.facultad || "";
  onFacultadChange();
  document.getElementById("area").value = source.area || "";
  setEquipo(source.equipo || "");
  setMarca(source.marca || "");
  document.getElementById("modelo").value = source.modelo || "";
  setEstadoFisico(source.estadoFisico || "OPERATIVO");
  document.getElementById("observacion").value = source.observacion || "";
  updateSerieLengthHint();
  playBeep(880, 90);
}

// HISTORIAL DE ÚLTIMOS 3 ESCANEADOS
function addRecentScan(type, code) {
  if (!code || EMPTY_CODE_TOKENS.has(code)) return;
  recentScans.unshift({ type, code });
  recentScans = recentScans.slice(0, 3);
  localStorage.setItem("unprg_recent_scans_v18", JSON.stringify(recentScans));
  renderRecentScans();
}

function renderRecentScans() {
  const bar = document.getElementById("recent-scans-bar");
  const list = document.getElementById("recent-scans-list");
  if (!bar || !list) return;
  if (recentScans.length === 0) {
    bar.style.display = "none";
    return;
  }
  bar.style.display = "flex";
  list.innerHTML = recentScans.map(s => `<span class="scan-pill">${s.type === "pat" ? "PAT" : "SER"}: ${s.code}</span>`).join("");
}

function onBatchModeToggle() {
  const on = document.getElementById("batch-mode").checked;
  if (on) {
    document.getElementById("lock-loc").checked = true;
    document.getElementById("lock-equipment").checked = true;
    playBeep(900, 90);
  }
}

function sanitizeCode(raw) {
  return String(raw || "")
    .trim().toUpperCase()
    .replace(/^\*+|\*+$/g, "")
    .replace(/^(?:SERIAL\s*(?:NUMBER|NUMBRE|NO\.?)?|S\/N|SN|N[°º]\s*SERIE)[:\s.-]*/i, "")
    .trim();
}

function setSinCodigoPat() {
  document.getElementById("cod-patrimonial").value = "SIN CODIGO";
  validateCodes();
  playBeep(880, 80);
  tryBatchAutoSave();
}

function setSinSerie() {
  const inp = document.getElementById("serie");
  inp.removeAttribute("maxlength");
  inp.value = "SIN SERIE";
  clearSerieHints();
  document.getElementById("serie-length-hint").textContent = "Sin número de serie";
  validateCodes();
  playBeep(880, 80);
  tryBatchAutoSave();
}

function onPatrimonialInput() {
  const inp = document.getElementById("cod-patrimonial");
  let raw = String(inp.value || "").toUpperCase();
  if (raw === "SIN CODIGO" || raw === "SIN CÓDIGO") { inp.value = "SIN CODIGO"; validateCodes(); return; }
  if (/^S(I(N(\s*(C(O(D(I(G(O)?)?)?)?)?)?)?)?)?$/.test(raw)) { inp.value = raw; validateCodes(); return; }
  const digits = raw.replace(/\D/g, "").slice(0, 7);
  inp.value = digits.length <= 5 ? digits : `${digits.slice(0, 5)}-${digits.slice(5, 7)}`;
  validateCodes();
}

function isValidPatrimonialFormat(val) {
  return val === "SIN CODIGO" || /^\d{5}-\d{2}$/.test(val);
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
    hintEl.textContent = currentLen > 0 ? `🔒 Máx ${spec.max} car. (${currentLen}/${spec.max})` : `🔒 Restringido a ${spec.label}`;
    return;
  }
  serieInp.removeAttribute("maxlength");
  hintEl.textContent = currentLen > 0 ? `Longitud libre (${currentLen} car.)` : "Longitud libre según modelo";
}

function findBestSeriesRule(cleanSerial) {
  let bestRule = null, bestLen = 0;
  for (const rule of SERIES_PATTERNS) {
    for (const pref of rule.prefixes) {
      if (cleanSerial.startsWith(pref) && pref.length > bestLen) {
        bestRule = rule;
        bestLen = pref.length;
      }
    }
  }
  return bestRule;
}

function clearSerieHints() {
  const chipsEl = document.getElementById("serie-prefix-chips");
  const tipEl = document.getElementById("serie-pattern-tip");
  if (chipsEl) chipsEl.innerHTML = "";
  if (tipEl) {
    tipEl.style.display = "none";
    tipEl.textContent = "";
  }
}

function applySeriePrefix(pref) {
  const inp = document.getElementById("serie");
  inp.value = pref;
  inp.focus();
  onSerieInput();
}

function onSerieInput() {
  const inp = document.getElementById("serie");
  let clean = sanitizeCode(inp.value);

  // Correcciones automáticas de OCR/digitación
  if (clean.startsWith("OWUX")) clean = "0WUX" + clean.slice(4);
  else if (clean.startsWith("Y9-")) clean = "V9-" + clean.slice(3);
  else if (clean.startsWith("63DCKAR6WW")) clean = clean.slice(10); // quita MTM de Lenovo C24-40
  else if (clean.startsWith("ELL432")) clean = "EL432" + clean.slice(6); // quita L extra
  else if (clean.startsWith("LE432")) clean = "EL432" + clean.slice(5); // corrige LE -> EL
  else if (clean.startsWith("4CEE")) clean = "4CE" + clean.slice(4); // quita E extra
  else if (clean.startsWith("BXJL")) clean = "BEXJL" + clean.slice(4); // agrega E faltante en KU-1469

  const matchedRule = !EMPTY_CODE_TOKENS.has(clean) ? findBestSeriesRule(clean) : null;
  if (matchedRule && matchedRule.maxLen) {
    inp.maxLength = matchedRule.maxLen;
    if (clean.length > matchedRule.maxLen) clean = clean.slice(0, matchedRule.maxLen);
  }
  if (inp.value !== clean) inp.value = clean;

  const autoBox = document.getElementById("alert-auto");
  const chipsEl = document.getElementById("serie-prefix-chips");
  const tipEl = document.getElementById("serie-pattern-tip");
  autoBox.style.display = "none";
  clearSerieHints();

  if (!EMPTY_CODE_TOKENS.has(clean) && clean.length >= 1) {
    const possibleRules = SERIES_PATTERNS.filter(rule =>
      rule.prefixes.some(p => p.startsWith(clean) || clean.startsWith(p))
    );

    const suggested = new Set();
    possibleRules.forEach(r => {
      (r.suggestPrefixes || []).forEach(sp => {
        if (sp.startsWith(clean) || clean.startsWith(sp) || sp.length >= clean.length) {
          suggested.add(sp);
        }
      });
    });

    // Incluir prefijos aprendidos de series nuevas
    Object.keys(learnedSeries).forEach(pref => {
      if (pref.startsWith(clean) || clean.startsWith(pref)) {
        suggested.add(pref);
      }
    });

    if (chipsEl && suggested.size > 0) {
      chipsEl.innerHTML = Array.from(suggested).slice(0, 6).map(sp =>
        `<span class="chip chip-serie" onclick="applySeriePrefix('${sp}')">${sp}</span>`
      ).join("");
    }

    if (matchedRule) {
      const unicoModelo = matchedRule.models[0];
      if (tipEl) {
        tipEl.style.display = "block";
        tipEl.innerHTML = `💡 Formato: <b>${matchedRule.templateHint}</b> (${matchedRule.expectedLen}) → Modelo único: <b>${unicoModelo}</b>`;
      }

      if (!document.getElementById("lock-equipment").checked) {
        setEquipo(matchedRule.equipo);
        setMarca(matchedRule.marca);
        document.getElementById("modelo").value = unicoModelo;
        autoBox.textContent = `✨ Patrón detectado: ${matchedRule.equipo} ${matchedRule.marca} → ${unicoModelo}`;
        autoBox.style.display = "block";
      }
    } else {
      const learnedKey = Object.keys(learnedSeries)
        .filter(p => clean.startsWith(p))
        .sort((a, b) => b.length - a.length)[0];

      if (learnedKey) {
        const info = learnedSeries[learnedKey];
        if (tipEl) {
          tipEl.style.display = "block";
          tipEl.innerHTML = `🧠 Serie aprendida: <b>${learnedKey} + [2 últ. cifras]</b> → Modelo: <b>${info.modelo}</b>`;
        }
        if (!document.getElementById("lock-equipment").checked) {
          setEquipo(info.equipo);
          setMarca(info.marca);
          document.getElementById("modelo").value = info.modelo;
          autoBox.textContent = `🧠 Recordado: ${info.equipo} ${info.marca} → ${info.modelo}`;
          autoBox.style.display = "block";
        }
      }
    }
  }

  updateSerieLengthHint();
  validateCodes();
}

function setEquipo(eq) {
  document.getElementById("equipo").value = eq;
  document.querySelectorAll("#equipo-chips .chip").forEach(c => c.classList.toggle("active", c.textContent === eq));
  updateHelperChips();
}

function setMarca(m) {
  document.getElementById("marca").value = m;
  document.querySelectorAll("#marca-chips .chip").forEach(c => c.classList.toggle("active", c.textContent === m));
  updateHelperChips();
}

function updateHelperChips() {
  const eq = document.getElementById("equipo").value.trim().toUpperCase();
  const modContainer = document.getElementById("modelo-chips");
  modContainer.innerHTML = "";
  (COMMON_MODELS[eq] || []).forEach(mod => {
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
  if (rule && rule.minLen && rule.maxLen) return { min: rule.minLen, max: rule.maxLen, source: rule.models[0] };
  const mod = (document.getElementById("modelo").value || "").trim().toUpperCase();
  if (mod && MODEL_SERIAL_LENGTHS[mod]) return { min: MODEL_SERIAL_LENGTHS[mod].min, max: MODEL_SERIAL_LENGTHS[mod].max, source: mod };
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
    warnPatMsg = "⚠️ Formato Patrimonial: 5 dígitos, guion y 2 dígitos (ej. 77797-18) o SIN CODIGO.";
  }

  if (!EMPTY_CODE_TOKENS.has(ser) && ser.length >= 3) {
    const lenSpec = getExpectedLengthRangeForCurrentInput(ser);
    if (lenSpec && (ser.length < lenSpec.min || ser.length > lenSpec.max)) {
      blockMsg = `⛔ SERIE PARA ${lenSpec.source}: tiene ${ser.length} car. (debe ser ${lenSpec.min === lenSpec.max ? lenSpec.min : `${lenSpec.min}-${lenSpec.max}`}).`;
    }
  }

  if (!blockMsg && !EMPTY_CODE_TOKENS.has(ser)) {
    const serHit = allRecords.find(r => String(r.serie || "").trim().toUpperCase() === ser);
    if (serHit) {
      blockMsg = `⛔ SERIE REPETIDA: "${ser}" ya existe en ID #${serHit.id} (${serHit.equipo} ${serHit.modelo} en ${serHit.facultad} - ${serHit.area}).`;
    }
  }

  if (!blockMsg && !EMPTY_CODE_TOKENS.has(pat) && isValidPatrimonialFormat(pat)) {
    const patHits = allRecords.filter(r => String(r.codPatrimonial || "").trim().toUpperCase() === pat);
    if (patHits.length > 0) {
      warnPatMsg = `⚠️ PATRIMONIAL REPETIDO (${pat}): Ya existe en ID #${patHits[0].id} (${patHits[0].facultad} - ${patHits[0].area}). Se marcará en ROJO.`;
    } else if (INITIAL_PATRIMONIALS.has(pat)) {
      warnPatMsg = `⚠️ PATRIMONIAL EN BASE INICIAL (${pat}): Ya figura en los 407 equipos previos. Se marcará en ROJO.`;
    }
  }

  if (blockMsg) {
    dupBox.textContent = blockMsg;
    dupBox.style.display = "block";
    patWarnBox.style.display = "none";
    btnSave.disabled = true;
    return false;
  }
  dupBox.style.display = "none";
  btnSave.disabled = false;
  patWarnBox.style.display = warnPatMsg ? "block" : "none";
  patWarnBox.textContent = warnPatMsg;
  return true;
}

function tryBatchAutoSave() {
  if (!document.getElementById("batch-mode").checked || isAutoSaving) return;
  const pat = sanitizeCode(document.getElementById("cod-patrimonial").value);
  const ser = sanitizeCode(document.getElementById("serie").value);
  const fac = document.getElementById("facultad").value.trim();
  const area = document.getElementById("area").value.trim();
  const eq = document.getElementById("equipo").value.trim();
  const ma = document.getElementById("marca").value.trim();
  const mo = document.getElementById("modelo").value.trim();

  if (fac && area && eq && ma && mo && pat && ser && isValidPatrimonialFormat(pat) && validateCodes()) {
    isAutoSaving = true;
    saveEquipment().finally(() => { isAutoSaving = false; });
  }
}

function showSavedModal(rec) {
  const modal = document.getElementById("saved-modal");
  document.getElementById("saved-modal-detail").innerHTML = `
    <b>ID #${rec.id}</b> — <b>${rec.equipo}</b> (${rec.marca} ${rec.modelo})<br>
    Patrimonial: <b>${rec.codPatrimonial}</b> | Serie: <b>${rec.serie}</b><br>
    Ubicación: <b>${rec.facultad} - ${rec.area}</b>
  `;
  modal.style.display = "flex";
  if (savedModalTimer) clearTimeout(savedModalTimer);
  savedModalTimer = setTimeout(() => closeSavedModal(), 1800);
}

function closeSavedModal() {
  document.getElementById("saved-modal").style.display = "none";
}

// RESUMEN POR USUARIO Y FACULTAD / ÁREA
function openSummaryModal() {
  const merged = getMergedLiveRecords();
  const byUser = {};
  const byArea = {};

  merged.forEach(r => {
    const u = String(r.registrador || "EQUIPO").toUpperCase();
    byUser[u] = (byUser[u] || 0) + 1;
    const loc = `${r.facultad || "S/F"} - ${r.area || "S/A"}`;
    byArea[loc] = (byArea[loc] || 0) + 1;
  });

  document.getElementById("summary-by-user").innerHTML =
    Object.entries(byUser).sort((a, b) => b[1] - a[1])
      .map(([u, c]) => `<div class="summary-row"><span>👤 ${u}</span><b>${c} eq.</b></div>`).join("") ||
    `<div class="summary-row">Sin registros</div>`;

  document.getElementById("summary-by-area").innerHTML =
    Object.entries(byArea).sort((a, b) => b[1] - a[1])
      .map(([l, c]) => `<div class="summary-row"><span>${l}</span><b>${c}</b></div>`).join("") ||
    `<div class="summary-row">Sin registros</div>`;

  document.getElementById("summary-modal").style.display = "flex";
}

function closeSummaryModal() {
  document.getElementById("summary-modal").style.display = "none";
}

// EDITAR Y ELIMINAR
function openEditModal(id) {
  if (isReadOnly()) return;
  const rec = getMergedLiveRecords().find(r => Number(r.id) === Number(id));
  if (!rec) return alert("No se encontró el registro.");
  document.getElementById("edit-id").value = rec.id;
  document.getElementById("edit-id-label").textContent = rec.id;
  document.getElementById("edit-facultad").value = rec.facultad || "";
  document.getElementById("edit-area").value = rec.area || "";
  document.getElementById("edit-patrimonial").value = rec.codPatrimonial || "";
  document.getElementById("edit-serie").value = rec.serie || "";
  document.getElementById("edit-equipo").value = rec.equipo || "";
  document.getElementById("edit-marca").value = rec.marca || "";
  document.getElementById("edit-modelo").value = rec.modelo || "";
  document.getElementById("edit-estado").value = rec.estadoFisico || "OPERATIVO";
  document.getElementById("edit-observacion").value = rec.observacion || "";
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
    id,
    facultad: document.getElementById("edit-facultad").value.trim().toUpperCase(),
    area: document.getElementById("edit-area").value.trim().toUpperCase(),
    codPatrimonial: rawPat === "SIN CÓDIGO" ? "SIN CODIGO" : rawPat,
    serie: sanitizeCode(document.getElementById("edit-serie").value),
    equipo: document.getElementById("edit-equipo").value.trim().toUpperCase(),
    marca: document.getElementById("edit-marca").value.trim().toUpperCase(),
    modelo: document.getElementById("edit-modelo").value.trim().toUpperCase(),
    estadoFisico: document.getElementById("edit-estado").value,
    observacion: document.getElementById("edit-observacion").value.trim().toUpperCase(),
    registrador: currentUser || "EQUIPO"
  };

  if (!updated.facultad || !updated.area || !updated.codPatrimonial || !updated.serie || !updated.equipo || !updated.marca || !updated.modelo) {
    return alert("⛔ Todos los campos principales son obligatorios.");
  }

  const btn = document.getElementById("btn-save-edit");
  btn.disabled = true;
  btn.textContent = "⏳ Guardando...";
  try {
    await fetch(PERMANENT_SHEETS_URL, { method: "POST", body: JSON.stringify(updated) });
    cloudRecords = cloudRecords.map(r => Number(r.id) === id ? { ...r, ...updated } : r);
    closeEditModal();
    renderLiveFeed();
    playBeep(1100, 120);
    await syncCloud(false);
  } catch (e) {
    alert("❌ Error al editar. Intenta con señal.");
  } finally {
    btn.disabled = false;
    btn.textContent = "💾 Guardar Cambios";
  }
}

async function deleteRecord(id) {
  if (isReadOnly()) return;
  const rec = getMergedLiveRecords().find(r => Number(r.id) === Number(id));
  if (!rec) return;
  if (!confirm(`¿Seguro que deseas ELIMINAR el ID #${id} (${rec.equipo} | Pat: ${rec.codPatrimonial} | Serie: ${rec.serie})?\n\nEsta acción borrará la fila del Excel.`)) {
    return;
  }
  try {
    const res = await fetch(PERMANENT_SHEETS_URL, {
      method: "POST",
      body: JSON.stringify({ action: "delete", id: Number(id) })
    });
    const out = await res.json();
    if (out.result === "deleted") {
      cloudRecords = cloudRecords.filter(r => Number(r.id) !== Number(id));
      sessionRecords = sessionRecords.filter(r => Number(r.id) !== Number(id));
      localStorage.setItem("unprg_session_v10", JSON.stringify(sessionRecords));
      renderLiveFeed();
      updateCorrelativeID();
      playBeep(520, 140);
    } else {
      alert("⚠️ No se encontró ese registro en Excel.");
    }
  } catch (e) {
    alert("❌ Error de conexión al eliminar.");
  }
}

// GALERÍA DE FOTOS
function openGalleryPicker(field) {
  galleryTargetField = field;
  const input = document.getElementById("gallery-input");
  input.value = "";
  input.click();
}

function handleGalleryFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    const canvas = document.getElementById("ocr-canvas");
    const maxDim = 1200;
    let w = img.width, h = img.height;
    if (w > maxDim || h > maxDim) {
      const ratio = Math.min(maxDim / w, maxDim / h);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d").drawImage(img, 0, 0, w, h);
    runFastSmartOCR(canvas, galleryTargetField);
    URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(file);
}

// CÁMARA EN VIVO (FOTO A PANTALLA COMPLETA SIN RECORTE ROI)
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
    guideBar.style.display = "none";
    videoWrap.classList.remove("scan-border");
    snapBtn.style.display = "flex";
    actionsDiv.style.gridTemplateColumns = "1fr 1fr";
    document.getElementById("cam-title").textContent = `📸 FOTO → ${field === 'patrimonial' ? 'PATRIMONIAL' : 'SERIE'}`;
    document.getElementById("cam-hint").textContent = "Enfoca bien la etiqueta completa y presiona Tomar Foto.";
  } else if (mode === "barcode") {
    guideBar.style.display = "block";
    videoWrap.classList.add("scan-border");
    snapBtn.style.display = "none";
    actionsDiv.style.gridTemplateColumns = "1fr";
    document.getElementById("cam-title").textContent = `📊 BARRAS → ${field === 'patrimonial' ? 'PATRIMONIAL' : 'SERIE'}`;
    document.getElementById("cam-hint").textContent = "Centra las barras en el marco naranja.";
  } else {
    guideQr.style.display = "block";
    videoWrap.classList.add("scan-border");
    snapBtn.style.display = "none";
    actionsDiv.style.gridTemplateColumns = "1fr";
    document.getElementById("cam-title").textContent = `📱 QR → ${field === 'patrimonial' ? 'PATRIMONIAL' : 'SERIE'}`;
    document.getElementById("cam-hint").textContent = "Encuadra el QR en el cuadrado celeste.";
  }

  document.getElementById("camera-modal").style.display = "flex";
  const video = document.getElementById("cam-video");

  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 }, focusMode: { ideal: "continuous" } }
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
        const initZ = (mode === "qr" && caps.zoom.max >= 1.5) ? 1.5 : (caps.zoom.min || 1);
        slider.value = initZ;
        document.getElementById("zoom-val").textContent = `${Number(initZ).toFixed(1)}x`;
        zoomBar.style.display = "flex";
        if (initZ > 1) try { await videoTrack.applyConstraints({ advanced: [{ zoom: initZ }] }); } catch (e) {}
      }
    }

    if (mode === "barcode" || mode === "qr") {
      scanLoopActive = true;
      const allowedFormats = mode === "barcode"
        ? ["code_128", "code_39", "code_93", "codabar", "ean_13", "ean_8", "itf"]
        : ["qr_code", "data_matrix", "aztec"];
      let nativeDetector = ("BarcodeDetector" in window) ? new BarcodeDetector({ formats: allowedFormats }) : null;

      if (window.ZXing) {
        const hints = new Map();
        const zFormats = mode === "barcode"
          ? [ZXing.BarcodeFormat.CODE_128, ZXing.BarcodeFormat.CODE_39, ZXing.BarcodeFormat.CODE_93, ZXing.BarcodeFormat.EAN_13]
          : [ZXing.BarcodeFormat.QR_CODE, ZXing.BarcodeFormat.DATA_MATRIX];
        hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, zFormats);
        hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
        zxingReader = new ZXing.BrowserMultiFormatReader(hints);
      }

      const loop = async () => {
        if (!scanLoopActive) return;
        try {
          if (nativeDetector && video.readyState === video.HAVE_ENOUGH_DATA) {
            const barcodes = await nativeDetector.detect(video);
            if (barcodes && barcodes.length > 0) { handleDetectedValue(barcodes[0].rawValue); return; }
          }
          if (zxingReader && video.readyState === video.HAVE_ENOUGH_DATA) {
            const canvas = document.getElementById("ocr-canvas");
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext("2d").drawImage(video, 0, 0);
            const lum = new ZXing.HTMLCanvasElementLuminanceSource(canvas);
            const res = zxingReader.decodeBitmap(new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(lum)));
            if (res && res.getText()) { handleDetectedValue(res.getText()); return; }
          }
        } catch (e) {}
        if (scanLoopActive) requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  } catch (err) {
    alert("No se pudo acceder a la cámara.");
    closeCamera();
  }
}

async function applyCameraZoom(val) {
  document.getElementById("zoom-val").textContent = `${Number(val).toFixed(1)}x`;
  if (videoTrack) try { await videoTrack.applyConstraints({ advanced: [{ zoom: Number(val) }] }); } catch (e) {}
}

async function toggleTorch() {
  if (!videoTrack) return;
  const btn = document.getElementById("btn-torch");
  try {
    torchEnabled = !torchEnabled;
    await videoTrack.applyConstraints({ advanced: [{ torch: torchEnabled }] });
    btn.textContent = torchEnabled ? "🔦 Linterna ON" : "🔦 Linterna OFF";
    btn.classList.toggle("on", torchEnabled);
  } catch (e) { torchEnabled = false; }
}

function handleDetectedValue(raw) {
  let extracted = String(raw || "");
  const snInQr = extracted.match(/(?:SN|S\/N|SERIAL)\s*[:.#-]?\s*([A-Z0-9-]{6,22})/i);
  if (snInQr && snInQr[1]) extracted = snInQr[1];
  const clean = sanitizeCode(extracted);
  if (!clean) return;
  playBeep(980, 130);
  if (navigator.vibrate) navigator.vibrate(120);

  if (activeField === "patrimonial") {
    document.getElementById("cod-patrimonial").value = clean;
    onPatrimonialInput();
    addRecentScan("pat", clean);
  } else {
    document.getElementById("serie").value = clean;
    onSerieInput();
    addRecentScan("ser", clean);
  }
  closeCamera();
  tryBatchAutoSave();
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

// CAPTURA A PANTALLA COMPLETA (SIN RECORTE ROI)
function captureFrameForOCR() {
  const video = document.getElementById("cam-video");
  const canvas = document.getElementById("ocr-canvas");

  const maxW = 1150;
  let w = video.videoWidth;
  let h = video.videoHeight;
  if (w > maxW) {
    h = Math.round((h * maxW) / w);
    w = maxW;
  }

  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d").drawImage(video, 0, 0, w, h);

  playBeep(750, 90);
  const target = activeField;
  closeCamera();
  runFastSmartOCR(canvas, target);
}

function preprocessCanvas(src, highContrastMode) {
  const c = document.createElement("canvas");
  c.width = src.width;
  c.height = src.height;
  const ctx = c.getContext("2d");
  ctx.filter = highContrastMode ? "contrast(185%) grayscale(100%) brightness(105%)" : "contrast(145%) grayscale(100%)";
  ctx.drawImage(src, 0, 0);
  return c;
}

async function runFastSmartOCR(sourceCanvas, targetField) {
  const ocrBox = document.getElementById("alert-ocr");
  ocrBox.textContent = targetField === "serie" ? "⏳ Leyendo serie..." : "⏳ Leyendo patrimonial...";
  ocrBox.style.display = "block";

  try {
    const worker = await getFastOcrWorker();
    const processed = preprocessCanvas(sourceCanvas, targetField === "patrimonial");
    const res = await worker.recognize(processed);
    const rawText = res.data.text.toUpperCase();

    if (targetField === "patrimonial") {
      const normalized = rawText.replace(/[OQCD]/g, "0").replace(/[IL|!]/g, "1");
      const m = normalized.match(/\b\d{5}\s*[-–—.·•_]\s*\d{2}\b/);
      if (m) {
        const cleanPat = m[0].replace(/\s+/g, "").replace(/[-–—.·•_]/g, "-");
        document.getElementById("cod-patrimonial").value = cleanPat;
        onPatrimonialInput();
        addRecentScan("pat", cleanPat);
        playBeep(950, 140);
        ocrBox.textContent = `✅ Detectado: ${cleanPat}`;
        tryBatchAutoSave();
      } else {
        ocrBox.textContent = "⚠️ No se leyó código patrimonial (5-2 dígitos). Acerca o usa Galería.";
      }
      return;
    }

    let serie = "";
    const labelMatch = rawText.match(/(?:SERIAL\s*(?:NUMBER|NO\.?)?|S\/N|SN|SERIE)\s*[:.#-]?\s*\*?([A-Z0-9-]{6,22})\*?/);
    if (labelMatch && labelMatch[1] && isValidSerialCandidate(sanitizeCode(labelMatch[1]))) {
      serie = sanitizeCode(labelMatch[1]);
    } else {
      const tokens = rawText.split(/[\s\n:*]+/);
      for (const tk of tokens) {
        const cleanTk = tk.replace(/[^A-Z0-9-]/g, "");
        if (isValidSerialCandidate(cleanTk) && /\d/.test(cleanTk)) { serie = cleanTk; break; }
      }
    }

    if (serie) {
      document.getElementById("serie").value = serie;
      onSerieInput();
      addRecentScan("ser", serie);
      playBeep(950, 140);
      ocrBox.textContent = `✅ Detectado: ${serie}`;
      tryBatchAutoSave();
    } else {
      ocrBox.textContent = "⚠️ No se detectó serie clara. Intenta acercar más o usa Galería.";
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
  return true;
}

// SINCRONIZACIÓN Y GUARDADO
async function syncCloud(manual) {
  if (isSyncing) return;
  isSyncing = true;
  const status = document.getElementById("cloud-status");
  if (manual) status.innerHTML = `<span class="live-dot"></span>Actualizando progreso en vivo...`;

  try {
    const r = await fetch(`${PERMANENT_SHEETS_URL}?t=${Date.now()}`);
    const data = await r.json();
    if (data.status === "ok" && Array.isArray(data.registros)) {
      cloudRecords = data.registros.filter(rec =>
        (rec.equipo && String(rec.equipo).trim() !== "") || (rec.serie && String(rec.serie).trim() !== "")
      );
      hasInitialCloudSync = true;
      refreshDirectoryDatalists();

      const hora = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      status.innerHTML = `<span class="live-dot"></span>En Vivo: ${cloudRecords.length} nuevos compartidos`;
      document.getElementById("last-sync-time").textContent = `Sincronizado: ${hora}`;
      updateCorrelativeID();
      renderLiveFeed();
      if (!isReadOnly()) validateCodes();
    }
  } catch (e) {
    status.textContent = "⚠️ Sin conexión temporal (guardando local)";
  } finally {
    isSyncing = false;
  }
}

async function saveEquipment() {
  if (!currentUser || isReadOnly()) return;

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
    registrador: currentUser,
    estadoFisico: document.getElementById("estado-fisico").value || "OPERATIVO",
    observacion: document.getElementById("observacion").value.trim().toUpperCase(),
    fechaHora: new Date().toLocaleString("sv-SE", { timeZone: "America/Lima" })
  };

  const missing = [];
  if (!rec.facultad) missing.push("FACULTAD");
  if (!rec.area) missing.push("ÁREA");
  if (!rec.codPatrimonial) missing.push("CÓDIGO PATRIMONIAL");
  if (!rec.serie) missing.push("NÚMERO DE SERIE");
  if (!rec.equipo) missing.push("EQUIPO");
  if (!rec.marca) missing.push("MARCA");
  if (!rec.modelo) missing.push("MODELO");

  if (missing.length > 0) return alert(`⛔ Falta completar:\n• ${missing.join("\n• ")}`);
  if (!isValidPatrimonialFormat(rec.codPatrimonial)) return alert("⛔ Formato patrimonial inválido (00000-00 o SIN CODIGO).");

  const btnSave = document.getElementById("btn-save");
  btnSave.disabled = true;
  btnSave.textContent = "⏳ GUARDANDO...";

  learnLocation(rec.facultad, rec.area);
  learnSeriesPattern(rec.serie, rec.equipo, rec.marca, rec.modelo);
  lastSavedRecord = rec;
  localStorage.setItem("unprg_last_saved_v18", JSON.stringify(lastSavedRecord));

  sessionRecords.unshift(rec);
  localStorage.setItem("unprg_session_v10", JSON.stringify(sessionRecords));
  renderLiveFeed();
  showSavedModal(rec);
  playBeep(1150, 110);

  document.getElementById("cod-patrimonial").value = "";
  const serInp = document.getElementById("serie");
  serInp.value = "";
  serInp.removeAttribute("maxlength");
  clearSerieHints();
  document.getElementById("observacion").value = "";
  document.getElementById("alert-auto").style.display = "none";
  document.getElementById("alert-ocr").style.display = "none";
  document.getElementById("alert-pat-warn").style.display = "none";

  if (!document.getElementById("lock-equipment").checked) {
    document.getElementById("equipo").value = "";
    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";
    setEstadoFisico("OPERATIVO");
    document.querySelectorAll("#equipo-chips .chip, #marca-chips .chip").forEach(c => c.classList.remove("active"));
    updateHelperChips();
  }
  if (!document.getElementById("lock-loc").checked) {
    document.getElementById("area").value = "";
  }

  updateCorrelativeID();
  btnSave.disabled = false;
  btnSave.textContent = "💾 GUARDAR EN EXCEL COMPARTIDO";

  try {
    const res = await fetch(PERMANENT_SHEETS_URL, { method: "POST", body: JSON.stringify(rec) });
    const out = await res.json();
    if (out.result === "duplicate_serie") {
      closeSavedModal();
      alert(`⛔ Otro compañero ya registró la Serie (${rec.serie}).`);
      sessionRecords = sessionRecords.filter(x => x.id !== rec.id);
      localStorage.setItem("unprg_session_v10", JSON.stringify(sessionRecords));
    } else {
      if (out.id) rec.id = Number(out.id);
      cloudRecords.push(rec);
    }
    await syncCloud(false);
  } catch (e) {
    offlineQueue.push(rec);
    localStorage.setItem("unprg_offline_v10", JSON.stringify(offlineQueue));
    updateOfflineUI();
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
  document.getElementById("offline-sticky-bar").style.display = offlineQueue.length > 0 ? "block" : "none";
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
  const buildKey = (r) => {
    const ser = String(r.serie || "").trim().toUpperCase();
    const pat = String(r.codPatrimonial || "").trim().toUpperCase();
    return !EMPTY_CODE_TOKENS.has(ser) ? `SER:${ser}` : `ID:${r.id}|PAT:${pat}`;
  };

  const map = new Map();
  cloudRecords.forEach(r => {
    if (!r || (!r.equipo && !r.serie)) return;
    map.set(buildKey(r), { ...r, registrador: r.registrador || "EQUIPO" });
  });

  if (!hasInitialCloudSync || offlineQueue.length > 0) {
    sessionRecords.forEach(r => {
      if (!r || (!r.equipo && !r.serie)) return;
      const k = buildKey(r);
      if (!map.has(k)) map.set(k, { ...r, registrador: r.registrador || currentUser });
    });
  }

  const list = Array.from(map.values()).sort((a, b) => Number(b.id) - Number(a.id));
  const patCounts = {};
  list.forEach(r => {
    const p = String(r.codPatrimonial || "").trim().toUpperCase();
    if (!EMPTY_CODE_TOKENS.has(p)) patCounts[p] = (patCounts[p] || 0) + 1;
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

  document.getElementById("stat-cloud-new").textContent = merged.length;
  document.getElementById("stat-my-count").textContent = merged.filter(r => String(r.registrador).toUpperCase() === currentUser).length;
  document.getElementById("stat-dup-pat").textContent = merged.filter(r => r.isRepeatedPat).length;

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
        String(r.area).toUpperCase().includes(query) ||
        String(r.estadoFisico || "").toUpperCase().includes(query) ||
        String(r.observacion || "").toUpperCase().includes(query)
      )
    : merged;

  document.getElementById("visible-rows-info").textContent = `Mostrando ${filtered.length} de ${merged.length} registros completos`;

  if (filtered.length === 0) {
    document.getElementById("tbody-recent").innerHTML =
      `<tr><td colspan="${isReadOnly() ? 6 : 7}" style="text-align:center; color:var(--muted); padding:14px;">No hay registros que coincidan.</td></tr>`;
    return;
  }

  document.getElementById("tbody-recent").innerHTML = filtered.map(r => `
    <tr class="${r.isRepeatedPat ? 'row-dup-pat' : ''}">
      <td><b>${r.id}</b></td>
      <td><span class="tag-user">👤 ${r.registrador || "EQUIPO"}</span>${r.fechaHora ? `<br><span style="font-size:0.64rem; color:#94a3b8;">${r.fechaHora.slice(5, 16)}</span>` : ""}</td>
      <td><b>${r.equipo || ""}</b><br><span style="color:var(--muted); font-size:0.72rem;">${r.marca || ""} ${r.modelo || ""}</span><br><span class="tag-estado">${r.estadoFisico || "OPERATIVO"}</span>${r.observacion ? `<div style="font-size:0.68rem; color:#fde047;">📝 ${r.observacion}</div>` : ""}</td>
      <td><b>${r.codPatrimonial || "SIN CODIGO"}</b>${r.isRepeatedPat ? '<br><span style="font-size:0.66rem; color:#fca5a5;">⚠️ REPETIDO</span>' : ''}</td>
      <td>${r.serie || "SIN SERIE"}</td>
      <td><b>${r.facultad || ""}</b><br><span style="color:#bae6fd; font-size:0.72rem;">${r.area || ""}</span></td>
      ${isReadOnly() ? "" : `<td><div class="row-actions"><button type="button" class="btn-edit-row" onclick="openEditModal(${r.id})">✏️ Editar</button><button type="button" class="btn-del-row" onclick="deleteRecord(${r.id})">🗑️ Borrar</button></div></td>`}
    </tr>
  `).join("");
}

function downloadCSV() {
  const merged = getMergedLiveRecords();
  if (merged.length === 0) return alert("No hay registros nuevos aún.");
  const head = ["ID", "EQUIPO", "COD PATRIMONIAL", "MARCA", "MODELO", "SERIE", "FACULTAD", "AREA", "REGISTRADOR", "ESTADO FISICO", "OBSERVACION", "FECHA_HORA", "PATRIMONIAL REPETIDO"];
  const lines = merged.map(r => [
    r.id, r.equipo, r.codPatrimonial, r.marca, r.modelo, r.serie, r.facultad, r.area,
    r.registrador || "EQUIPO", r.estadoFisico || "OPERATIVO", r.observacion || "", r.fechaHora || "",
    r.isRepeatedPat ? "SI" : "NO"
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

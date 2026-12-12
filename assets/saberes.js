/* Plan Dual · Saberes complementarios adquiridos en la Formación Dual 2026.
   Fuente: proyecto institucional de Formación Dual de cada escuela (carpetas de postulación DGETyFP).
   Cada proyecto: «escuela» (números o palabras que identifican la institución), «esp» (opcional, para escuelas
   con varias especialidades), «comunes» (saberes de todo el grupo) y «empresas» (saberes propios de cada empresa,
   identificada por «claves» que aparecen en el nombre cargado por la escuela). */
window.PD_SABERES = [
  {
    escuela: ['127'], titulo: 'Prácticas Profesionalizantes y Formación Dual – Red de entornos agroindustriales',
    fuente: 'Proyecto de Formación Dual 2026 · IPEA N.° 127 «Dr. Mateo Carusillo»',
    comunes: [
      'Normas de Higiene y Seguridad en la actividad agraria (Ley 19.587): uso de EPP, lectura de Hojas de Datos de Seguridad (HDS) y Análisis de Tarea Segura (ATS).',
      'Registro técnico diario en bitácora de campo y elaboración de informes que vinculan la práctica con los contenidos curriculares.'
    ],
    empresas: [
      { claves: ['OLEGA'], nombre: 'OLEGA S.A.', items: [
        'Control de calidad del maní: análisis físico-químicos, medición de humedad y detección de aflatoxinas.',
        'Inocuidad alimentaria: aplicación de Buenas Prácticas de Manufactura (BPM) y Procedimientos Operativos Estandarizados de Saneamiento (POES).',
        'Logística y trazabilidad: control de stock, pesaje y seguimiento documental de lotes desde el ingreso hasta el despacho.',
        'AgTech: uso de índices satelitales NDVI e inteligencia artificial para evaluar parcelas experimentales y salud vegetal.',
        'Ensayos de fertilización biológica y química y uso de microorganismos promotores del crecimiento (PGPR) en cultivos de maní.',
        'Análisis del impacto ambiental de la cadena del maní, del marco jurídico empresarial y de los contratos de logística.'
      ] }
    ]
  },
  {
    escuela: ['222'], titulo: 'Formación Dual en la cadena láctea',
    fuente: 'Propuesta de implementación Plan Dual 2026 · IPEA N.° 222 «Américo Milani»',
    comunes: [],
    empresas: [
      { claves: ['MANFREY'], nombre: 'Manfrey Cooperativa de Tamberos', items: [
        'Producción primaria lechera en un megatambo robótico con módulos free stall: rutinas de ordeñe automatizado, manejo y bienestar del rodeo.',
        'Industrialización de la leche: recepción, control de calidad y elaboración de productos lácteos para mercado interno y exportación.',
        'Comprensión integral de la cadena agroindustrial láctea, desde la producción primaria hasta el agregado de valor.',
        'Aplicación de normas de higiene, seguridad e inocuidad en planta industrial y en el tambo.'
      ] }
    ]
  },
  {
    escuela: ['33'], titulo: 'Implementación del Modelo de Formación Dual – Producción vegetal, animal e industrialización',
    fuente: 'Proyecto de Implementación del Modelo de Formación Dual · IPEA N.° 33 «Humberto Volando»',
    comunes: [
      'Gestión de la explotación agropecuaria: planificación del proyecto productivo, gestión de insumos, registro y control de procesos y evaluación de resultados.',
      'Aplicación de normas de seguridad e higiene y de protección del ambiente en los procesos productivos.',
      'Interpretación en inglés técnico de manuales, etiquetas, protocolos y documentación de los entornos productivos.'
    ],
    empresas: [
      { claves: ['CRAIKENSE', 'TAMBERA'], nombre: 'Coop. Agrícola Tambera El Craikense', items: [
        'Recepción y control de calidad de la leche como materia prima.',
        'Operación de equipos e instalaciones de la industria láctea.',
        'Elaboración de quesos, dulce de leche y otros productos lácteos.',
        'Envasado, conservación, almacenamiento y control de calidad del producto terminado.'
      ] },
      { claves: ['TIO PUJIO', 'GTP'], nombre: 'Grupo Tío Pujio (GTP)', items: [
        'Laboratorio de nutrición animal: análisis y control de calidad de alimentos.',
        'Recría: manejo de sistemas de producción animal, alimentación, nutrición y manejo reproductivo.'
      ] },
      { claves: ['VETERINARIA'], nombre: 'Veterinaria James Craik', items: [
        'Aplicación de planes sanitarios y control de enfermedades frecuentes del rodeo (mastitis, prevención).',
        'Manejo seguro de animales y de productos veterinarios.'
      ] }
    ]
  },
  {
    escuela: ['149'], titulo: 'Formación Dual en entorno industrial metalmecánico',
    fuente: 'Proyecto pedagógico de articulación escuela–empresa · IPEMyT N.° 149 «Alejandro Carbó» – Grupo Fumiscor',
    comunes: [],
    empresas: [
      { claves: ['FUMISCOR'], nombre: 'Fumiscor S.A.', items: [
        'Trabajo en un entorno industrial autopartista de alta tecnología, con estándares de calidad, precisión dimensional y trazabilidad.',
        'Procesamiento y armado metalmecánico de componentes estampados, articulado con la Formación Profesional homónima.',
        'Instalaciones eléctricas industriales: mediciones, verificación de circuitos, tableros y mantenimiento en planta.',
        'Normas de seguridad e higiene industrial, uso de EPP y organización del puesto de trabajo en línea de producción.',
        'Lectura de documentación técnica y control de calidad de piezas y procesos.'
      ] }
    ]
  },
  {
    escuela: ['173'], titulo: 'Prácticas Profesionalizantes – Formato Dual 2026',
    fuente: 'Proyecto de Prácticas Profesionalizantes 6.° y 7.° año 2026 · IPEMyT N.° 173 «Gdor. Juan B. Bustos»',
    comunes: [
      'Emprendimiento productivo escolar: diseño en SolidWorks, cálculo de costos, fabricación con máquinas-herramienta, montaje, pintura y embalaje.'
    ],
    empresas: [
      { claves: ['MAINERO'], nombre: 'Carlos Mainero y Cía. S.A.I.C.F.I.', items: [
        'Diseño, matricería y programación CNC: adaptación y prototipado de partes de maquinaria agrícola.',
        'Montaje e instalación de componentes, partes y equipos de maquinaria agropecuaria.',
        'Operación de tornería, soldadura, plegado y fraccionamiento; operación y programación de máquinas-herramienta CNC.',
        'Ensayos de materiales y control de calidad en la línea de producción.',
        'Mantenimiento predictivo, preventivo y correctivo de máquinas y equipos.',
        'Gestión de depósito, logística interna y abastecimiento; normativa de Higiene y Seguridad (Ley 19.587).'
      ] }
    ]
  },
  {
    escuela: ['310'], titulo: 'Proyecto Pasantías 2026: Programa Dual «Oficio de operario técnico»',
    fuente: 'Proyecto Pasantías 2026 – Programa Dual · IPEMyT N.° 310 «Puerto Argentino» – Porta Hnos. S.A.',
    comunes: [],
    empresas: [
      { claves: ['PORTA'], nombre: 'Porta Hnos. S.A.', items: [
        'Higiene y seguridad industrial y eléctrica: uso correcto de EPP y EPC y priorización de la seguridad en planta.',
        'Metrología eléctrica y mecánica: reconocimiento y uso de instrumentos de medición.',
        'Principios eléctricos aplicados: llave termomagnética y disyuntor diferencial, guardamotor, motor eléctrico, dimensionado de conductores y sistemas monofásicos y trifásicos.',
        'Manipulación correcta de máquinas-herramienta y herramientas de mano.',
        'Mantenimiento predictivo, preventivo y proactivo de equipos electromecánicos en entorno fabril real.',
        'CNC-CAD-CAM: programación de torno y fresa CNC, puesta a punto de parámetros y diseño de dispositivos.',
        'Informática aplicada (hardware y paquete Office), gestión de documentación técnica y hojas de datos.',
        'Habilidades blandas: responsabilidad, compromiso, cooperación, criterio, respeto y trabajo con tutores duales.'
      ] }
    ]
  },
  {
    escuela: ['89'], titulo: 'Ecosistema Técnico Regional – Modalidad Dual',
    fuente: 'Proyecto Institucional de Prácticas Profesionalizantes · IPETyM N.° 89 «Paula Albarracín»',
    comunes: [
      'Resolución de una problemática real planteada por la empresa y defensa del proyecto de mejora ante un tribunal mixto.',
      'Pasaporte de capacidades validado por el instructor industrial y bitácora semanal de seguridad y tareas.',
      'Mantenimiento eléctrico y mejora de la seguridad del edificio escolar junto a los MEP.'
    ],
    empresas: [
      { claves: ['CAPYC', 'COOPERATIVA', 'COOPETATIVA', 'PRODUCTORES'], nombre: 'CAPyC Devoto', items: [
        'Mantenimiento en plantas industriales (fabricación de envases plásticos).',
        'Servicio técnico en equipos de energía solar.'
      ] },
      { claves: ['AKRON'], nombre: 'Akron S.A.', items: [
        'Mecanizado de componentes y montaje de maquinaria agrícola.',
        'Logística y servicios de planta.'
      ] },
      { claves: ['AXION'], nombre: 'Axion S.A.', items: [
        'Mecanizado de componentes, soldadura e hidráulica.',
        'Control de calidad en equipos de elevación y manipulación.'
      ] },
      { claves: ['CONSTANTINI', 'COSTANTINI'], nombre: 'Rubén Costantini S.A.', items: [
        'Diseño y montaje de celdas robóticas.',
        'Automatización de procesos industriales.'
      ] },
      { claves: ['WEG'], nombre: 'WEG Equipamientos Eléctricos S.A.', items: [
        'Montaje de motorreductores.',
        'Control y gestión de almacenes.'
      ] },
      { claves: ['ARCARI', 'AMSI'], nombre: 'AMSI · Arcari Héctor', items: [
        'Montaje de tableros eléctricos industriales.',
        'Instalaciones eléctricas, electromecánicas y electrónicas.'
      ] }
    ]
  },
  {
    escuela: ['110'], titulo: 'Proyecto de Formación Dual 2026: Gestión Integral de Recursos Naturales',
    fuente: 'Proyecto de Formación Dual 2026 · IPET N.° 110 «Manuel Hidalgo»',
    comunes: [
      'Muestreo y control de calidad de minerales, rocas, agua y efluentes, con trazabilidad y cadena de custodia de muestras.',
      'Análisis físico-químicos de laboratorio y gestión del recurso hídrico: prototipo de potabilización con calcita reciclada (Proyecto PIE).',
      'Monitoreo ambiental con sensores IIoT y georreferenciación de puntos de muestreo con software GIS y GPS.',
      'Protocolos de seguridad PETS y ATS en el puesto de trabajo y normativa minera y ambiental (Res. 025/98).',
      'Evaluación de impacto ambiental: inventario de agentes afectados y planes de remediación y cierre.',
      'Interpretación en inglés técnico de manuales de maquinaria y normas ISO.'
    ],
    empresas: [
      { claves: ['LAS CANADAS'], nombre: 'Comuna Las Cañadas', items: [
        'Captación y tratamiento de agua subterránea para los parajes de Negro Huasi y Agua Colorada.'
      ] },
      { claves: ['SAN MARCOS'], nombre: 'Municipalidad de San Marcos Sierras', items: [
        'Gestión de servicios técnicos municipales vinculados al recurso hídrico y la remediación ambiental.'
      ] }
    ]
  },
  {
    escuela: ['129'], titulo: 'Proyecto de Formación Dual 2026 – Maestro Mayor de Obras',
    fuente: 'Proyecto de Formación Dual 2026 · IPET N.° 129 «Héroes de Malvinas» – Aguas Cordobesas',
    comunes: [],
    empresas: [
      { claves: ['AGUAS CORDOBESAS'], nombre: 'Aguas Cordobesas S.A.', items: [
        'Inducción en sistemas de gestión certificados: calidad (ISO 9001), ambiente (ISO 14001) y seguridad y salud en el trabajo (ISO 45001).',
        'Prevención de riesgos operativos: EPP, espacios confinados, trabajo en altura, trabajo en caliente y respuesta ante incendios.',
        'Asistencia técnica de obras: inspecciones, relevamientos en campo, registro fotográfico, croquis y documentación «conforme a obra».',
        'Asistencia en proyectos: digitalización de planos en CAD, cómputos métricos, memorias descriptivas y estudios de factibilidad.',
        'Operación y mantenimiento de redes: relevamiento de válvulas y cámaras, órdenes de trabajo y control de aperturas y reposiciones de veredas.',
        'Laboratorio de materiales de red y depósito: preparación de muestras, registro de ensayos, inventarios y control de materiales.',
        'Formación complementaria en buenas prácticas ambientales, ética empresarial, integridad e inteligencia emocional.'
      ] }
    ]
  },
  {
    escuela: ['430'], titulo: 'Plan Dual en 7.° año – Industria 4.0',
    fuente: 'Plan Dual IPET 430 · Instituto Técnico Industrial Zona Norte',
    comunes: [],
    empresas: [
      { claves: ['PRODISMO'], nombre: 'Prodismo', items: [
        'Inducción y seguridad en entornos industriales 4.0.',
        'Programación básica de PLC e integración PLC + SCADA + robot.',
        'IoT industrial: sensores, adquisición de datos y comunicaciones industriales.',
        'Gemelos digitales y sistemas MES de gestión de la producción.',
        'Metalurgia, moldes y matrices: procesos de fabricación, CNC y control dimensional.',
        'Desarrollo y presentación de un proyecto tecnológico de innovación en contexto productivo real.'
      ] }
    ]
  },
  {
    escuela: ['50'], esp: 'ELECTRICIDAD', titulo: 'Escuela Dual – Electricidad',
    fuente: 'Informe técnico Escuela Dual Electricidad · IPET N.° 50 «Ing. Emilio F. Olmos»',
    comunes: [
      'Contenidos transversales en planta: protocolos de seguridad, EPP, extintores, señalización, riesgos laborales y convenios colectivos de trabajo.',
      'Informe bimestral individual de lo desarrollado en la empresa, supervisado por la escuela y la empresa.'
    ],
    empresas: [
      { claves: ['ARCARI', 'AMSI'], nombre: 'AMSI · Arcari Héctor', items: [
        'Construcción de tableros eléctricos y electrónicos para control de sistemas automáticos.',
        'Conexionado de equipos de potencia trifásicos y verificación de circuitos.'
      ] },
      { claves: ['CIDEME', 'UTN'], nombre: 'CIDEME – UTN San Francisco', items: [
        'Medición de parámetros de motores eléctricos.',
        'Montaje e instalación de componentes, equipos y máquinas eléctricas.'
      ] },
      { claves: ['WEG'], nombre: 'WEG Equipamientos Eléctricos', items: [
        'Mediciones en sistemas de energía solar fotovoltaica e híbridos.',
        'Armado de motores eléctricos y cálculo de instalaciones y tableros.'
      ] },
      { claves: ['ELECTROSUR'], nombre: 'Electrosur S.R.L.', items: [
        'Comercialización, selección y asesoramiento en componentes y equipos eléctricos.'
      ] }
    ]
  },
  {
    escuela: ['50'], esp: 'AUTOMOTOR', titulo: 'Escuela Dual – Automotores',
    fuente: 'Informe técnico Escuela Dual Automotores · IPET N.° 50 «Ing. Emilio F. Olmos»',
    comunes: [
      'Interpretación y aplicación de la normativa técnica, ambiental y de seguridad laboral, incluidos los protocolos de la Revisión Técnica Obligatoria.',
      'Gestión y control de procesos de servicio en talleres del sector automotor.'
    ],
    empresas: [
      { claves: ['GARETTO'], nombre: 'Garetto e Hijos SAS', items: [
        'Servicios de taller automotor y programación de ECU.'
      ] },
      { claves: ['CORDOBA MOTOS', 'CORDOBA MOTORS'], nombre: 'Córdoba Motos S.R.L.', items: [
        'Servicios de postventa y mantenimiento de motocicletas.'
      ] },
      { claves: ['DEPETRIS'], nombre: 'Taller Néstor Depetris', items: [
        'Mantenimiento preventivo, predictivo y correctivo de motores, transmisiones, frenos, dirección, suspensión y sistemas auxiliares.'
      ] },
      { claves: ['CRAVERO'], nombre: 'Direcciones Asistidas Cravero', items: [
        'Mantenimiento y reparación de unidades de dirección de vehículos.'
      ] }
    ]
  },
  {
    escuela: ['50'], esp: 'ELECTRONIC', titulo: 'Escuela Dual – Electrónica',
    fuente: 'Informe técnico Escuela Dual Electrónica · IPET N.° 50 «Ing. Emilio F. Olmos»',
    comunes: [
      'Configuración de sistemas embebidos y dispositivos IoT/IIoT, integración de sensores y procesamiento de datos con herramientas de programación.',
      'Instalación de productos y equipos electrónicos integrados a sistemas existentes.'
    ],
    empresas: [
      { claves: ['ARCARI', 'AMSI'], nombre: 'AMSI · Arcari Héctor', items: [
        'Construcción de tableros eléctricos y electrónicos para control de sistemas automáticos.'
      ] },
      { claves: ['MSF'], nombre: 'MSF Tech S.A.', items: [
        'Desarrollo de sistemas electrónicos a medida, armado de plaquetas de última tecnología y robótica.'
      ] },
      { claves: ['COMPUTROL'], nombre: 'Computrol S.R.L.', items: [
        'Control de maquinaria moderna para el armado de plaquetas electrónicas y fabricación de estabilizadores de tensión.'
      ] }
    ]
  },
  {
    escuela: ['50'], esp: 'MECANIC', titulo: 'Escuela Dual – Mecánica',
    fuente: 'Informe técnico Escuela Dual Mecánica · IPET N.° 50 «Ing. Emilio F. Olmos»',
    comunes: [],
    empresas: [
      { claves: ['AXION'], nombre: 'Axion Lift', items: [
        'Uso y carga de programas CNC, simulación y verificación dimensional digital.',
        'Operación de máquinas-herramienta convencionales y asistencia en máquinas CNC con control metrológico.',
        'Soldadura y prácticas con software de diseño mecánico.',
        'Robótica aplicada a la fabricación de hidroelevadores y grúas.'
      ] }
    ]
  },
  {
    escuela: ['70'], titulo: 'Proyecto de Formación Dual – Industrialización de la Madera y el Mueble',
    fuente: 'Proyecto de Formación Dual · IPET N.° 70 «Prof. Dr. Humberto Dionisi» – JCL Sillas y Mesas',
    comunes: [],
    empresas: [
      { claves: ['JCL'], nombre: 'JCL Sillas y Mesas', items: [
        'Reconocimiento del proceso de fabricación de sillas y operación asistida de máquinas automáticas en línea.',
        'Estibado, clasificación y acondicionamiento de madera; carga y descarga del horno de secado.',
        'Desmolde de madera curvada, encolado y ensamblado de piezas.',
        'Terminación superficial: lijado, teñido y lustrado.',
        'Tapizado (colocación de lienzo) y control de calidad del producto.',
        'Interpretación de planos y despieces, hojas de proceso y matriz de riesgos del puesto de trabajo.'
      ] }
    ]
  },
  {
    escuela: ['133'], titulo: 'Proyecto de Formación Dual 2026 – Construcción industrializada Steel Frame',
    fuente: 'Proyecto de Formación Dual 2026 · IPETyM N.° 133 «Dr. Florencio Escardó» – Steelplex',
    comunes: [],
    empresas: [
      { claves: ['STEELPLEX', 'EDISUR'], nombre: 'Steelplex (Grupo Edisur)', items: [
        'Sistema constructivo Steel Frame: perfilado en frío (roll forming) y ensamblado de paneles con modulación de 40 y 48 cm.',
        'Ingeniería de detalle: planos CAD/BIM, modelado 3D, despiece de paneles y cómputo de perfilería, placas y aislaciones.',
        'Inspección y montaje en obra: anclajes, fijaciones, escuadras, plomos y documentación «conforme a obra».',
        'Control de calidad de materiales: acero galvanizado, barreras de agua y viento, aislaciones y certificados.',
        'Planificación de la producción: órdenes de trabajo, trazabilidad de perfiles y logística de despacho.',
        'Seguridad en planta industrial: EPP, maquinaria de corte y perfilado, trabajo en altura y movimiento de cargas.'
      ] }
    ]
  },
  {
    escuela: ['PROA'], titulo: 'Formación en Ambiente de Trabajo – Práctica Profesionalizante (Plan Dual)',
    fuente: 'Proyecto de Prácticas Profesionalizantes 2026 · ProA Técnica San Francisco',
    comunes: [
      'Ciclo de vida del software: relevamiento de requerimientos, análisis, diseño, codificación, testing, documentación y soporte.',
      'Bases de datos en entornos reales: consultas SQL para mantenimiento y reportes y administración de bases de datos.',
      'Control de versiones con Git y GitHub, depuración y reporte de errores.',
      'Políticas de seguridad de la información, ética profesional y confidencialidad en el manejo de datos.',
      'Trabajo híbrido presencial y remoto, comunicación profesional y documentación técnica en inglés.',
      'Ergonomía y normativa de higiene y seguridad en el puesto de trabajo informático.',
      'Cultura organizacional en pymes tecnológicas, roles de equipo y gestión de emprendimientos.'
    ],
    empresas: []
  },
  {
    escuela: ['246'], titulo: 'Formación Dual – Óptica Oftálmica e Instrumental',
    fuente: 'IPETyM N.° 246 «Amadeo Sabattini» – Cámara de Ópticas de la Provincia de Córdoba',
    pendiente: true, comunes: [], empresas: []
  }
];

/* Devuelve { proyecto, comunes, empresas:[...] } para un certificado (institución, especialidad, empresa). */
window.PD_SABER = function (cert) {
  function n(s) { return ' ' + String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ') + ' '; }
  var inst = n(cert.institucion), esp = n(cert.especialidad), emp = n(cert.empresa);
  var cand = PD_SABERES.filter(function (p) {
    return p.escuela.some(function (k) { return inst.indexOf(' ' + k + ' ') > -1; });
  });
  if (!cand.length) return null;
  var p = cand.filter(function (c) { return !c.esp || esp.indexOf(c.esp) > -1; })[0] || cand[0];
  var emps = p.empresas.filter(function (e) {
    return e.claves.some(function (k) { return emp.indexOf(' ' + k + ' ') > -1 || emp.indexOf(' ' + k) > -1; });
  });
  return { proyecto: p, comunes: p.comunes, empresas: emps };
};

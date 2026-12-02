/* Perfiles profesionales por especialidad (Educación Secundaria Técnica de Córdoba).
   Fuente: diseños curriculares SIPEC-CBA, «Perfil profesional» de cada especialidad:
   https://www.igualdadycalidadcba.gov.ar/SIPEC-CBA/publicaciones/EducacionSecundaria/SecundariaTecnica.php
   Se muestran en el dorso del certificado (página de validación).
   «areas»: áreas de competencia del perfil · «capacidades»: saberes y capacidades que acredita. */
window.PD_PERFILES = [
  { re: /[oó]ptic/i, titulo: 'Técnico en Óptica Oftálmica e Instrumental', pdf: 'OPTICA.pdf', areas: [], capacidades: [] },
  { re: /avi[oó]nic|aeron[aá]ut/i, titulo: 'Técnico Aviónico', pdf: 'AERONAUTICA.pdf', areas: [], capacidades: [] },
  { re: /miner/i, titulo: 'Técnico en Minería', pdf: 'MINERIA.pdf', areas: [], capacidades: [] },
  { re: /aliment/i, titulo: 'Técnico en Industrias de los Alimentos', pdf: 'ALIMENTOS.pdf', areas: [], capacidades: [] },
  { re: /proceso/i, titulo: 'Técnico en Industrias de Procesos', pdf: 'PROCESOS.pdf', areas: [], capacidades: [] },
  { re: /qu[ií]mic/i, titulo: 'Técnico Químico', pdf: 'QUIMICA.pdf', areas: [], capacidades: [] },
  { re: /electromec/i, titulo: 'Técnico en Equipos e Instalaciones Electromecánicas',
    alcance: ["Proyectar equipos e instalaciones mecánicas, electromecánicas, neumáticas, oleohidráulicas, eléctricas y de control, herramientas y dispositivos.", "Realizar ensayos de materiales y ensayos eléctricos, mecánicos y electromecánicos.", "Operar equipos e instalaciones y dispositivos de accionamiento y control de la producción y máquinas herramienta.", "Realizar los mantenimientos predictivo, preventivo, funcional operativo y correctivo de componentes, equipos e instalaciones.", "Montar dispositivos y componentes de equipos e instalaciones mecánicas, eléctricas y electromecánicas.", "Instalar líneas de consumo y distribución de energía eléctrica de baja y media tensión.", "Realizar la selección, asesoramiento y comercialización de equipamiento e instalaciones electromecánicas.", "Generar emprendimientos."], pdf: 'ELECTROMECANICA.pdf',
    areas: [
      'Proyectar equipos e instalaciones mecánicas, electromecánicas, neumáticas, oleohidráulicas, circuitos de control, herramientas y dispositivos.',
      'Realizar ensayos de materiales y ensayos eléctricos, mecánicos y electromecánicos.',
      'Operar equipos, instalaciones y dispositivos de accionamiento y control de la producción y máquinas herramienta.',
      'Realizar mantenimiento predictivo, preventivo, funcional operativo y correctivo de componentes, equipos e instalaciones.',
      'Montar dispositivos y componentes de equipos e instalaciones mecánicas, eléctricas y electromecánicas.',
      'Instalar líneas de consumo y distribución de energía eléctrica de baja y media tensión.',
      'Seleccionar, asesorar y comercializar equipamiento e instalaciones electromecánicas.',
      'Generar y/o participar de emprendimientos.'
    ],
    capacidades: [
      'Interpretar las características técnicas y funcionales de equipos e instalaciones.',
      'Realizar e interpretar ensayos de materiales, eléctricos, mecánicos y electromecánicos.',
      'Utilizar racionalmente la energía y los materiales en los procesos de producción.',
      'Aplicar en forma permanente las normas de seguridad e higiene en la operación y el montaje.'
    ] },
  { re: /electr[oó]nic/i, titulo: 'Técnico en Electrónica',
    alcance: ["Proyectar componentes y equipos de electrónica analógica y/o digital de baja y mediana complejidad.", "Realizar ensayos y mediciones eléctricas y electrónicas.", "Operar componentes, productos y equipos electrónicos.", "Mantener componentes, productos y equipos electrónicos (mantenimiento predictivo, preventivo, funcional operativo y correctivo).", "Montar dispositivos y componentes electrónicos.", "Instalar productos y equipos electrónicos.", "Seleccionar, asesorar y comercializar dispositivos, componentes, productos y equipos electrónicos.", "Generar y/o participar de emprendimientos vinculados con la electrónica de baja y mediana complejidad."], pdf: 'ELECTRONICA.pdf',
    areas: [
      'Proyectar componentes y productos electrónicos.',
      'Montar e instalar componentes, productos y equipos electrónicos.',
      'Operar y mantener componentes, productos y equipos electrónicos.',
      'Comercializar, seleccionar y asesorar en componentes, productos, equipos e instalaciones electrónicas.',
      'Generar y/o participar de emprendimientos.'
    ],
    capacidades: [
      'Proyectar componentes y equipos de electrónica analógica y digital de baja y mediana complejidad.',
      'Diseñar circuitos de lógica digital y programar microcontroladores.',
      'Realizar ensayos y mediciones eléctricas y electrónicas, y pruebas de calidad y fiabilidad.',
      'Realizar mantenimiento predictivo, preventivo y correctivo de equipos electrónicos.'
    ] },
  { re: /electricidad|electricista/i, titulo: 'Técnico Electricista',
    alcance: ["Proyectar instalaciones eléctricas de corrientes débiles, muy baja, baja y media tensión.", "Operar máquinas e instalaciones eléctricas.", "Montar e instalar componentes, máquinas, equipos e instalaciones eléctricas.", "Mantener máquinas e instalaciones eléctricas.", "Gestionar procesos constructivos de instalaciones eléctricas.", "Comercializar, seleccionar y asesorar en componentes, máquinas, equipos e instalaciones eléctricas.", "Generar y/o participar de emprendimientos."], pdf: 'ELECTRICIDAD.pdf',
    areas: [
      'Proyectar instalaciones eléctricas de corrientes débiles, muy baja, baja y media tensión.',
      'Operar máquinas e instalaciones eléctricas.',
      'Montar e instalar componentes, máquinas, equipos e instalaciones eléctricas.',
      'Mantener máquinas e instalaciones eléctricas.',
      'Gestionar procesos constructivos de instalaciones eléctricas.',
      'Comercializar, seleccionar y asesorar en componentes, máquinas, equipos e instalaciones eléctricas.',
      'Generar y/o participar de emprendimientos.'
    ],
    capacidades: [
      'Realizar mediciones eléctricas e interpretar protocolos de ensayo.',
      'Aplicar normas de seguridad y de riesgo eléctrico, incluida la puesta a tierra.',
      'Planificar y ejecutar el mantenimiento preventivo y correctivo de instalaciones.',
      'Dirigir y administrar procesos constructivos de instalaciones eléctricas.'
    ] },
  { re: /automotor/i, titulo: 'Técnico en Automotores',
    alcance: ["Proyectar, diseñar y calcular componentes, sistemas e instalaciones del automotor.", "Montar y desmontar componentes, sistemas e instalaciones del automotor.", "Verificar y evaluar componentes, sistemas e instalaciones del automotor.", "Operar y mantener componentes, sistemas e instalaciones del automotor.", "Realizar e interpretar ensayos de motores, sistemas e instalaciones.", "Comercializar, seleccionar y asesorar en servicios y productos del área automotriz.", "Generar emprendimientos."], pdf: 'AUTOMOTORES.pdf',
    areas: [
      'Proyectar componentes, sistemas e instalaciones del automotor.',
      'Montar y desmontar componentes, sistemas e instalaciones del automotor.',
      'Verificar y evaluar componentes, sistemas e instalaciones de automotores.',
      'Operar sistemas e instalaciones mecánicas, eléctricas, electrónicas, hidráulicas y oleoneumáticas.',
      'Mantener componentes, sistemas e instalaciones del automotor.',
      'Comercializar, seleccionar y asesorar en servicios y productos del área automotriz.',
      'Generar y/o participar en emprendimientos.'
    ],
    capacidades: [
      'Verificar componentes y detectar averías, pérdidas de fluidos o fisuras.',
      'Realizar mantenimiento preventivo, predictivo y correctivo de sistemas del automotor.',
      'Realizar e interpretar ensayos de motores, sistemas e instalaciones.',
      'Reparar fallas aplicando normas de seguridad, calidad y cuidado del ambiente.'
    ] },
  { re: /mec[aá]nic/i, titulo: 'Técnico Mecánico',
    alcance: ["Diseñar, proyectar y construir elementos, dispositivos, equipos e instalaciones mecánicas de baja y mediana complejidad.", "Efectuar el proyecto y montaje de las instalaciones de servicios para cumplir en tiempo y forma con los requerimientos del proceso productivo.", "Montar e instalar elementos, dispositivos, equipamiento, artefactos e instalaciones mecánicas de baja y mediana complejidad.", "Operar equipos e instalaciones industriales en general.", "Operar máquinas-herramientas convencionales y CNC, además de programar la fabricación de piezas en máquinas CNC.", "Programar y realizar el mantenimiento de sistemas de equipamiento mecánico.", "Efectuar ensayos de materiales y de comprobación de propiedades físicas y mecánicas en elementos, dispositivos y equipos.", "Prestar servicio de consultoría y de asesoramiento técnico en la selección, adquisición y montaje de elementos y dispositivos mecánicos.", "Gestionar y supervisar las existencias de stocks de materia prima, insumos y servicios.", "Realizar prestación de servicio de logística para la comercialización.", "Asesorar, gestionar y/o generar nuevos emprendimientos vinculados con el área de desempeño profesional."], pdf: 'MECANICA.pdf',
    areas: [
      'Proyectar componentes, dispositivos e instalaciones mecánicas.',
      'Construir prototipos de elementos, dispositivos y equipos mecánicos.',
      'Montar equipos y sistemas mecánicos.',
      'Instalar dispositivos, equipos e instalaciones industriales.',
      'Operar equipos, máquinas herramienta e instalaciones industriales en general.',
      'Realizar tareas de mantenimiento de las instalaciones en todas sus etapas y formas.',
      'Realizar e interpretar ensayos de laboratorio de materiales, equipos y dispositivos mecánicos.',
      'Planificar, gestionar y comercializar insumos, productos, equipamiento e instalaciones.',
      'Generar y/o participar de emprendimientos.'
    ],
    capacidades: [
      'Operar máquinas herramienta convencionales y CNC, y programar piezas en CNC.',
      'Montar e instalar equipos, dispositivos e instalaciones mecánicas.',
      'Realizar mantenimiento preventivo, predictivo y correctivo según planes de mantenimiento.',
      'Realizar ensayos de materiales y verificar sus propiedades físicas y mecánicas.'
    ] },
  { re: /maestro mayor|construcci|\bmmo\b/i, titulo: 'Maestro Mayor de Obras',
    alcance: ["Analizar las necesidades de un cliente y elaborar el programa de necesidades.", "Elaborar anteproyectos de soluciones espaciales edilicias, constructivas y técnicas para un programa de necesidades.", "Proyectar soluciones espaciales edilicias, constructivas y técnicas para un anteproyecto determinado.", "Dirigir la ejecución de procesos constructivos en general.", "Gestionar y administrar la ejecución del proceso constructivo en general.", "Prestar servicios de evaluación técnica a terceros.", "Asesorar técnicamente a terceros."], pdf: 'MMO.pdf',
    areas: [
      'Analizar las necesidades de un cliente y elaborar el programa de necesidades.',
      'Elaborar anteproyectos y proyectar soluciones espaciales, constructivas y técnicas.',
      'Dirigir la ejecución de procesos constructivos en general.',
      'Gestionar y administrar la ejecución del proceso constructivo.',
      'Prestar servicios de evaluación técnica y asesorar técnicamente a terceros.',
      'Comercializar servicios y seleccionar y adquirir productos de la construcción.'
    ],
    capacidades: [
      'Elaborar documentación gráfica y escrita de proyectos para su aprobación.',
      'Realizar trabajos topográficos y de replanteo.',
      'Controlar la calidad de las construcciones e instalaciones.',
      'Aplicar el marco normativo de la construcción: ambiente, salud y seguridad laboral.'
    ] },
  { re: /programaci/i, titulo: 'Técnico en Programación', pdf: 'INFORMATICA.pdf',
    areas: [
      'Interpretar especificaciones de diseño y requerimientos de los usuarios.',
      'Desarrollar, codificar y documentar programas, módulos y componentes de software.',
      'Verificar y probar el software desarrollado, y corregir errores.',
      'Implementar, instalar y mantener aplicaciones de software.',
      'Participar en equipos de desarrollo y en la gestión de proyectos de software.',
      'Generar y/o participar de emprendimientos.'
    ],
    capacidades: [] },
  { re: /inform[aá]tic/i, titulo: 'Técnico en Informática Profesional y Personal',
    alcance: ["Facilitar la operatoria del usuario.", "Mantener la integridad de los datos locales del usuario.", "Instalar y poner en marcha componentes o sistemas, equipos y redes.", "Mantener equipos y sistemas de baja complejidad o componentes de los mismos.", "Optimizar el ambiente informático de trabajo del usuario.", "Asesorar y apoyar en la compra y en la venta de productos o servicios informáticos.", "Autogestionar sus actividades."], pdf: 'INFORMATICA.pdf',
    areas: [
      'Instalar, configurar y mantener equipos informáticos y redes.',
      'Asistir a usuarios en el uso de sistemas y aplicaciones.',
      'Desarrollar aplicaciones y soluciones informáticas sencillas.',
      'Generar y/o participar de emprendimientos.'
    ],
    capacidades: [
      'Diagnosticar y resolver fallas de hardware y software.',
      'Configurar redes y servicios informáticos.',
      'Aplicar normas de seguridad informática.'
    ] },
  { re: /madera|mueble|carpinter/i, titulo: 'Técnico en Industrialización de la Madera y el Mueble',
    alcance: ["Transformar la materia para la obtención de productos semielaborados y elaborados.", "Diseñar y desarrollar planos de muebles y proyectar su fabricación.", "Organizar, gestionar y controlar la producción.", "Construir a medida elementos de carpintería y mueble.", "Realizar instalación «en obra».", "Operar máquinas en las fases de mecanizado.", "Generar y/o participar de emprendimientos."], pdf: 'CARPINTERIA.pdf',
    areas: [
      'Transformar la materia prima para obtener productos semielaborados y elaborados, con control de calidad.',
      'Diseñar y desarrollar planos de muebles y proyectar su fabricación, incluida la supervisión de prototipos.',
      'Organizar, gestionar y controlar la producción de carpintería y mueble.',
      'Construir a medida elementos de carpintería y mueble, y gestionar un pequeño taller o empresa.',
      'Realizar la instalación en obra, con ajustes y adaptaciones.',
      'Operar máquinas en las fases de mecanizado, montaje, acabado, embalaje y expedición.',
      'Generar y/o participar en emprendimientos.'
    ],
    capacidades: [
      'Controlar la calidad en el almacenamiento, preparación, mecanizado y armado de la madera.',
      'Elaborar planos y documentación técnica con programas informáticos.',
      'Planificar y controlar la producción y los recursos.',
      'Operar máquinas de mecanizado conforme a las normas de seguridad.'
    ] },
  { re: /agropecuari/i, titulo: 'Técnico en Producción Agropecuaria',
    alcance: ["Organizar y gestionar una explotación familiar o empresarial pequeña o mediana, de acuerdo con sus objetivos y recursos disponibles.", "Realizar las operaciones o labores de las distintas fases de los procesos de producción vegetal y animal, con criterios de rentabilidad y sostenibilidad.", "Efectuar las operaciones de industrialización en pequeña escala de productos alimenticios de origen animal y/o vegetal.", "Realizar el mantenimiento primario, la preparación y la operación de las instalaciones, máquinas, equipos y herramientas de la explotación agropecuaria."], pdf: 'AGRO.pdf',
    areas: [
      'Organizar y gestionar una explotación agropecuaria pequeña o mediana.',
      'Mantener en uso, preparar y operar maquinaria, equipos e instalaciones.',
      'Realizar las operaciones y labores de producción vegetal.',
      'Realizar las operaciones de producción animal.',
      'Realizar la industrialización de la producción en pequeña escala.'
    ],
    capacidades: [
      'Manejar y conservar los recursos suelo y agua para una producción sustentable.',
      'Participar en el análisis, diseño y ejecución de proyectos productivos.',
      'Comprender el marco jurídico de las actividades agropecuarias y su comercialización.',
      'Colaborar en los procesos de producción, gestión y comercialización.'
    ] }
];

/* Capacidades comunes a todos los perfiles técnicos y a la formación en ambientes de trabajo */
window.PD_COMUNES = [
  'Aplicar conocimientos de ciencias básicas en contextos productivos reales.',
  'Participar en el análisis, diseño o ejecución de proyectos tecnológicos productivos.',
  'Comprender el marco jurídico de protección ambiental, salud, seguridad en el trabajo y relaciones laborales.',
  'Desempeñarse en una organización real: cumplir normas, horarios y procedimientos, y trabajar en equipo.'
];

window.PD_PERFIL = function (especialidad) {
  var e = String(especialidad || '');
  for (var i = 0; i < PD_PERFILES.length; i++) if (PD_PERFILES[i].re.test(e)) return PD_PERFILES[i];
  return null;
};

/* Especialidades del formulario (Res. Ministerial N.° 565/11) y enlace al plan de estudio (SIPEC) */
window.PD_SIPEC = 'https://www.igualdadycalidadcba.gov.ar/SIPEC-CBA/publicaciones/EducacionSecundaria/Tecnica/especialidades/';
window.PD_ESPECIALIDADES = [
  { nombre: 'Aeronáutica (Técnico Aviónico)', pdf: 'AERONAUTICA.pdf' },
  { nombre: 'Producción Agropecuaria', pdf: 'AGRO.pdf' },
  { nombre: 'Industrias de los Alimentos', pdf: 'ALIMENTOS.pdf' },
  { nombre: 'Automotores', pdf: 'AUTOMOTORES.pdf' },
  { nombre: 'Industrialización de la Madera y el Mueble', pdf: 'CARPINTERIA.pdf' },
  { nombre: 'Electricidad', pdf: 'ELECTRICIDAD.pdf' },
  { nombre: 'Equipos e Instalaciones Electromecánicas', pdf: 'ELECTROMECANICA.pdf' },
  { nombre: 'Electrónica', pdf: 'ELECTRONICA.pdf' },
  { nombre: 'Informática Profesional y Personal', pdf: 'INFORMATICA.pdf' },
  { nombre: 'Programación', pdf: 'INFORMATICA.pdf' },
  { nombre: 'Mecánica', pdf: 'MECANICA.pdf' },
  { nombre: 'Mecanización Agropecuaria', pdf: 'MECANICA.pdf' },
  { nombre: 'Minería', pdf: 'MINERIA.pdf' },
  { nombre: 'Maestro Mayor de Obras', pdf: 'MMO.pdf' },
  { nombre: 'Óptica Oftálmica e Instrumental', pdf: 'OPTICA.pdf' },
  { nombre: 'Industrias de Procesos', pdf: 'PROCESOS.pdf' },
  { nombre: 'Química', pdf: 'QUIMICA.pdf' }
];
window.PD_PLAN_PDF = function (esp) {
  var e = String(esp || ''), n = e.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  var R = [[/aeronaut|avionic/, 'AERONAUTICA.pdf'], [/mecanizacion/, 'MECANICA.pdf'], [/agropecuari|agro/, 'AGRO.pdf'], [/aliment/, 'ALIMENTOS.pdf'], [/automotor/, 'AUTOMOTORES.pdf'],
    [/madera|mueble|carpinter/, 'CARPINTERIA.pdf'], [/electromec/, 'ELECTROMECANICA.pdf'], [/electronic/, 'ELECTRONICA.pdf'], [/electric/, 'ELECTRICIDAD.pdf'],
    [/informatic|programac/, 'INFORMATICA.pdf'], [/mecanic/, 'MECANICA.pdf'], [/miner/, 'MINERIA.pdf'], [/maestro mayor|construcc|mmo/, 'MMO.pdf'], [/optic/, 'OPTICA.pdf'],
    [/proceso/, 'PROCESOS.pdf'], [/quimic/, 'QUIMICA.pdf']];
  for (var i = 0; i < R.length; i++) if (R[i][0].test(n)) return PD_SIPEC + R[i][1];
  return '';
};

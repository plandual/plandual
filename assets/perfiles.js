/* Perfiles profesionales por especialidad (Educación Secundaria Técnica de Córdoba).
   Fuente: diseños curriculares SIPEC-CBA, «Perfil profesional» de cada especialidad:
   https://www.igualdadycalidadcba.gov.ar/SIPEC-CBA/publicaciones/EducacionSecundaria/SecundariaTecnica.php
   Se muestran en el dorso del certificado (página de validación).
   «areas»: áreas de competencia del perfil · «capacidades»: saberes y capacidades que acredita. */
window.PD_PERFILES = [
  { re: /electromec/i, titulo: 'Técnico en Equipos e Instalaciones Electromecánicas', pdf: 'ELECTROMECANICA.pdf',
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
  { re: /electr[oó]nic/i, titulo: 'Técnico en Electrónica', pdf: 'ELECTRONICA.pdf',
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
  { re: /electricidad|electricista/i, titulo: 'Técnico Electricista', pdf: 'ELECTRICIDAD.pdf',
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
  { re: /automotor/i, titulo: 'Técnico en Automotores', pdf: 'AUTOMOTORES.pdf',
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
  { re: /mec[aá]nic/i, titulo: 'Técnico Mecánico', pdf: 'MECANICA.pdf',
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
  { re: /maestro mayor|construcci|\bmmo\b/i, titulo: 'Maestro Mayor de Obras', pdf: 'MMO.pdf',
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
    capacidades: [
      'Aplicar lógica, algoritmos y estructuras de datos en la resolución de problemas.',
      'Programar en distintos lenguajes y paradigmas, y trabajar con bases de datos.',
      'Utilizar herramientas de control de versiones, prueba y documentación.',
      'Trabajar en equipo con metodologías de desarrollo de software.'
    ] },
  { re: /inform[aá]tic/i, titulo: 'Técnico en Informática Profesional y Personal', pdf: 'INFORMATICA.pdf',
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
  { re: /madera|mueble|carpinter/i, titulo: 'Técnico en Industrialización de la Madera y el Mueble', pdf: 'CARPINTERIA.pdf',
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
  { re: /agropecuari/i, titulo: 'Técnico en Producción Agropecuaria', pdf: 'AGRO.pdf',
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

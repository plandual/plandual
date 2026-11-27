/* Punto 3.1 del perfil profesional de cada especialidad (diseños curriculares, Res. Ministerial N.° 565/11).
   Texto provisto por la DGETyFP. Cada ítem puede ser texto o { t: título, d: descripción }. */
(function () {
  var INTRO = function (sujeto) {
    return sujeto + ' está capacitado para manifestar conocimientos, habilidades, destrezas, valores y actitudes en situaciones reales de trabajo, conforme a criterios de profesionalidad propios de su área y de responsabilidad social al:';
  };
  var CIERRE_STD = [
    'Cada uno de estos puntos aplicados a los ámbitos de producción, laboratorios, mantenimiento, desarrollo, gestión y comercialización, actuando en relación de dependencia o en forma independiente.',
    'Será capaz de interpretar las definiciones estratégicas surgidas de los estamentos técnicos y jerárquicos pertinentes, gestionar sus actividades específicas, realizar y controlar la totalidad de las actividades requeridas hasta su efectiva concreción, teniendo en cuenta los criterios de seguridad, impacto ambiental, relaciones humanas, calidad y productividad.'
  ];

  window.PD_ALCANCES = [
    { re: /electromec/i, titulo: 'Técnico en Equipos e Instalaciones Electromecánicas', seccion: '3.1. Proyectar equipos e instalaciones industriales',
      intro: 'El técnico proyecta y diseña sistemas mecánicos, eléctricos, electromecánicos, neumáticos, oleohidráulicos, de accionamiento y control, herramientas y dispositivos en proyectos de plantas, y en adaptaciones, ampliaciones, optimizaciones y mejoras, de acuerdo a la normativa vigente. Es capaz de identificar el alcance y los límites de su participación en el diseño y verificar la lógica recíproca entre el diseño y el proceso.',
      items: [
        { t: 'Interpretar las características técnicas y funcionales de los equipos e instalaciones a diseñar.', d: 'En las actividades profesionales de esta subfunción se decodifica la demanda del requirente interpretando los objetivos y funciones de los equipos, instalaciones y circuitos; identificando los componentes, los diagramas de conexión a partir de las condiciones normales de funcionamiento y de las especificaciones técnicas.' },
        { t: 'Desarrollar proyectos de equipos e instalaciones y sus componentes.', d: 'En las actividades profesionales de esta subfunción se estiman los recursos necesarios, evaluando la disponibilidad y verificando el cumplimiento de las actividades, se analizan los costos y se opta por la mejor alternativa técnico-económica. Se aplican normas de diseño y definen las especificaciones para que reúna condiciones de interpretación, calidad y funcionalidad confiables y económicamente convenientes. Se verifican los parámetros dimensionales y se comprueba las condiciones óptimas de funcionamiento del proyecto.' },
        { t: 'Desarrollar proyectos eléctricos de circuitos, componentes y de control de automatismos.', d: 'Las actividades profesionales de esta subfunción se realizan utilizando tecnología de electrotecnia definiendo las especificaciones técnicas, estableciendo los procedimientos y normas de la instalación y verificando el diseño.' },
        { t: 'Diseñar herramientas y dispositivos.', d: 'En las actividades profesionales de esta subfunción se aplican las normas de dibujo técnico y la simbología para realizar el croquis verificando los parámetros dimensionales.' },
        { t: 'Administrar documentación técnica.', d: 'En las actividades profesionales de esta subfunción se realiza el archivo de los legajos técnicos del sistema, se proporciona esta información en tiempo y forma aplicando los procedimientos.' }
      ], cierre: [] },

    { re: /avi[oó]nic/i, titulo: 'Técnico Aviónico', seccion: '13.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico Aviónico'),
      items: [
        'Proyectar, diseñar y calcular sistemas, dispositivos y componentes de aviónica, de electrónica convencional y comunicaciones.',
        'Instalar sistemas, dispositivos y componentes de aviónica, de electrónica convencional y comunicaciones.',
        'Mantener y operar sistemas, dispositivos y componentes de aviónica, de electrónica convencional y comunicaciones.',
        'Ensayar y evaluar sistemas, dispositivos y componentes de aviónica, de electrónica convencional y comunicaciones.',
        'Asesorar, seleccionar, y comercializar sistemas, dispositivos, componentes de aviónica y de electrónica analógica y digital, telecomunicaciones, instrumental, equipo y/o parte aeronáutica referida a su especialidad.',
        'Generar y/o participar de emprendimientos.'
      ],
      cierre: ['Cada uno de estos puntos en los ámbitos de producción, laboratorios, mantenimiento, desarrollo, gestión y comercialización, actuando en relación de dependencia o en forma independiente. Será capaz de interpretar las definiciones estratégicas surgidas de los estamentos técnicos y jerárquicos pertinentes, gestionar sus actividades específicas, realizar y controlar la totalidad de las actividades requeridas hasta su efectiva concreción, teniendo en cuenta los criterios de seguridad, impacto ambiental, relaciones humanas, calidad y productividad.'],
      nota: 'Para ejercer su profesión, en el sector aeronáutico, debe estar matriculado en el Consejo Profesional de Ingeniería Aeronáutica y Espacial y además tener el registro de la Dirección Nacional de Aeronavegabilidad y para ejecutar tareas debe poseer licencia otorgada por la autoridad aeronáutica. Además debe advertirse que se le requerirá un certificado de aptitud psicofisiológica.' },

    { re: /electr[oó]nic/i, titulo: 'Técnico en Electrónica', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico en Electrónica'), pendiente: true, items: [], cierre: [] },

    { re: /electricidad|electricista/i, titulo: 'Técnico Electricista', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico Electricista'),
      items: [
        'Proyectar instalaciones eléctricas de corrientes débiles, muy baja, baja y media tensión.',
        'Operar máquinas e instalaciones eléctricas.',
        'Montar e instalar componentes, máquinas, equipos e instalaciones eléctricas.',
        'Mantener máquinas e instalaciones eléctricas.',
        'Gestionar procesos constructivos de instalaciones eléctricas.',
        'Comercializar, seleccionar y asesorar en componentes, máquinas, equipos e instalaciones eléctricas.',
        'Generar y/o participar de emprendimientos.'
      ], cierre: CIERRE_STD },

    { re: /automotor/i, titulo: 'Técnico en Automotores', seccion: '3.1. Proyectar componentes, sistemas e instalaciones del automotor',
      intro: 'El técnico obtiene las características técnicas y funciones de componentes y sistemas, gestiona la actividad específica en el Proyecto / Diseño, obtiene los recursos para producir la documentación técnica, selecciona accesorios, dispositivos y equipos, produce el diseño, documenta las características técnicas, los cálculos, los procedimientos y las normas y verifica el diseño del sistema.',
      items: [
        { t: 'Interpretar las características técnicas y funcionales de los componentes, sistemas e instalaciones del automotor.', d: 'En las actividades profesionales de esta subfunción se decodifica la demanda del requirente interpretando los objetivos y funciones de los componentes y/o sistemas a diseñar y se utilizan los manuales, catálogos y especificaciones técnicas para obtener los datos para la producción del diseño identificando las características de los componentes y sistemas a partir de las condiciones normales de funcionamiento.' },
        { t: 'Desarrollar proyectos de componentes y sistemas mecánicos, eléctricos, electromecánicos, electrónicos, neumáticos, oleohidráulicos del automotor.', d: 'En las actividades profesionales de esta subfunción se estiman los recursos necesarios, evaluando la disponibilidad y verificando el cumplimiento de las actividades, se analizan los costos y se opta por la mejor alternativa técnico-económica. Se aplican normas de diseño y definen las especificaciones para que reúna condiciones de interpretación, calidad y funcionalidad confiables y económicamente convenientes. Se realizan los ajustes y simulaciones para lograr y comprobar las condiciones óptimas de funcionamiento de los componentes.' },
        { t: 'Diseñar instalaciones de componentes eléctricos, electrónicos y de control de automotores.', d: 'Las actividades profesionales de esta subfunción se realizan utilizando tecnología de electricidad y electrónica definiendo las especificaciones técnicas, estableciendo los procedimientos y normas de la instalación y verificando el diseño.' },
        { t: 'Calcular y desarrollar las fases de proyecto de instalaciones de combustible, refrigeración y sistemas auxiliares.', d: 'En las actividades profesionales de esta subfunción se gestiona la actividad específica en el proyecto/diseño y los recursos para producir la documentación técnica, seleccionando dispositivos y equipos para producir el diseño y especificaciones técnicas, aplicando cálculos, procedimientos y normas. Se verifican los parámetros dimensionales de los componentes relacionados en el sistema y se realizan los ajustes y simulaciones para verificar las condiciones funcionales de la instalación.' },
        { t: 'Determinar las pruebas, ajustes y ensayos de calidad y fiabilidad y producir la documentación.', d: 'En las actividades profesionales de esta subfunción se determina el número tipo y métodos de ensayos para lograr que la relación calidad-fiabilidad-costo sea la adecuada, se realizan las pruebas y ensayos de fiabilidad, indicando las mediciones, comprobaciones y parámetros que se han de medir, se seleccionan los instrumentos de mediciones y equipos de prueba, explicitando el proceso de mediciones con la suficiente precisión y se elabora la documentación técnica necesaria y archiva la documentación técnica.' },
        { t: 'Administrar la documentación técnica.', d: 'En las actividades profesionales de esta subfunción se elabora la documentación técnica necesaria de todas las etapas del proyecto y diseño, proporciona información técnica, archiva la documentación técnica, establece recomendaciones y protege la documentación técnica de carácter reservado y confidencial.' }
      ], cierre: [] },

    { re: /mec[aá]nic/i, titulo: 'Técnico Mecánico', seccion: '3.1. Alcance del Perfil Profesional',
      intro: 'El técnico en mecánica estará capacitado para manifestar conocimientos, habilidades, destrezas, valores y actitudes en situaciones reales de trabajo, conforme a criterios de profesionalidad propias de su área ocupacional y de responsabilidad social al:',
      items: [
        'Diseñar, proyectar y construir elementos, dispositivos, equipos e instalaciones mecánicas de baja y mediana complejidad.',
        'Efectuar el proyecto y montaje de las instalaciones de servicios para cumplir en tiempo y forma con los requerimientos del proceso productivo.',
        'Montar e instalar elementos, dispositivos, equipamiento, artefactos e instalaciones mecánicas de baja y mediana complejidad.',
        'Operar equipos e instalaciones industriales en general.',
        'Operar máquinas-herramientas convencionales y CNC, además de programar la fabricación de piezas en máquinas CNC.',
        'Programar y realizar el mantenimiento de sistemas de equipamiento mecánico.',
        'Efectuar ensayos de materiales y de comprobación de propiedades físicas y mecánicas en elementos, dispositivos y equipamiento mecánico.',
        'Prestar servicio de consultoría y de asesoramiento técnico, en la selección, adquisición y montaje de elementos y dispositivos mecánicos.',
        'Gestionar y supervisar las existencias de stocks de materia prima, insumos y servicios.',
        'Realizar prestación de servicio de logística para la comercialización.',
        'Asesorar, gestionar y/o generar nuevos emprendimientos vinculados con el área de desempeño correspondiente a su profesionalidad.'
      ],
      cierre: ['Cada una de estas capacidades desarrolladas en los ámbitos de diseño industrial; mantenimiento industrial y de infraestructura edilicia; gestión de stocks y de comercialización; laboratorios de ensayos; operación de componentes, equipamiento, instalaciones y/o sistemas auxiliares industriales destinados a iluminación, señalización, comunicaciones, fuerza motriz, generación y transformación de energía, saneamiento, prevención y control de incendio, transporte de productos y/o personas, conducción de fluidos y producción de bienes y servicios, teniendo en cuenta criterios de seguridad, cuidado del medio ambiente, ergonomía, calidad, productividad y costos según las definiciones técnicas surgidas de los estamentos técnicos y jerárquicos correspondientes con autonomía y responsabilidad sobre su propio trabajo y sobre el trabajo de otros a su cargo.'] },

    { re: /maestro mayor|construcci|\bmmo\b/i, titulo: 'Maestro Mayor de Obras', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Maestro Mayor de Obras'),
      items: [
        'Analizar las necesidades de un cliente y elaborar el programa de necesidades.',
        'Elaborar anteproyectos de soluciones espaciales edilicias constructivas y técnicas para un programa de necesidades determinado.',
        'Proyectar soluciones espaciales edilicias, constructivas y técnicas para un anteproyecto determinado.',
        'Dirigir la ejecución de procesos constructivos en general.',
        'Gestionar y administrar la ejecución del proceso constructivo en general.',
        'Prestar servicios de evaluación técnica a terceros.',
        'Asesorar técnicamente a terceros.'
      ], cierre: [] },

    { re: /programaci/i, titulo: 'Técnico en Programación', seccion: '3.1. Alcance del Perfil Profesional',
      marco: 'Marco de referencia: Resolución C.F.E. N.° 148/11, Anexo I',
      intro: INTRO('El Técnico en Programación'),
      items: [
        { t: 'Interpretar especificaciones de diseño o requisitos de las asignaciones a programar, en el contexto del proyecto.', d: 'Convalida su propia interpretación con quienes la hayan realizado o provisto.' },
        { t: 'Planificar su trabajo en el contexto del equipo de desarrollo del proyecto y de la tecnología a utilizar.', d: 'Identifica aspectos de posible dificultad o riesgo, evalúa las características del entorno, tiempos y esfuerzos para lograr la solución del problema, considera la posibilidad de subdividir la asignación en pasos o componentes menores y establece un orden o secuencia de trabajo. Analiza estrategias para desarrollar la asignación recibida e investiga para refinar aspectos de diseño, algoritmos o estructuras de datos, busca componentes disponibles y adecuados y plantea soluciones alternativas y las evalúa para seleccionar la más apropiada.' },
        { t: 'Producir programas, módulos o componentes de sistemas de computación respondiendo a necesidades específicas de usuarios en el contexto de la tecnología a utilizar.', d: 'Incluye escritura de algoritmos, estructuración de datos, incorporación o adaptación de componentes obtenidos de bibliotecas o de otros programas. Modifica códigos ya escritos para corregir errores o para cambiar funcionalidades o comportamientos de productos existentes. Integra los componentes programados en aplicaciones que interactúan con otras ya existentes desarrollados con las mismas o diferentes tecnologías.' },
        { t: 'Verificar el producto desarrollado para asegurarse que cumple con las especificaciones recibidas.', d: 'Implica activarlos y analizar causas y comportamientos o resultados no previstos para corregirlos o mejorar la eficiencia de la solución.' },
        { t: 'Depurar estructuras lógicas o códigos de programas.', d: 'Comprende revisar especificaciones y códigos para encontrar las partes o instrucciones que provocan malfuncionamiento, para analizar las causas y definir acciones correctivas.' },
        { t: 'Realizar revisiones cruzadas de código o de interfaces con otros programadores o con especialistas', d: 'para evaluar el uso eficiente de recursos y del ambiente de desarrollo, y aporten observaciones con propuestas de cambio con el objeto de mejorar la calidad, mantenibilidad y eficiencia del producto.' },
        { t: 'Realizar la documentación técnica y de usuarios de acuerdo con los requerimientos funcionales y técnicos de las aplicaciones y sistemas.', d: 'Documenta su trabajo para que resulte interpretable y utilizable por otros. Comentar en línea el código y las clases, complementar los documentos de diseño, confeccionar o completar los reportes de incidentes, adjuntar resultados de pruebas o advertencias sobre posibles limitaciones de la solución.' },
        { t: 'Explotar las funcionalidades de los sistemas de información, hardware, software y redes para la realización de las actividades.', d: 'Implica conocer y saber utilizar eficientemente recursos de hardware, software y redes para utilizar los ambientes que necesite para el desarrollo su trabajo.' }
      ],
      cierre: ['Este Técnico en Programación participa en proyectos de desarrollo de software desempeñando diferentes roles.', 'El proceso de desarrollo de software es una tarea grupal que adopta la forma de proyecto. Los desarrolladores o programadores reciben las especificaciones de diseño o requisito de modificación del líder del proyecto o grupo y después de haber construido o modificado y verificado el módulo asignado, lo entrega al grupo de testing, que lo aprueba o devuelve con observaciones para, finalmente liberarlo para su instalación y uso.'] },

    { re: /inform[aá]tic/i, titulo: 'Técnico en Informática Profesional y Personal', seccion: '3.1. Alcance del Perfil',
      intro: INTRO('El Técnico en Informática Profesional y Personal'),
      items: [
        { t: 'Facilitar la operatoria del usuario', d: 'Ayudando a organizar sus archivos y dando apoyo para resolver problemas que habitualmente se le presentan y que, por falta de tiempo o conocimientos, están fuera de su alcance. Capacitar y asesorar al usuario en la operación y aprovechamiento de la funcionalidad de los equipos y programas y formas de eliminar problemas operativos.' },
        { t: 'Mantener la integridad de los datos locales del usuario', d: 'Protegiéndolos mediante el resguardo preventivo de los mismos, ejecutar acciones anti-virus, incluyendo reparaciones de archivos afectados. Asegurar la eficiencia de su acceso a través de su reorganización física y lógica.' },
        { t: 'Instalar y poner en marcha componentes o sistemas, equipos y redes', d: 'Por entrega de nuevas versiones o ampliación de capacidades, revisando configuraciones y resolviendo problemas emergentes de la integración de los nuevos componentes con los ya existentes.' },
        { t: 'Mantener equipos y sistemas de baja complejidad o componentes de los mismos', d: 'Abarca, entre otros, el diagnóstico de fallos y el mantenimiento preventivo o primario de componentes físicos y lógicos de computación y comunicación.' },
        { t: 'Optimizar el ambiente informático de trabajo del usuario', d: 'Desarrollar programas, o adaptar y complementar sus funcionalidades, utilizando las herramientas puestas a disposición de los usuarios por los realizadores de los sistemas.' },
        { t: 'Asesorar y apoyar en la compra y en la venta de productos o servicios informáticos', d: 'Armado de equipos. Para ello efectúa el relevamiento de requerimientos, identificación de productos, ubicación de fuentes de aprovisionamiento, comparación de precios, presupuestos y especificaciones técnicas.' },
        { t: 'Autogestionar sus actividades', d: 'Las de su sector dentro de la organización, o emprendimiento propio, para lo cual planifica el empleo de tiempo, administra actividades, cumple acciones de capacitación y entrenamiento para mantenerse actualizado respecto del estado del arte en su profesión y mantiene registros de lo actuado acordes a su ámbito de desempeño.' }
      ],
      cierre: [
        'El Técnico en Informática Profesional y Personal está capacitado para asistir al usuario de productos y servicios informáticos brindándole servicios de instalación, capacitación, sistematización, mantenimiento primario, resolución de problemas derivados de la operatoria, y apoyo a la contratación de productos o servicios informáticos, desarrollando las actividades descriptas en su perfil profesional y pudiendo actuar de nexo entre el especialista o experto en el tema, producto o servicio y el usuario final.',
        'Este técnico se desempeña en estrecha relación con el usuario, por lo general trabajando en forma individual, sin supervisión directa y sus desempeños están dedicados no sólo a instalar equipos, software y componentes de sistemas de computación y redes, sino también a solucionar problemas operativos relativamente puntuales, tanto de hardware y conectividad como de software, que se le suelen presentar al usuario en el ámbito de la informática profesional y personal.',
        'Con referencia a esto último, resulta de capital importancia que el técnico sea capaz de realizar un diagnóstico de posibles fallas que afecten a la operatoria del usuario o al funcionamiento del hardware o software que esté instalando, las que en muchos casos pueden deberse a limitaciones, incompatibilidades o a problemas de configuración del sistema, en un lapso que resulte aceptable para el usuario y sin afectar sus datos, programas u operatoria.'
      ] },

    { re: /madera|mueble|carpinter/i, titulo: 'Técnico en Industrialización de la Madera y el Mueble', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico en Industrialización de la Madera y el Mueble'),
      items: [
        'Transformar la materia para la obtención de productos semielaborados y elaborados.',
        'Diseñar y desarrollar planos de muebles y proyectar su fabricación.',
        'Organizar, gestionar y controlar la producción.',
        'Construir a medida elementos de carpintería y mueble.',
        'Realizar instalación «en obra».',
        'Operar máquinas en las fases de mecanizado.',
        'Generar y/o participar de emprendimientos.'
      ],
      cierre: ['Cada uno de estos puntos en los ámbitos de producción, laboratorios, mantenimiento, desarrollo, gestión y comercialización, actuando en relación de dependencia o en forma independiente.', CIERRE_STD[1]] },

    { re: /agropecuari/i, titulo: 'Técnico en Producción Agropecuaria', seccion: '3.1. Alcance del Perfil Profesional',
      marco: 'Marco de referencia: Resolución C.F.E. N.° 15/07, Anexo I',
      intro: INTRO('El Técnico en Producción Agropecuaria'),
      items: [
        'Organizar y gestionar una explotación familiar o empresarial pequeña o mediana en función de sus objetivos y recursos disponibles.',
        'Realizar las operaciones o labores de las distintas fases de los procesos de producción vegetal y de producción animal con criterios de rentabilidad y sostenibilidad.',
        'Efectuar las operaciones de industrialización en pequeña escala de productos alimenticios de origen animal o vegetal.',
        'Realizar el mantenimiento primario, la preparación y la operación de las instalaciones, máquinas, equipos y herramientas de la explotación agropecuaria.'
      ],
      cierre: CIERRE_STD.concat([
        'Los requerimientos de profesionales de nivel técnico en el sector agropecuario tienen, dada la gran diversidad de situaciones agroproductivas que se dan en nuestro país, múltiples variaciones y diferentes formas de concretarse en cada contexto regional. Es por ello que el perfil profesional del Técnico en Producción Agropecuaria no puede ser totalmente unívoco ni homogéneo y debe, necesariamente, tener un sello regional, es decir, reflejarse en él las características propias del contexto en que se desempeñará. Así, el modo de concretarse del perfil profesional estará asociado a las producciones viables en cada región.',
        'Sin perjuicio de lo anterior, y a fin de asegurar que el técnico está capacitado para desempeñar su profesionalidad en distintas situaciones y contextos agro-productivos, el perfil debe establecer las funciones que son el núcleo común a todo Técnico en Producción Agropecuaria.'
      ]) },

    { re: /aliment/i, titulo: 'Técnico en Industrias de los Alimentos', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico en Industrias de los Alimentos'),
      items: [
        'Evaluar las demandas de los análisis planteados, interpretar adecuadamente el tipo de requerimiento y planificar las acciones correspondientes que permitan su resolución.',
        'Elaborar los cursos de acción adecuados para encarar la ejecución de las tareas planificadas.',
        'Gestionar y administrar el funcionamiento del ámbito de trabajo, las relaciones interpersonales y la provisión de los recursos.',
        'Realizar análisis de ensayos e interpretar sus resultados.',
        'Supervisar la ejecución de ensayos y análisis; la adecuación de los procedimientos a normas de calidad, seguridad y manejo adecuado de residuos.',
        'Generar y/o participar de emprendimientos vinculados con áreas de su profesionalidad.',
        'Operar y plantear mejoras en procesos químicos, físicos, fisicoquímicos y microbiológicos.'
      ], cierre: CIERRE_STD },

    { re: /proceso/i, titulo: 'Técnico en Industrias de Procesos', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico en Industrias de Procesos'),
      items: [
        'Diseñar modificaciones de procesos, productos y métodos de análisis.',
        'Operar, controlar y optimizar plantas de operaciones y procesos fisicoquímicos y biológicos.',
        'Realizar e interpretar análisis y ensayos físicos, químicos, fisicoquímicos y microbiológicos de materias primas, insumos, materiales en proceso, productos, emisiones y medio ambiente.',
        'Comercializar, seleccionar y abastecer insumos, productos e instrumental específicos.',
        'Generar y/o participar en emprendimientos vinculados con áreas de su profesionalidad.'
      ],
      cierre: ['Cada uno de estos puntos en los ámbitos de producción: plantas, laboratorios, fraccionamiento y expedición, control y tratamiento de emisiones, investigación y desarrollo, gestión y comercialización en sectores como la industria petroquímica, alimenticia, industrias de base química y microbiológica, química fina, química pesada y textil; actuando en relación de dependencia o en forma independiente, interdisciplinariamente con expertos en otras áreas, eventualmente involucrados en su actividad (equipamiento e instalaciones electromecánicas, construcciones civiles, mecánica, electricidad, electrónica, producción agropecuaria, informática, etc.).', CIERRE_STD[1]] },

    { re: /qu[ií]mic/i, titulo: 'Técnico Químico', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico Químico'),
      items: [
        'Evaluar las demandas de los análisis planteados, interpretar adecuadamente el tipo de requerimiento y planificar las acciones correspondientes que permitan su resolución.',
        'Elaborar los cursos de acción adecuados para encarar la ejecución de las tareas planificadas.',
        'Gestionar y administrar el funcionamiento del ámbito de trabajo, las relaciones interpersonales y la provisión de los recursos.',
        'Realizar análisis de ensayos e interpretar sus resultados.',
        'Supervisar la ejecución de ensayos y análisis; la adecuación de los procedimientos a normas de calidad, seguridad y manejo adecuado de residuos.',
        'Generar y/o participar de emprendimientos vinculados con áreas de su profesionalidad.',
        'Operar y plantear mejoras en procesos químicos, físicos, fisicoquímicos y microbiológicos.'
      ], cierre: CIERRE_STD },

    { re: /miner/i, titulo: 'Técnico en Minería', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico en Minería'),
      items: [
        { t: 'Analizar:', d: 'información geológica base y estudios de prospección y exploración; análisis químicos y petrográficos; tareas de carga y voladura; estabilidad en zona de trabajo (taludes y macizos rocosos); procesos productivos mineros; maniobras de preservación ambiental, seguridad e higiene; logística de producción; provisión de recursos humanos.' },
        { t: 'Elaborar:', d: 'los cursos de acción adecuados para encarar la ejecución de las tareas planificadas.' },
        { t: 'Proyectar:', d: 'emprendimientos mineros en general y/o eficientizar procesos productivos.' },
        { t: 'Dirigir:', d: 'proyectos y/o emprendimientos mineros.' },
        { t: 'Gestionar:', d: 'y administrar recursos naturales e industriales.' },
        { t: 'Prestar:', d: 'servicios de evaluación técnica a terceros.' },
        { t: 'Asesorar:', d: 'técnicamente a terceros.' }
      ], cierre: [] },

    { re: /[oó]ptic/i, titulo: 'Técnico en Óptica Oftálmica e Instrumental', seccion: '3.1. Alcance del Perfil Profesional',
      intro: INTRO('El Técnico en Óptica Oftálmica e Instrumental'),
      items: [
        'Actuar como nexo entre el usuario y el profesional médico, construyendo entre ambos la solución a los problemas de visión en la sociedad.',
        'Desempeñarse como una persona técnico profesional comprometida a trabajar contemplando al hombre como unidad bio-psico-social, con dimensión cultural y social.',
        'Fabricar elementos que antepuestos al ojo, proporcionan la agudeza visual necesaria para que las personas puedan desempeñarse con normalidad dentro de la sociedad.',
        'Operar, mantener y asesorar sobre máquinas, herramientas e instrumentos de uso del profesional técnico.',
        'Elaborar los cursos de acción adecuados para encarar la ejecución de las tareas planificadas.',
        'Gestionar, dirigir y administrar el funcionamiento del ámbito de trabajo (casas de ópticas, talleres, y laboratorios dedicados a la óptica aplicada), las relaciones interpersonales y la provisión de los recursos e insumos necesarios para tales fines.',
        'Realizar análisis de ensayos e interpretar sus resultados.',
        'Evaluar las demandas de los análisis planteados, interpretar adecuadamente el tipo de requerimiento y planificar las acciones correspondientes que permitan su resolución.',
        'Supervisar la elaboración de productos ópticos verificando la adecuación de los procedimientos a normas de calidad, seguridad, higiene y manejo adecuado de residuos y elementos contaminantes.',
        'Generar y/o participar de emprendimientos vinculados con áreas de su profesionalidad.'
      ],
      cierre: ['Cada uno de estos alcances particulares sobre la producción de bienes y servicios en el campo de la Óptica en los ámbitos de producción, ópticas, talleres, laboratorios y comercios; relacionados directamente a la óptica aplicada; tendrán en cuenta criterios de seguridad, cuidado del ambiente, ergonomía, calidad, relaciones humanas, productividad, y costos; según las definiciones estratégicas surgidas de los estamentos técnicos y jerárquicos correspondientes con autonomía y responsabilidad sobre su propio trabajo y sobre el trabajo de otros a su cargo aplicando la legislación regulatoria vigente.'] }
  ];

  window.PD_ALCANCE = function (especialidad) {
    var e = String(especialidad || '');
    for (var i = 0; i < PD_ALCANCES.length; i++) if (PD_ALCANCES[i].re.test(e)) return PD_ALCANCES[i];
    return null;
  };
})();

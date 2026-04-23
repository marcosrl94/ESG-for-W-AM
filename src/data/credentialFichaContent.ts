/** Auto-generado por scripts/build_credential_fichas.py desde .credentials-extract.txt */

export type CredentialFichaBody = {
  challenge: string;
  approach: string[];
  deliverables: string[];
};

export const CREDENTIAL_FICHA_BY_SLUG: Record<string, CredentialFichaBody> = (
{
  "marcaje-salesforce-esg-kpi": {
    "challenge": "Desarrollar un sistema (repositorio) con el detalle de todas estas operaciones ESG/KPI-Linked que existen en CIB. Diferentes áreas de negocio están gestionando financiaciones ESG/KPI Linked con sus clientes, implementando diferentes soluciones. Es por ello que se busca una gestión de la actividad ESG/KPI Linked que dé cobertura a todas estas áreas, unificando el proceso de registro de estas operaciones para la gestión de la actividad ESG/KPI Linked.",
    "approach": [
      "Registro del detalle de las operaciones KPIs que actualmente se registran en ficheros excel manuales.",
      "Permitir a los usuarios consultar todas las operaciones KPI Linked por geografía, área de negocio, tipo de KPI, sector , etc.",
      "Comparar los KPIs con el objetivo de analizar la evolución, obtener benchmarks, etc.",
      "Generación de alertas para saber cuándo hay que revisar el KPI.",
      "Monitorización de las operaciones sostenibles: eventos asociados al seguimiento de compromisos fijados por el cliente."
    ],
    "deliverables": [
      "Sistema que ofrezca información relevante sobre sostenibilidad",
      "Base de datos común donde compartir la información generada en las operaciones",
      "Dashboard para el seguimiento económico de los clientes sobre los compromisos sostenibles"
    ]
  },
  "marcaje-sistema-de-marcaje-esg": {
    "challenge": "A través de una solución in-house de una entidad financiera para el booking de operaciones, se quiere integrar una marca de sostenibilidad en cada operación financiada dentro de la herramienta. Identificación a nivel operación la financiación sostenible que tiene la entidad a nivel Global y su uso como colateral sostenible para Global Markets en el aplicativo de la herramienta.",
    "approach": [
      "Identificar el carácter sostenible de los depósitos de la entidad: en divisa, roll over , financiación y europeos; distinguiendo",
      "Ampliación de la marca de sostenibilidad a otro tipo de productos diferentes de los depósitos, requiriendo la inclusión de",
      "Plan de subida y carga de datos de los depósitos en la herramienta incluyendo la nueva marca de sostenibilidad, y"
    ],
    "deliverables": [
      "Marca de sostenibilidad en la herramienta interna",
      "Carga de valores en operativa de depósitos viva de la herramienta",
      "Exportación de la marca sostenible a terceros sistemas"
    ]
  },
  "frameworks-estandar-de-financiacion-sostenible": {
    "challenge": "Actualización del Estándar de Financiación de Actividades Sostenibles, integrando los nuevos Actos Delegados de la Taxonomía UE, las actividades estratégicas identificadas en las Taxonomías no-UE y las mejores prácticas sectoriales; análisis y revisión de los criterios técnicos de contribución sustancial e incorporación de los criterios DNSH y MSS en la guía; apoyo en la homogeneización de los sistemas de validación y marcaje a nivel geográfico y de unidad de negocio.",
    "approach": [],
    "deliverables": [
      "Manual de Incorporación de actividades en el Estándar",
      "Estándar de Financiación de Actividades Sostenibles actualizado",
      "Diseño de criterios para actualizar y homogeneizar el sistema de marcaje",
      "Generación de un Green Book que integre los principios generales, directrices y procedimientos de la estrategia global de financiación sostenible de BBVA.",
      "Actualización del Estándar , implementando las novedades de la Taxonomía UE, aterrizando los criterios DNSH y MSS, y planteando best practice y nuevas actividades identificadas en peers y nuevas Taxonomías. En paralelo, desarrollar el modelo global-local, con las especificaciones de las geografías, y elaborar un Manual de Incorporación de actividades en el Estándar , incluyendo controles de proceso, y la revisión del árbol de decisión para la validación de proyectos de financiación elegibles, de cara a optimizar el sistema de marcaje mediante chatbox.",
      "Revisión de los CCS de las actividades sensibles para el cálculo del GAR, comprensión de la situación de cada unidad de negocio con respecto a la petición documental para el marcaje e integración de las conclusiones en el sistema, incluyendo los criterios DNSH y MSS.",
      "Identificación de la heterogeneidad de procesos de validación de proyectos sostenibles en las unidades de negocio/país, y establecimiento de criterios homogéneos de petición de evidencias."
    ]
  },
  "frameworks-bolsa-de-horas-fei-y-marco-interno-de-fin-sost": {
    "challenge": "El objetivo es ofrecer al cliente un apoyo continuo y ágil tanto en la comprensión y aplicación de los criterios de elegibilidad, exclusiones y validación definidos por el Fondo Europeo de Inversiones aplicables a la entidad y a los proyectos y clientes, como en la correcta aplicación y evolución del marco interno de finanzas sostenibles del cliente, resolviendo dudas, analizando casos completos, y garantizando un alineamiento con la Taxonomía Europea.",
    "approach": [
      "Acompañamiento en la interpretación de criterios sostenibles.",
      "Apoyo técnico especializado en la evaluación y validación de operaciones con potencial de marcaje sostenible.",
      "Actualización y alineamiento del Marco Interno de Financiación Sostenible con las mejores prácticas de la industria.",
      "Acompañamiento en la integración práctica de los principales marcos europeos (Pacto Verde, Taxonomía, SFDR) dentro",
      "Apoyo en reunir y presentar la evidencia necesaria para cumplir con los criterios del FEI como intermediario financiero.",
      "Apoyo en el diseño y puesta en marcha de un sistema de reporting alineado con los formatos y exigencias del FEI,"
    ],
    "deliverables": [
      "Cumplimiento con criterios de elegibilidad del FEI",
      "Cumplimiento con los criterios de FEI como intermediario financiero",
      "Actualización y alineamiento de Marco Interno de Finanzas Sostenibles",
      "Generación de repositorios documentales y plantillas de reporting"
    ]
  },
  "marcaje-marcaje-de-operaciones-cib": {
    "challenge": "Acompañamiento experto en el marcaje y etiquetado de la operativa financiera sostenible, garantizando que cada producto e inversión se alinee con criterios ESG y estándares regulatorios. Asimismo, se asegura la transparencia y coherencia en el uso de fondos verdes, sociales y vinculados a la sostenibilidad para reforzar la confianza de clientes e inversores.\n\nalineamiento ESG, asignando distintivos que faciliten su identificación por clientes e inversores. instrumentos vinculados a sostenibilidad (SLLP), verdes (GLP) y sociales (SLP) conforme a las guías de LMA e ICMA. oportunidades y buenas prácticas en sostenibilidad y finanzas verdes. la taxonomía interna con el fin de comprobar que los fondos captados en emisiones verdes o sociales se destinan conforme a la clasificación y estándares internos de la entidad. regulatorios y estándares de reporte.",
    "approach": [
      "Marcaje de producto sostenible mediante la clasificación y etiquetado de los productos financieros según su grado de",
      "Revisión de KPIs bajo principios LMA/ICMA, evaluando y validando los indicadores clave de rendimiento de",
      "Evaluación y validación del end-to-end de la estructuración de financiaciones sostenibles.",
      "Desarrollo de planes enfocados al engagement sectorial el cual recoge actores clave del sector para identificar riesgos,",
      "Análisis del alineamiento del CAPEX con la Taxonomía Europea y verificación del alineamiento del Use of Proceeds con",
      "Verificación de las operaciones procedentes de Global Transaction Banking cumplen con las políticas internas, requisitos",
      "Seguimiento y ejecución de planes de alineamiento con clientes corporativos."
    ],
    "deliverables": [
      "Pitch coordinación de estructuración sostenible",
      "Lenders Presentations",
      "Engagement Plans",
      "Análisis perfil cliente",
      "Revisión de KPIs bajo los estándares de LMA/ICMA",
      "Alineamiento con la Taxonomía Europea y estándares internos"
    ]
  },
  "dnsh-crr3-cib": {
    "challenge": "Colaboración en el despliegue del proyecto CRR3-DNSH enfocado en la evaluación de operaciones susceptibles a la aplicación de Infrastructure Supporting Factor (ISF) conforme a los criterios Do Not Significant Harm (DNSH), establecidos por la Taxonomía de la UE, en el marco de CRR3.\n\nUE, aplicables a operaciones financiadas por entidades de crédito. los objetivos medioambientales de la normativa europea. y externas de información. internos de la entidad.",
    "approach": [
      "Análisis del marco regulatorio CRR3 y de los criterios Do Not Significant Harm (DNSH) definidos por la Taxonomía de la",
      "Identificación y clasificación de operaciones y actividades económicas susceptibles de evaluación DNSH, alineadas con",
      "Aplicación de la metodología de evaluación DNSH, garantizando coherencia regulatoria y trazabilidad.",
      "Definición de criterios técnicos y evidencias documentales requeridas para el análisis DNSH, integrando fuentes internas",
      "Apoyo técnico en la interpretación normativa y en la implementación operativa del marcos DNSH dentro de los procesos"
    ],
    "deliverables": [
      "Evaluación del cumplimiento DNSH de operaciones conforme a CRR3, basada en los criterios de la Taxonomía de la UE",
      "Marco de criterios técnicos y evidencias alineado con la Taxonomía de la UE",
      "Documentación de soporte regulatorio para auditorías internas y supervisores"
    ]
  },
  "frameworks-transition-finance-frameworks": {
    "challenge": "Desarrollo de un Marco de Financiación de T ransición con el objetivo de canalizar financiación hacia actividades y clientes en proceso de descarbonización alineándose a los objetivos Net Zero establecidos en el Acuerdo de París, especialmente en sectores intensivos en emisiones, mediante el establecimiento y divulgación de criterios técnicos, tecnologías, actividades y elegibles. divulgado sus marcos y la comprensión de las cadenas de valor . apoyando a los sectores hard to abate mediante la identificación de puntos críticos en sus cadenas de valor , de acuerdo con el contexto regulatorio y comercial. emisiones, y su vinculación con los objetivos de descarbonización sectorial de la entidad. orientar la financiación hacia soluciones alineadas con los objetivos de neutralidad en carbono (intermedios en 2030 y Net Zero en 2050). la transparencia, trazabilidad y alineación con los estándares regulatorios y de mercado.",
    "approach": [
      "Identificación de sectores clave y oportunidades de descarbonización mediante la comparación con peers que han",
      "Alinear la financiación con los compromisos climáticos de la entidad y los compromisos nacionales en cada geografía,",
      "Definición de actividades elegibles dentro del marco, especificando aquellas correspondientes a sectores intensivos en",
      "Identificación de tecnologías de descarbonización, tanto transversales como específicas por sector , con el objetivo de",
      "Elaboración de una Guía de Identificación de Finanzas de T ransición, tanto para uso interno como externo, que garantice"
    ],
    "deliverables": [
      "Guía de Transition Finance BBVA (Marco divulgativo)",
      "Transition Finance Framework (Estándar de Actividades de T ransición)"
    ]
  },
  "marcaje-panel-validacion-esg": {
    "challenge": "Las transacciones de CIB potencialmente elegibles como Green y/o Social son reportadas por los front offices responsables para su evaluación como tal. El equipo de ESG Solutions junto con otros equipos (ESCC Risk, Reputational Risk, Compliance, Legal, Product Development, etc.) evalúan cada operación a efectos de determinar si efectivamente puede clasificarse como sostenible.\n\nproducto evaluado confortables con las transacciones recibidas mejora vista ESG, frente a las no consistentes",
    "approach": [
      "Revisión de las operaciones de CIB potencialmente elegibles como “verdes” y/o “sociales”",
      "Análisis de productos de las líneas de GDF , GTB y Markets y valoración de su consistencia ESG en función del tipo de",
      "Relación con los equipos de ESCC Risk y Reputational Risk (entre otros), si les impacta, para que evalúen si se encuentran",
      "Levantamiento del proceso para evaluación de operaciones de Green Finance Dashboard, gap análisis y propuesta de",
      "Monitorización y reporte del grado de avance de las operaciones consideradas como consistentes desde un punto de",
      "Reporte de las operaciones teniendo en cuenta las especificaciones del GAR"
    ],
    "deliverables": [
      "Green Finance Dashboard (sobre la consistencia, o no, de las transacciones desde una óptica ESG)",
      "Análisis de de volumetría de las transacciones distinguiendo por tipo de producto",
      "Flujograma con el proceso seguido para evaluar la consistencia ESG",
      "Dashboard para seguimiento periódico del avance del análisis de las operacione",
      "Minutas de las operaciones recibidas en el SFCS Panel"
    ]
  },
  "reporting-stress-climatico-modelos-y-plantillas-eba": {
    "challenge": "Para cumplir con sus compromisos de emisiones cero para 2050 y con los requisitos regulatorios, el Banco Santander busca generar ficheros en el REA para abordar el Stress T est Climático del BCE y cumplir con los estándares de la EBA. La generación de ficheros desde los informes regulatorios permitirá validar información detallada para una respuesta fundamentada a las FLAGs fallidas del Supervisor .\n\nPD y LGD de los países seleccionados para el ejercicio de Stress T est Climático, para todas las dimensiones de los escenarios propuestos por la NGFS en Brasil, Portugal, España y Low Default Portfolio nodo analítico para asegurar la correcta generación de los templates oficiales de la EBA a través de Python",
    "approach": [
      "Ejecución de Modelos en Scenario Analyzer para Stress T est Climático: parametrización y ejecución de los modelos de",
      "Automatización de la generación de las Plantillas Oficiales: Participación en la implementación de una solución desde el",
      "Soporte Usuario y UA T s: Validación de la integridad del flujo completo del Motor de Consolidación de los T emplates EBA"
    ],
    "deliverables": [
      "Resultados de los parámetros de PDs y LGDs, bajo los distintos escenarios parametrizados en la herramienta Moody’s Scenario Analyzer .",
      "Motor de consolidación programado en Python que facilita la lectura de las métricas presentes en los templates EBA para su posterior contrastación en distintos niveles de granularidad."
    ]
  },
  "reporting-stress-climatico-rea-validaciones-flags": {
    "challenge": "Garantizar el perímetro de contratos y la calidad de la información utilizada para generar los tablones granulares sobre los que se aplican los modelos del primer ejercicio Stress Climático del ECB.\n\nperímetro de contratos siguiendo las normas del ECB en cuanto a porcentaje total de exposición y geográficas implicadas en el ejercicio, necesario para delimitar las áreas del Banco implicadas y gestionar la petición de información a las mismas la calidad y consistencia con la información regulatoria del perímetro de contratos base al conocimiento normativo y las características propias del ejercicio",
    "approach": [
      "Estudio perímetro del ejercicio en base a la información reportada trimestralmente a la EBA: evaluación del",
      "Generación de los ficheros de contraste contra la información reportada a la EBA: informes necesarios para asegurar",
      "Justificación de las FLAGs fallidas reportadas por el Supervisor: justificación de las FLAGs fallidas del supervisor en"
    ],
    "deliverables": [
      "Reporte con porcentaje de exposición por geografía y segmento de la contraparte.",
      "Ficheros de contraste con la información reportada trimestralmente en el COREP y FINREP .",
      "Informe con justificaciones a las validaciones (FLAGs) fallidas reportadas por el ECB."
    ]
  },
  "marcaje-buffer-de-elegibilidad-depositos-ofrecidos-y-disponibles": {
    "challenge": "Desde Global Transaction Banking (GTB) se plantea lanzar depósitos verdes (Green Deposits) como parte de la oferta de liquidez. Es necesario dimensionar el buffer de elegibilidad: alinear depósitos ya ofrecidos a clientes con el volumen disponible para etiquetar como verde, evitando sobreasignación y asegurando trazabilidad frente a marco interno y taxonomía.",
    "approach": [
      "Definición del perímetro de producto y de los criterios de elegibilidad (use of proceeds, marco interno, taxonomía aplicable).",
      "Modelo de buffer: reglas depósitos ofrecidos = depósitos disponibles, con controles y umbrales por moneda y libro.",
      "Integración con sistemas de booking y reporting para monitorizar ocupación del buffer y alertas de desviación.",
      "Alineamiento con riesgo, cumplimiento y finanzas para gobernanza del producto y documentación para auditoría interna."
    ],
    "deliverables": [
      "Metodología y política de buffer de elegibilidad para depósitos verdes",
      "Cuadro de mando de ocupación del buffer (ofrecido vs disponible)",
      "Procedimiento operativo y responsables para aprobación y revisión periódica"
    ]
  },
  "marcaje-marcaje-y-estrategia-de-seleccion-agro": {
    "challenge": "El objetivo principal es el marcaje de operaciones verde dentro del mundo AGRO, el único que queda excluido de la Taxonomía Europea. Las dificultades que presenta son la heterogeneidad de las operaciones, la falta de trazabilidad, el estado de desagregación de los datos etc.\n\n○ Análisis del Excel de Operaciones en Stock. ○ Análisis de regulación y benchmark de las prácticas del sector , los certificados necesarios, las evidencias y las finalidades financiadas por tipo de producto ○ Bajada del análisis a las territoriales para la recopilación de evidencias. ○ Integración del análisis en el nuevo circuito de marcaje, incluyendo los aprendizajes, para un correcto marcaje y aporte de evidencias en origen. ○ Coordinación de equipos Green Finance, Agro, Banca Responsable y Estrategia del Dato para mantener el alineamiento en el proceso de marcaje. ○ Definición de una metodología de clasificación de productos AGRO. identificación de operaciones por CNAEs o palabras clave.",
    "approach": [
      "Assessment inicial y overview de la situación:",
      "Formación de equipos territoriales y middle office para el marcaje de operaciones:",
      "Marcaje de la primera operación verde del mundo AGRO tras más de dos años.",
      "Implementación de modelos de marcaje desarrollados conjuntamente con el equipo de estrategia del dato, para la"
    ],
    "deliverables": [
      "Marcaje operaciones AGRO como verdes",
      "Monitoreo y recopilación de evidencias",
      "Clasificación Interna"
    ]
  },
  "reporting-esg-reporting-grt": {
    "challenge": "El objetivo es acompañar la actualización del sistema de la entidad para integrar los nuevos requisitos de la UE, consolidando el sistema contable y ESG para reportar la información de forma detallada al mismo nivel que los requerimientos financieros regulatorios y supervisores (FINREP, COREP...). Además, se brindará apoyo en la comprensión de las diferentes geografías para la recopilación de información e implementación de la herramienta granular.\n\nuna evaluación de las deficiencias de los nuevos requisitos reglamentarios y requerimientos de reporting de negocio. requisitos normativos y de negocio, así como funcionales de matching entre satélites y modelo. entre las diferentes plantillas e informes financieros (COREP , FINREP ...). centralizada en corporación. así como apoyo en la recogida de información. de informes en PWBI.",
    "approach": [
      "Comprensión de la herramienta actual y estratégica para cumplir los requisitos de la taxonomía (Pilar III y CE), así como",
      "Elaboración de propuestas de modificación de las guías funcionales en el modelo de datos para reflejar los nuevos",
      "Definición y redefinición de las reglas de validaciones de la herramienta de forma que garantice la calidad y consolidación",
      "Acompañamiento en el contraste de la información generada por las unidades, así como la herramienta granular",
      "Acompañamiento de las geografías en la adecuación y comprensión de los requisitos de la nueva herramienta granular ,",
      "Definición de reglas y/o parametrías a lo largo de todo el proceso automático para la generación de satélites y definición"
    ],
    "deliverables": [
      "Generación de presentación de soporte para entendimiento de nuevos requerimientos",
      "Documentación funcional del modelo de GRT y matching con satélites",
      "Paralelos con datos de las unidades"
    ]
  },
  "reporting-mifid-sfdr": {
    "challenge": "Dentro del Plan T rienal hacia un Banco Sostenible de una entidad financiera, se encuentra el objetivo de ofrecer productos sostenibles en todos sus servicios de inversión. Para ello, cumpliendo con los requerimientos regulatorios de MiFID y SFDR, y dentro de su enfoque de centralización de los datos de producto, se requiere la integración de la información ESG en su Nuevo Maestro de Instrumentos (NMIP).\n\nsostenibilidad de los clientes. técnicas a los equipos de negocio.",
    "approach": [
      "Análisis de la normativa vigente en materia ESG: MiFID, IDD y SFDR.",
      "Integración de los factores ESG de los productos de inversión dentro de los sistemas de la entidad.",
      "Desarrollo de soportes que permitan encajar la idoneidad entre los atributos del producto y las preferencias de",
      "Soporte en el entendimientos de los requerimientos normativos a los equipos técnicos, así como las implicaciones",
      "Evaluación de los proveedores externos de información que permita la captura y explotación de los datos.",
      "Seguimiento y apoyo a los equipos de tecnología en la implantación de las soluciones definidas.",
      "Análisis Gaps sobre los requerimientos regulatorios.",
      "Definición de soluciones tecnológicas (respuesta a la integración de las preferencias de sostenibilidad).",
      "Seguimiento periódico a los equipos de tecnología y proveedores externos.",
      "Captura y evaluación de la información de las EETs de las gestoras."
    ],
    "deliverables": []
  },
  "frameworks-politicas-de-exclusion-y-producto-sostenible": {
    "challenge": "Desarrollo de una política de exclusión de inversiones para una entidad financiera alineada a nivel grupo así como el desarrollo de una metodología que permita la evaluación ESG y diseño de producto sostenible para la entidad, en coherencia con el marco SFDR vigente y con visión a la evolución normativa en consulta.",
    "approach": [
      "Desarrollar una política de exclusión alineada tanto con los requerimientos normativos como las expectativas del grupo y",
      "Identificar la metodología, herramientas y procesos necesarios para la articulación de una estrategia de inversión ESG y",
      "Diseño y definición de guías de producto sostenible para cada una de las fábricas de la entidad según sus necesidades y"
    ],
    "deliverables": [
      "Política de Exclusión para la toma de decisiones de inversión y desarrollo de guías sectoriales",
      "Análisis GAP enfoque de gestión de la entidad en materia de producto sostenible",
      "Desarrollo de guías metodológicas para la selección, identificación y diseño de producto sostenible de manera personalizada por tipología de producto."
    ]
  },
  "frameworks-inversion-guia-sostenible": {
    "challenge": "Análisis de la situación actual de las diferentes áreas del la entidad para la identificación de las exposiciones de inversión a los sectores críticos definidos en la Política de Exclusiones, así como la disponibilidad de los inputs de información y situación de las carteras según el Marco de Inversión Sostenible definido previamente para las unidades de inversión.",
    "approach": [
      "Análisis de la información disponible y calidad del dato reportado a través de los diferentes data providers para la",
      "Identificación nivel de exposición de las carteras a los sectores controvertidos definidos en la Política de exclusiones e",
      "Identificación situación ESG actual de las carteras de cada área en relación al cumplimiento de las etapas definidas en el",
      "Identificación de datos mínimos por cada tipo de producto/área con el objetivo de generar producto sostenible. Estos",
      "Desarrollo y definición de un cuestionario de debida diligencia (DDQ) para los productos gestionados desde el área de"
    ],
    "deliverables": [
      "Evaluación proveedores para la disposición de Exposiciones respecto Política de Exclusiones y Marco de Inversión Sostenible",
      "Análisis situación carteras y GAP según exposiciones BM y Marco Producto Sostenible",
      "Listado de campos mínimos por proveedor necesarios para la generación de Producto Sostenible"
    ]
  },
  "marcaje-integracion-sostenibilidad-mv": {
    "challenge": "Desarrollo de un Framework de inversión sostenible, analizando la viabilidad de conversión ESG de los productos de seguros, con el posterior diseño y definición de guías de producto sostenible para productos de Unit Linked, permitiendo el marcaje acorde con los requerimientos de SFDR y MIFID II/IDD.",
    "approach": [
      "Análisis GAP de la totalidad de productos de March Vida para la definición de la viabilidad de conversión a producto",
      "Evaluación cuestionarios de identificación sobre la situación de la entidad con para la definición de Guías de Producto",
      "Diseño y definición de guías de producto sostenible para productos de seguros englobados en la categoría de Unit"
    ],
    "deliverables": [
      "Política de Exclusión para la toma de decisiones de inversión y desarrollo de guías sectoriales",
      "Análisis GAP enfoque de gestión de la entidad en materia de producto sostenible",
      "Desarrollo de guías metodológicas para la selección, identificación y diseño de producto sostenible de manera personalizada por tipología de producto."
    ]
  },
  "marcaje-analisis-de-proveedores-e-integracion-de-pias-en-renta-variable": {
    "challenge": "Evaluar la información relativa al nivel de cobertura y los KPIs de PIAS obligatorias y voluntarias necesarios para cada una de las IICs que se encuentran englobadas dentro del servicio de Gestión Discrecional de Carteras (GDC) de Banca March.",
    "approach": [
      "Evaluación del nivel de disponibilidad de la información y cobertura de diferentes proveedores de datos en materia de",
      "Gestión y tratamiento de datos recibidos para su análisis y evaluación de KPIs reportados para su inclusión estratégica en",
      "Identificación de resultados en función de un triple enfoque de evaluación: cobertura, peso en cartera y dato reportado"
    ],
    "deliverables": [
      "Informe de resultados para cada una de las IICs en cartera",
      "Informe cobertura y KPIs PIAS",
      "Identificación preliminar PIAS para el reporting"
    ]
  },
  "marcaje-integracion-de-datos-esg-nmip": {
    "challenge": "Integrar datos ESG en la bases de datos actual de instrumentos, así como a lo largo de los sistemas impactados de una entidad financiera para dar cumplimiento al Marco de Inversión Sostenible definido y poder marcar los diferentes productos y carteras como inversión sostenible de acuerdo con el Reglamento de Taxonomía, SFDR y MiFID II (marco vigente; datos comparables para futuros repensajes de clasificación de producto).",
    "approach": [
      "Identificación de fuentes de información para evaluación de la disponibilidad de información de proveedores como",
      "Definición de campos mínimos y reglas y lógicas de prelación para las diferentes áreas de negocio en base a las fuentes",
      "Revisión del test de idoneidad de MiFID II actual de la entidad e identificación de gaps con la actualización de las reglas de",
      "Elaboración de documento de requerimientos funcionales y traspaso a sistemas.",
      "Elaboración de pruebas UA T y de integración.",
      "PMO de la implantación.",
      "Documentación del Gobierno del dato.",
      "Diseño de las pantallas de reporting a clientes y negocio.",
      "Acompañamiento en la generación de EETs"
    ],
    "deliverables": [
      "Documento funcional con campos y reglas para sistemas",
      "Revisión del test de idoneidad",
      "Análisis situación carteras conforme a Excl. y Marco y generación de EETS"
    ]
  },
  "reporting-alineamiento-con-la-eaa-fase-i": {
    "challenge": "Adaptar los servicios y productos bancarios (cajeros automáticos, máquinas expendedoras de billetes o página web) a personas con diferentes discapacidades. El marco regulatorio sobre el que se ha trabajado ha sido la Directiva (UE) 2019/882 y su trasposición en España a la Ley 11/2023. Además de otros estándares y manuales de referencia como la norma EN 301 549 V .3.2. 1 y el Manual para la trasposición creado por ONCE y CERMI.",
    "approach": [
      "Análisis inicial y benchmark. Análisis de la EAA y la transposición al ordenamiento español (Ley 11/2023), tanto a nivel",
      "Análisis GAP de la entidad. Entendimiento de la situación actual de la entidad con respecto a los requerimientos de"
    ],
    "deliverables": [
      "Informe regulatorio y benchmark del sector",
      "Informe de diagnóstico"
    ]
  },
  "reporting-alineamiento-con-la-eaa-fase-ii": {
    "challenge": "Diseño de un plan de acción para la adaptación de todos los productos y servicios del banco a los requisitos de accesibilidad de la Ley 11/2023 (trasposición de la EAA). Se trata de una continuación de la primera fase de este proyecto, en la que se realizó un análisis GAP de la situación de la entidad en materia de accesibilidad.",
    "approach": [
      "Identificación de los responsables de cada una de las áreas afectadas por la ley 11/2023.",
      "Elaboración de un inventario con todos los productos y servicios de Banca March afectados por la normativa.",
      "Análisis de best practices y recomendaciones de estándares de referencia, alineadas con las brechas identificadas en la",
      "Diseño de un plan de acción para adaptar los productos y servicios existentes a los requisitos de accesibilidad.",
      "Presupuestación de cada una de las líneas de trabajo incluidas en el plan de acción.",
      "Análisis coste-beneficio para cada una de las acciones planteadas.",
      "Definición de una Hoja de Ruta para permitir la implementación ordenada de las acciones de accesibilidad, estableciendo"
    ],
    "deliverables": [
      "Inventario de productos y servicios",
      "Plan de acción de accesibilidad",
      "Hoja de Ruta por horizonte temporal"
    ]
  },
  "marcaje-exclusion-en-cartera-financiacion": {
    "challenge": "Precisión en la identificación de los criterios para la exclusión, determinando con exactitud qué entidades pertenecen a sectores conflictivos mediante la correcta asignación de los NACE correspondientes y la comprensión de sus actividades específicas. Realización del cuestionario basado en la política de exclusión, estableciendo criterios y parámetros claros, asegurando que sean robustos y aplicables de manera uniforme.",
    "approach": [
      "Evaluación de la situación de la cartera de financiación con respecto a los sectores controvertidos definidos en la",
      "Evaluación de la exposición de la cartera de financiación mediante la identificación y agrupación de los códigos NACE de",
      "Identificación de aquellas empresas susceptibles de estar expuestas a los sectores controvertidos definidos en la Política",
      "Obtención de datos de exposición de proveedores externos para los sectores controvertidos identificados por cada",
      "Elaboración del cuestionario con preguntas dirigidas a las entidades financiadas en materia de exposición a los sectores",
      "Una vez identificadas las contrapartes expuestas a sectores controvertidos, se procederá a realizar cuestionarios de"
    ],
    "deliverables": [
      "Evaluación y agrupación de códigos NACE",
      "Cuestionario sobre sectores controvertidos",
      "Seguimiento y evaluación de acciones"
    ]
  },
  "marcaje-preparacion-de-las-eets": {
    "challenge": "Actualización de las European ESG Templates (EET) de los fondos de March AM para garantizar el cumplimiento con los requisitos regulatorios de MiFID y SFDR vigentes y las necesidades del negocio. Incluye la evaluación de las plantillas existentes, identificación y resolución de inconsistencias, y análisis de información de proveedores externos.",
    "approach": [
      "Evaluación de las EETs vinculadas a los fondos de March AM, así como los últimos folletos de precontractuales de los",
      "Identificación de gaps para rellenar las EETs acorde a las necesidades de MiFID, Marcos de Inversión y Política de",
      "Elevación y resolución de inconsistencias identificadas, así como necesidades/dependencias de información con otras",
      "Verificación de alineamiento entre las EETs e informes precontractuales tras la generación de las plantillas, identificando",
      "Servicio recurrente de actualización de plantillas según se lancen nuevos fondos, o bien se actualice la información ESG"
    ],
    "deliverables": [
      "Evaluación de todos los fondos de March AM",
      "Realización de las EETs actualizadas con todos los productos de la gestora"
    ]
  },
  "marcaje-integracion-informacional": {
    "challenge": "Tras la definición del Marco de inversión sostenible, la Política de exclusiones, la búsqueda de proveedores y la integración en sistemas de los datos ASG, surgen las siguientes necesidades: capacitar a las fábricas de inversión para la explotación de esta información, a través de Cuadros de mando/Dashboards e integración de métricas en su operativa diaria. Además, trabajar con otras áreas del banco (financiación sostenible, riesgos climáticos y net zero) para la integración de métricas ASG en su operativa.",
    "approach": [
      "Desarrollo funcional Cuadros de mando/Dashboards para la visualización de información ESG (inversión, financiación y Net Zero).",
      "Desarrollo de una herramienta ex-ante para la estructuración de carteras para cliente alineadas con su perfil de riesgo y sus preferencias ESG.",
      "Definición de controles para validar el cumplimiento del Marco de Inversión, tras la integración de información ASG en la ESG Master.",
      "Levantamiento de las funcionalidades y métricas de las herramientas involucradas, especialmente el Informacional y Puzzle y entendimiento de las necesidades de las áreas de negocio para la definición de métricas ASG a incluir en Informacional, que respondan a los requerimientos de negocio y obligaciones de la entidad.",
      "Definición de requerimientos funcionales para la integración métricas definidas. Definición de controles para validar su correcto funcionamiento."
    ],
    "deliverables": [
      "Listado de métricas ESG, requerimientos funcionales para su integración.",
      "Diseño funcional y acompañamiento técnico para el desarrollo de dashboards/cuadros de mando ESG.",
      "Herramienta ex-ante para la estructuración de carteras según perfil ESG y de riesgo del cliente.",
      "Diseño y definición funcional de controles de los Marcos."
    ]
  },
  "marcaje-objetivos-inversion-sostenible": {
    "challenge": "Tras la definición del Marco de inversión sostenible, la Política de exclusiones, la búsqueda de proveedores y la integración en sistemas de los datos ASG, surgen la necesidad de  actualizar sus objetivos de inversión sostenible, etc; además de trabajar con otras áreas del banco (financiación sostenible, riesgos climáticos y net zero) para la integración de métricas ASG en el sistema.",
    "approach": [
      "Soporte y acompañamiento a las fábricas de inversión en la adopción efectiva del modelo implantado, mediante formación sobre el uso de datos ASG en las decisiones de inversión.",
      "Análisis de cartera de inversión en materia de sostenibilidad y definición de objetivos ESG de producto.",
      "Definición del procedimiento de políticas de exclusión para las fábricas de inversión."
    ],
    "deliverables": [
      "Formaciones a fábricas de inversión, preparación del procedimiento de exclusiones",
      "Actualización del análisis de las carteras. Además, fijación de objetivos de inversión sostenible a 3 años y anuales"
    ]
  },
  "marcaje-integracion-informacional-objetivos-inversion-sostenible": {
    "challenge": "T ras la definición del Marco de inversión sostenible, la Política de exclusiones, la búsqueda de proveedores y la integración en sistemas de los datos ASG, surgen las siguientes necesidades: capacitar a las fábricas de inversión sobre el uso de esta información, actualizar sus objetivos de inversión sostenible, etc; además de trabajar con otras áreas del banco (financiación sostenible, riesgos climáticos y net zero) para la integración de métricas ASG en el sistema.",
    "approach": [
      "Definición de controles para validar el cumplimiento del Marco de Inversión, tras la integración de información ASG en la",
      "Levantamiento de las funcionalidades y métricas de las herramientas involucradas, especialmente el Informacional y",
      "Definición de requerimientos funcionales para la integración métricas definidas. Definición de controles para validar su",
      "En paralelo, soporte y acompañamiento a las fábricas de inversión en la adopción efectiva del modelo implantado,",
      "Análisis de cartera de inversión en materia de sostenibilidad y definición de objetivos ESG de producto.",
      "Definición del procedimiento de políticas de exclusión para las fábricas de inversión."
    ],
    "deliverables": [
      "Diseño y definición funcional de controles de los Marcos",
      "Listado de métricas ESG, requerimientos funcionales y dashboard ESG",
      "Formaciones a fábricas de inversión, preparación del procedimiento de exclusiones",
      "Actualización del análisis de las carteras. Además, fijación de objetivos de inversión sostenible a 3 años y anuales."
    ]
  },
  "marcaje-sfcsaas": {
    "challenge": "Simplificar el marcaje de operaciones de la operativa Retail & Commercial de acuerdo a los estándares de alineamiento proporcionados por el framework vigente del banco. Ayudar a las herramientas de reporting de la entidad proporcionando marcas sostenibles en operaciones y atributos ESG que garanticen un reporting consistente.\n\ncontratos potencialmente verdes identificados en las diferentes geografías de la entidad. una visión end-to-end del proceso de marcaje sostenible. Además, la solución permite taggear operaciones, productos y clientes, simplificando y automatizando el marcaje en cierta operativa ya identificada como green. considerando el siguiente conjunto de datos iniciales: Datos contractuales, Client Data, Finance Data, Propósito, Usos de fondos, Evidencias. aprobadas bajo un comité de riesgos ESG, el cual informará sobre los diferentes atributos ESG de las operaciones revisadas. manera automatizada para que estas puedan customizar sus reportes corporativos y garantizar una información ESG completa.",
    "approach": [
      "Desarrollo de una herramienta para marcaje de operaciones recogiendo las características y atributos de los diferentes",
      "La solución recoge tanto la fase de originación de la transacción, como las fases de aprobación y reporting, aportando",
      "Identificación de las operaciones potencialmente verdes a lo largo de las unidades, registrándose en la herramienta,",
      "En base a los criterios planteados en el marco de finanzas sostenibles aprobado por la entidad, las operaciones serán",
      "Una vez las operaciones son contratadas y marcadas bajo alguna perspectiva green, se devuelven a las geografías de"
    ],
    "deliverables": [
      "Repositorio unificado de información ESG",
      "Aplicación de mismos criterios ESG",
      "Integración de la sostenibilidad en otras geografías",
      "Mayor formación y concienciación sobre ESG a empleados"
    ]
  },
  "frameworks-taxonomia-interna-para-eeff": {
    "challenge": "El objetivo es proporcionar apoyo en la definición de una taxonomía interna para los productos de inversión y banca mayorista, enfocándose en la identificación de soportes necesarios para el marcaje y la caracterización posterior de los productos sostenibles relacionados. Identifica los requisitos normativos y comerciales para marcar los productos de la entidad como verdes, asegurando una gestión efectiva de los productos sostenibles en las operaciones financieras.\n\nagrícola",
    "approach": [
      "Diagnóstico de cartera e identificación de sectores críticos",
      "Definición de criterios y soportes documentales requeridos para el marcaje de productos sostenibles para el sector",
      "Revisión de los criterios recogidos en el CTE y otros documentos de referencia en relación con la construcción sostenible",
      "Definición del modelo de marcaje por tipo de activo en cartera",
      "Integración de criterios de Taxonomía en los procesos comerciales de la entidad.",
      "Formación a los equipos comerciales de la entidad"
    ],
    "deliverables": [
      "Sistema de equivalencia CNAE - Sector .",
      "Entregable del sector agrícola, con revisión de los certificados y sellos alineados con los CTS publicados por el TEG.",
      "Entregable relacionado con préstamos hipotecarios con Certificado de Eficiencia Energética y otros sellos."
    ]
  },
  "marcaje-proyecto-sectorial-de-ratings-esg": {
    "challenge": "El objetivo es crear un framework común para evaluar y seleccionar Ratings ESG adecuados, especialmente enfocado en Pymes, para su integración en los procesos de concesión de crédito y evaluación de riesgo en entidades financieras. Esto implica mejorar la comprensión de las metodologías de los diversos Ratings ESG para discernir y seleccionar los más útiles en la evaluación de clientes.\n\ntrabajo con las entidades financieras para la identificación de expectativas, así como con los ratings para el entendimiento de metodologías y criterios para el scoring ESG, que permitan generar una tabla de adecuación de proveedores según los criterios definidos. proveedores acorde a las exposiciones y necesidades de las entidades. para PYMES. Integración en la evaluación, de un análisis de la calidad/robustez de la información y precio asociado a la solución con el objetivo de garantizar la usabilidad de la misma.",
    "approach": [
      "Identificación de una lista de ratings ESG según geografía y grado de cobertura por tamaño de empresas. Sesiones de",
      "Identificación y ponderación de los criterios de evaluación identificados para la elaboración de un ranking de",
      "Adecuación de los criterios de selección y elaboración de un nuevo ranking que incluye prácticas específicas de utilidad"
    ],
    "deliverables": [
      "Listado de criterios de evaluación",
      "T abla de esquemas de evaluación",
      "Ficha individual descriptiva por rating",
      "T abla de adecuación a Pymes",
      "Informe de recomendación para Pymes"
    ]
  },
  "reporting-implementacion-mifid-esg": {
    "challenge": "Acompañamiento en la integración de los nuevos requerimientos ESG de la normativa MiFID a nivel cliente y producto cubriendo desde el levantamiento inicial de requerimientos normativos para aterrizaje de las políticas a nivel local, hasta la definición del cuestionario ESG, elaboración de los Global Functional Specifications, desarrollo de las pantallas de simulación de la herramienta, elaboración de maquetas y desarrollo de guías de usuarios para los gestores.\n\nconflictos de interés, riesgos ESG y gobierno de producto.",
    "approach": [
      "Levantamiento inicial de necesidades para la identificación de gaps a cubrir a nivel local y actualización de las políticas de",
      "Definición de cuestionario ESG.",
      "Desarrollo de lógicas pre trade.",
      "Elaboración GFS clientes, reglas/lógicas y Universo de productos.",
      "Diseño de maquetas propuestas.",
      "Definición de las pantallas de simulación de carteras.",
      "Acompañamiento traspaso de requerimientos ESG.",
      "Realización pruebas UA T .",
      "Desarrollo de formaciones para los equipos.",
      "Elaboración guía de usuario de la herramienta."
    ],
    "deliverables": [
      "Análisis GAP requerimientos reg. a cliente y productos",
      "Elaboración cuestionario ESG",
      "Requerimientos funcionales para implementación de cuestionario y reglas",
      "Desarrollo de pruebas UA T",
      "Guía de usuario"
    ]
  },
  "frameworks-asistencia-tecnica-finanzas-sostenibles": {
    "challenge": "Asistencia técnica en la integración de la sostenibilidad en el sector financiero dentro del marco de colaboración público-privada entre empresas del sector privado y el Gobierno Vasco, con el objetivo de generar un ecosistema que fomente la ejecución de proyectos innovadores de ecodiseño.\n\nincluyendo la orientación y seguimiento de las tareas de las personas de cada organización asignadas en los proyectos. proyectos. transición: ○ Taxonomía para una compañía de fabricación de componentes de vehículos; ○ Taxonomía para una compañía fabricante de equipos eléctricos; ○ Acompañamiento en la implementación de Taxonomía a entidades financieras, concretamente productos agro, hipotecas y sectoriales como (obra civil, manufactura o energía); ○ Desarrollo de una taxonomía inducida para medición de alineamiento de proveedores; e ○ Integración de riesgos de transición en corporates.",
    "approach": [
      "Planificación y organización integrada de todos los proyectos asignados.",
      "Lanzamiento de Plan de Actuaciones para el sector financiero y del propio proyecto para la entidad participante,",
      "Aprovechamiento de sinergias y optimización del trabajo realizado mediante labores de coordinación con los diferentes",
      "Se han apoyado a entidades financieras y no financieras en la implementación de la Taxonomía, así como riesgos de"
    ],
    "deliverables": [
      "Taxonomía (compañía de fabricación de componentes de vehículos y otra de equipos eléctricos)",
      "Acompañamiento en la implementación de Taxonomía a entidades financieras",
      "Desarrollo de una taxonomía inducida (alineamiento de proveedores)",
      "Integración de riesgos de transición en corporates"
    ]
  },
  "frameworks-one-off-ibericos-de-arauzo": {
    "challenge": "Analizar el punto de partida de la empresa en sostenibilidad (ESG), con el objetivo de identificar áreas de mejora de una corporación del sector ganadero porcino, y definir objetivos que permitan acceder a mejores condiciones financieras para su préstamo sindicado. Con el objetivo de su concesión, se requirió la evaluación de diversos indicadores relacionados con la sostenibilidad y el establecimiento de objetivos específicos en concordancia con los Principios de Préstamos Vinculados a la Sostenibilidad (SLLP) de la Asociación de Mercados de Préstamos.\n\nen la gestión de métricas y objetivos, estrategia, riesgos del sector y gobernanza en sostenibilidad, con el fin de permitir un análisis posterior . actores involucrados. recomendaciones para optimizar el acceso a financiamiento sostenible.",
    "approach": [
      "",
      "Requerimiento de información sobre la evolución de la actividad de la empresa en términos de sostenibilidad, con énfasis",
      "Comparación con estándares globales y prácticas del sector para detectar oportunidades de mejora.",
      "Diagnóstico y roadmap de mejora de sostenibilidad.",
      "Identificación de métricas ESG relevantes para la empresa.",
      "Detección de áreas de mejora en desempeño sostenible y cumplimiento normativo.",
      "Definición de los SPT s potenciales a vincular al SLL.",
      "Cuantificación del impacto económico derivado de la acciones propuestas para la mejora del desempeño sostenible.",
      "Modelo de gobernanza y divulgación interna que defina claramente las responsabilidades y roles de los diferentes",
      "Elaboración de un plan de acción con hitos y prioridades de mejora, acompañado de un diagnóstico final con"
    ],
    "deliverables": [
      "Cuestionario de desempeño",
      "Pre-assessment e Idoneidad",
      "Plan estratégico de sostenibilidad"
    ]
  },
  "marcaje-reporting-cib": {
    "challenge": "Apoyo al equipo de CIB para llevar a cabo el monitoreo de transacciones ESG de banca mayorista, asegurando la correcta carga de operaciones verdes en el panel, de manera que esta información fluya aguas abajo y cumpla correctamente con los flujos de los distintos sistemas.",
    "approach": [
      "Seguimiento de la calidad del dato para tratar de soslayar las incidencias derivadas de las herramientas de contratación",
      "Interacción con stakeholders para el aprovisionamiento de información ESG fiable.",
      "Conciliaciones y remediaciones para reducir el gap del Banco entre lo vendido y lo registrado como operativa verde para",
      "Detección de áreas de mejora en el workflow de la operativa ESG del Banco."
    ],
    "deliverables": [
      "Ficheros de seguimiento para asegurar la calidad del dato ESG de la cartera mayorista.",
      "Reportes mensuales de la operativa ESG de SCIB con sanción positiva."
    ]
  },
  "reporting-esg-program-scib-us": {
    "challenge": "Objetivo de automatizar el reporte mensual de operaciones ESG de la geografía. Además, adaptar la herramienta de marcaje para todas las líneas de negocio, asegurando que las propuestas sean registradas y evaluadas en caso de ser sostenibles según los estándares globales de Santander por parte del comité correspondiente.\n\noperaciones sostenibles, asegurando consistencia con los reportes globales. validación por parte del comité responsable, garantizando alineación con estándares ESG globales. procesos a producción.",
    "approach": [
      "Definición de requerimientos, desarrollo de flujos automáticos y generación del reporte mensual para seguimiento de",
      "Ajuste de la herramienta existente para todas las líneas de negocio, incluyendo registro de propuestas y flujo de",
      "Pruebas finales de automatización y de la herramienta adaptada, capacitación a usuarios clave y lanzamiento de los"
    ],
    "deliverables": [
      "Reporte mensual automatizado de operaciones ESG con propuestas marcadas como sostenibles.",
      "Herramienta de marcaje adaptada para todas las líneas de negocio y validación por comité",
      "Documentación de procedimientos y guía de alineación con estándares ESG globales",
      "Informe final de implementación y recomendaciones futuras"
    ]
  },
  "reporting-adaptacion-a-la-normativa-de-sostenible-luxemburgo-y-portugal": {
    "challenge": "xx",
    "approach": [
      "XX"
    ],
    "deliverables": []
  },
  "reporting-apoyo-six-cib-bbva": {
    "challenge": "Definición de la senda presupuestaria 25-29 para las distintas geografías de CIB BBVA, desglosada por Geografía, Industria, Producto y Subproducto, presentada en el Comité Geo Plans de noviembre 2024. Posteriormente, definición de la estrategia 25-29 para la vertical de Cross Border , desglosada por Industria y Corredor (P . Origen -> P . Destino).",
    "approach": [],
    "deliverables": [
      "Budgeting para la senda 25-29 a nivel geografía, industria, producto y subproducto.",
      "Presentaciones para ambos comités.",
      "Estrategia 25-29 para la vertical Cross Border .",
      "Reuniones con los responsables sectoriales para conocer tendencias y acuerdos (cerrados y por cerrar) que ayuden a definir la estrategia 25-29.",
      "Elaboración del fichero “Budgeting 25-29” con las cifras objetivo de la senda 25-29 a nivel geografía, sector , producto y subproducto.",
      "Análisis macroeconómico con el objetivo de detectar corredores potenciales, maduros y relaciones a priori inexistentes que ayuden a definir la estrategia 25-29.",
      "Diseño de las presentaciones correspondientes para ambos comités."
    ]
  },
  "net-zero-motor-de-emisiones": {
    "challenge": "El proyecto consiste en crear un motor de cálculo centralizado para las emisiones financiadas, asegurando la homogeneización y trazabilidad del cálculo. El desafío principal es pasar de un enfoque descentralizado (Reporting ASIS) a un modelo centralizado (Reporting TOBE), superando barreras en la recopilación de datos granulares, adaptándose a estándares como PCAF y Pilar III, y consolidando un proceso corporativo alineado con objetivos regulatorios y estratégicos.\n\ncálculo de las emisiones financiadas, eliminando la dependencia de cálculos descentralizados en las unidades. datos. estimadas. comparabilidad entre diferentes áreas y unidades. integrar fuentes adicionales de datos en el futuro.",
    "approach": [
      "Centralización del cálculo de emisiones financiadas y métricas de Portfolio Alignment: El motor consolida y automatiza el",
      "Metodología alineada con estándares: El desarrollo del motor estará alineado con la metodología PCAF .",
      "Producción de métricas de emisiones financiadas y portfolio alignment, priorizando los resultados con mayor calidad de",
      "Integración de fuentes de información: Ello incluye el uso de datos externos e internos relacionados con emisiones",
      "T razabilidad y homogeneización: Garantizar la trazabilidad completa del cálculo, con un enfoque uniforme que permita la",
      "Escalabilidad y flexibilidad: El diseño permitirá adaptarse a nuevos requisitos regulatorios y de mercado, así como"
    ],
    "deliverables": [
      "Cálculo de las métricas: emisiones financiadas y portfolio alignment",
      "Priorización de los resultados asociados a la mejor calidad de datos disponible",
      "Documentación funcional del Motor de cálculo"
    ]
  },
  "net-zero-proyecto-sectorial-de-descarbonizacion": {
    "challenge": "Las entidades financieras deben alinear sus estrategias operativas e inversiones con los objetivos Net Zero, adaptándose a las normativas y reduciendo su huella de carbono. El desafío principal es diseñar un plan de transición que gestione riesgos climáticos, manteniendo la estabilidad financiera y colaborando con sectores intensivos en energía.\n\ncada sector , permitiendo a las entidades financieras gestionar su transición hacia un modelo de bajo carbono. combustibles fósiles, y análisis de las oportunidades que surgen con el uso de nuevas tecnologías y prácticas sostenibles. su exposición al carbono y su capacidad para adaptarse a un modelo económico más sostenible. permitiendo ajustes proactivos en la estrategia de descarbonización según los resultados obtenidos. sector , con un enfoque en el acompañamiento de las entidades financieras en la reducción de sus emisiones y el cumplimiento de los objetivos climáticos establecidos.",
    "approach": [
      "Desarrollo de un plan de transición sectorial: Diseñado para cumplir con los requisitos normativos y ajustado a las necesidades específicas de",
      "Análisis de riesgos y oportunidades climáticas: Identificación de los riesgos asociados a la descarbonización, como la exposición a",
      "Clasificación de contrapartes: Evaluación y segmentación de los clientes y contrapartes en función de su riesgo de transición, considerando",
      "Diseño de un modelo de gobernanza y monitoreo: Creación de un sistema para supervisar y reportar el progreso hacia los objetivos Net Zero,",
      "Implementación de estrategias sectoriales personalizadas: Adaptación de las mejores prácticas globales de transición energética para cada"
    ],
    "deliverables": [
      "Cuestionario de evaluación",
      "Informe de diagnóstico",
      "Herramienta táctica",
      "Plan de descarbonización",
      "Plan de transición",
      "Framework divulgativo"
    ]
  },
  "net-zero-proyecto-sectorial-de-huella": {
    "challenge": "Facilitar la comparabilidad de indicadores relacionados con la gestión del clima de las entidades bancarias, considerando las necesidades en la respuesta a los ejercicios demandados por el regulador y las entidades vinculadas a la supervisión del sector .\n\ndel proyecto, considerando la composición de un informe de resultados. entidades, hasta la definición de objetivos de descarbonización basados en la ciencia y alineados con la ambición climática globalmente aceptada. funcionamiento de la metodología desarrollada para el cálculo de la huella de carbono de las entidades y sus inversiones, así como para promover la descarbonización de sus carteras. relacionados con la metodología y su escalabilidad en el corto plazo, así como la información requerida para el uso del aplicativo Excel.",
    "approach": [
      "Evaluación de materialidad en términos de productos financieros y sectores productivos para los bancos participantes",
      "Diseño de una metodología común orientada a cubrir desde el cálculo de las emisiones corporativas y financiadas de las",
      "Desarrollo de una herramienta en formato Excel que reúna todos los elementos importantes para exponer el",
      "Capacitar a los equipos responsables del proceso de descarbonización, considerando todos los aspectos relevantes"
    ],
    "deliverables": [
      "Guía metodológica relacionada con el proceso integral",
      "Solución táctica en Excel que integra los motores de cálculo y opciones para el display de resultados",
      "T raining a los responsables de las entidades participantes y apoyo técnico unilateral"
    ]
  },
  "marcaje-sustainability-business-development-cib": {
    "challenge": "Con el objetivo operativizar e impulsar la estrategia de Portfolio Alignment del negocio de CIB en una entidad financiera, se requiere la evolución de las funciones del área de desarrollo de negocio de Sostenibilidad CIB. Refuerzo de las funciones del área de desarrollo de negocio de Sostenibilidad CIB impulsando líneas estratégicas en Grupo en materia de alineamiento de portfolio, seguimiento / reporting de KPIs y formación en materia ESG.",
    "approach": [],
    "deliverables": [
      "Presentaciones de reporting estratégico",
      "Dashboards de seguimiento de KPIs",
      "Planes de trabajo en materia de formación sectorial",
      "Documentación de levantamiento y revisión de procesos impactados por requerimientos ESG",
      "Reporting del área ligado al seguimiento del cumplimiento de la estrategia de portfolio alignment en CIB. Preparación de presentaciones para diferentes foros de dirección ESG.",
      "Seguimiento y analítica del KPI de movilización de capital sostenible con foco en clima y social para tres tipos de negocios: IB&F , GTB, GM. Seguimiento del performance y soporte en la generación y validación del budget geográfico.",
      "Apoyo en la definición y coordinación del programa formativo sectorial en materia de sostenibilidad para empleados CIB. Levantamiento y revisión de procesos impactados por nuevos requisitos ESG (ej. “journey del banquero” , “journey del analista de riesgos”).",
      "Apoyo en otros ámbitos ligados a la generación de los informes EINF y TCFD, coordinación del proceso de auditoría interna del informe TCFD, ámbito CIB."
    ]
  },
  "frameworks-carbon-markets": {
    "challenge": "La apertura de la línea de negocio de mercados de carbono se basa en dos conceptos clave: i) la fijación de un tope de emisiones (cap) y, ii) la transferencia con un valor económico de derechos de emisión entre agentes (trade). Ofrecer a los clientes corporativos: productos que les ayuden a gestionar sus compromisos regulatorios y/o voluntarios relacionados con el cambio climático.",
    "approach": [],
    "deliverables": [
      "Informe mostrando el grado de alineamiento de la nueva línea de negocio",
      "Estrategias de gestión de riesgos y coberturas según necesidades de los clientes",
      "Escenarios de optimización de costes de financiación incluyendo operativa con derechos de emisión de carbono",
      "Asegurar que esta nueva línea de mercados de carbono se encuentra alineada en todo momento con el European Union Emission T rading System (EU ETS).",
      "Creación de una estrategia de riesgos derivada del aumento del precio y la volatilidad de los derechos de emisión de la UE.",
      "Apoyo a los clientes corporativos en el diseño de sus estrategias de gestión de riesgos y proporción de coberturas.",
      "Optimización de los costes de financiación de los clientes corporativos, que pueden vender y comprar a futuro estos derechos de emisión.",
      "Solución de inversión alternativa para clientes corporativos: las empresas adquieren derechos de emisión, los venden a futuro y bloquean el diferencial positivo."
    ]
  },
  "net-zero-bolsa-de-horas": {
    "challenge": "Apoyo continuado en las necesidades que nacen de la naturaleza de la materia objeto de los proyectos realizados con la entidad en temática de Net Zero y descarbonización, los cuales demandan un mantenimiento constante.",
    "approach": [
      "Análisis y revisión de la información utilizada por la entidad financiera para la realización el cálculo de la huella de carbono",
      "Interpretación de los principales resultados, con el objetivo de asegurar el uso correcto de la solución.",
      "Revisión y actualización de la herramienta táctica con el objetivo de mostrar el funcionamiento del motor de cálculo para",
      "Formación destinada a las áreas involucradas en este proceso, incluyendo huella de carbono y motor de cálculo."
    ],
    "deliverables": [
      "Cálculo de emisiones financiadas y objetivos de descarbonización revisadas",
      "Solución táctica adaptada a las necesidades de la entidad",
      "Informe de análisis del estudio realizado y hoja de ruta para mejorar la calidad de los ejercicios de cálculo"
    ]
  },
  "net-zero-acompanamiento-one-off-fit-for-55-eba": {
    "challenge": "Apoyo continuado en las necesidades de las entidades en relación con net zero y descarbonización, haciendo hincapié en la cumplimentación de la información relativa a la huella de carbono conforme a los requisitos solicitados por las plantillas de la EBA, en el marco del ejercicio de Stress T est Fit-for-55.",
    "approach": [
      "Plantilla T op 15",
      "Plantilla agregada"
    ],
    "deliverables": [
      "Cálculo de emisiones financiadas y objetivos de descarbonización revisadas.",
      "Solución táctica adaptada a las necesidades de la entidad.",
      "Informe de análisis del estudio realizado y hoja de ruta para mejorar la calidad de los ejercicios de cálculo."
    ]
  },
  "net-zero-revision-ejercicio-descarbonizacion": {
    "challenge": "Revisión del cálculo de huella de carbono financiada y definición de objetivos de descarbonización para diferentes carteras, incluyendo un análisis comparativo con otras entidades financieras. El objetivo es crear una base metodológica para monitorear el rendimiento climático del banco y alinearlo con objetivos de descarbonización, facilitando el seguimiento del progreso hacia la mitigación y cumplimiento de objetivos ambientales.",
    "approach": [
      "Reuniones con el área responsable de realizar el cálculo de la huella financiada y la definición de objetivos",
      "Revisión de la metodología y el cálculo de emisiones e intensidades de las distintas carteras y activos",
      "Mejora de la calidad del dato de emisiones reales e intensidades de las contrapartes en cartera",
      "Análisis de los CNAEs correspondientes a los sectores intensivos en función de diferentes criterios regulatorios",
      "Adaptación de la solución táctica empleada por el banco con el objetivo de ajustarse a las necesidades de la entidad en",
      "Apoyo en el reporting alineado con TCFD y con los requerimientos derivados de la adhesión a NZBA."
    ],
    "deliverables": [
      "Cálculo de emisiones financiadas y objetivos de descarbonización revisadas",
      "Solución táctica adaptada a las necesidades de la entidad",
      "Informe de análisis del estudio realizado y hoja de ruta para mejorar la calidad de los ejercicios de cálculo"
    ]
  },
  "net-zero-calculo-de-hdc-y-objetivos-de-descarbonizacion": {
    "challenge": "Identificación de sectores materiales para la entidad por medio del cálculo de la huella financiada y posterior detección de aquellos que representan las mayores fuentes de emisión. Definición de objetivos de descarbonización de los sectores prioritarios de la cartera de crédito, cumpliendo con los compromisos adquirido tras la firma de la NZBA.",
    "approach": [
      "Reuniones con las áreas responsables de realizar el cálculo de la huella financiada y la definición de objetivos, con el",
      "Mejora de la calidad del dato de emisiones reales e intensidades de las contrapartes en cartera, acompañado de un",
      "Adaptación de la solución táctica empleada por el banco con el objetivo de ajustarse a las necesidades de la entidad en",
      "Cálculo de huella financiada e identificación de sectores intensivos.",
      "Definición de objetivos de descarbonización para los sectores intensivos, comprendiendo el cálculo de intensidades, su",
      "Diseño de una metodología que integre el proceso de cálculo de huella financiada y definición de objetivos."
    ],
    "deliverables": [
      "Bases de datos actualizadas",
      "Cálculo de emisiones financiadas y objetivos de descarbonización",
      "Solución táctica adaptada a las necesidades de la entidad",
      "Metodología de cálculo de huella y definición de objetivos"
    ]
  },
  "net-zero-descarbonizacion-y-data": {
    "challenge": "Soporte en el cálculo de la huella de carbono financiada y el establecimiento de los objetivos de descarbonización para los préstamos hipotecarios (activos residenciales) y los sectores más materiales para una entidad financiera española. Aplicación de la tecnología y know-how desarrollado para calcular la huella de Carbono y definir los objetivos de descarbonización para los sectores o activos más intensivos.",
    "approach": [
      "Evaluación de materialidad en términos de productos financieros y sectores productivos para los bancos participantes del proyecto,",
      "Diseño de una metodología orientada a cubrir desde el cálculo de las emisiones corporativas y financiadas de las entidades, hasta la",
      "Mejora de la calidad del dato, detectando inconsistencias en la información, anomalías y reclasificaciones de tipo de activo según su finalidad,",
      "Desarrollo de una herramienta táctica en formato Excel que reúna todos los elementos importantes para exponer el funcionamiento de la",
      "Adaptación de la solución táctica empleada por el banco con el objetivo de ajustarse a las necesidades de la entidad en materia de cálculo de",
      "Cálculo de emisiones financiadas y objetivos de descarbonización por sector , implicando el ajuste de escenarios de referencia a la tipología"
    ],
    "deliverables": [
      "Cálculo de emisiones financiadas para la cartera de crédito, renta fija y renta variable",
      "Definición del pathway de descarbonización ideal y objetivo",
      "Análisis de escenarios y viabilidad en materia de cumplimiento de los objetivos definidos"
    ]
  },
  "net-zero-riesgo-ambiental-y-descarbonizacion": {
    "challenge": "Evaluación del alineamiento de las carteras sectoriales y cálculo de la brecha a 2030 frente a las sendas de referencia. En O&G, paso a métrica absoluta (t/MtCO₂e; Scopes 1–2–3, uso) partiendo del perímetro vigente y evaluando segmentación upstream/midstream/downstream si mejora la gestión. Desarrollo y ajuste de la metodología de integración de criterios ambientales en la toma de decisiones financieras, en consonancia con PBAF , TNFD/LEAP e IW AF .",
    "approach": [
      "Revisión del perímetro de los objetivos sectoriales y definición del perímetro de cartera a incluir en el nuevo objetivo del",
      "Recopilación de información vinculada con la gestión climática de clientes",
      "Medición del grado de consecución de los objetivos de descarbonización fijados en 2023 para 2030",
      "Identificación de temáticas y sectores prioritarios para el desarrollo metodológico",
      "Desarrollo de sistemas de accounting para aspectos intensivos en el capital natural",
      "Diseño de sistema de scoring para temáticas materiales por sector y temáticas prioritarias",
      "Diseño de metodología para el impacto de variables vinculadas a la gestión de riesgo de crédito"
    ],
    "deliverables": [
      "Listado de ámbitos/entornos de Banco Pichincha España impactados y equipos responsables",
      "Listado de directrices, marcos y adaptación de cuestionarios/checklist de ámbitos por bloque a revisar .",
      "Identificación de best practices y tendencias en materia ESG, con foco en el ámbito de impacto socioeconómico y accesibilidad.",
      "Desarrollo de análisis gap regulatorios en el ámbito de la EEA y ley de accesibilidad, así como desarrollo de planes de acción."
    ]
  },
  "net-zero-huella-operacional": {
    "challenge": "Acompañamiento a la entidad en el proceso de desarrollo de una metodología de cálculo de huella de carbono de alcances 1, 2 y 3, así como definición de objetivos de descarbonización y desarrollo de una estrategia para su consecución.",
    "approach": [
      "Entendimiento de la situación actual de la entidad y cálculo de sus emisiones operacionales y financiada.",
      "Desarrollo de la metodología y cálculo de las emisiones de alcance 1, 2 y 3.",
      "Definición de objetivos de descarbonización y una estrategia para su consecución. Análisis de impacto de operaciones",
      "Implementación de la metodología y realización del cálculo de los objetivos de descarbonización y escenarios.",
      "Soporte en la implementación de la estrategia desarrollada, coordinación y reporte de resultados.",
      "Implantación integral de la metodología en los sistemas y procesos de la entidad financiera."
    ],
    "deliverables": [
      "Metodología del cálculo de la huella de carbono operacional",
      "Metodología del cálculo de la huella de carbono financiada",
      "Solución táctica para el cálculo de la huella operacional y financiada",
      "Definición de objetivos y estrategia de descarbonización"
    ]
  },
  "net-zero-objetivos-de-descarbonizacion": {
    "challenge": "XXXX",
    "approach": [
      "Análisis de la cartera actual, las variables de nuevo negocio y la evolución en términos sectoriales.",
      "Definición de los objetivos de descarbonización de la cartera de crédito para los sectores de la Energía y Real Estate",
      "Generación de escenarios de cumplimiento y presentación de los resultados a las áreas responsables para alinear",
      "Estudio de la exposición de la entidad al sector Shipping y Químico mediante:",
      "Análisis de CNAEs a incluir en cada sector y revisión de las mejores prácticas del sector financiero y requerimientos",
      "Informe sobre las conclusiones derivadas del análisis de los objetivos de descarbonización en base a la información",
      "Acompañamiento continuado para cumplir con las necesidades que puedan surgir a la entidad en temática de Net Zero,."
    ],
    "deliverables": [
      "Definición de objetivos de descarbonización para Energía y RE",
      "Análisis de contrapartes y refinamiento en Shipping y sector Químico",
      "Revisión de los objetivos de descarbonización",
      "Acompañamiento a las necesidades relacionadas con Net Zero"
    ]
  },
  "net-zero-sendas-de-descarbonizacion": {
    "challenge": "Acompañamiento a una entidad financiera para actualizar su metodología para el cálculo de emisiones financiadas. Definición de planes de descarbonización para las distintas carteras a corto, medio y largo plazo. Diseño de un plan de transición a nivel sectorial y para contrapartes relevantes de la entidad, de cara a plantear el engagement.",
    "approach": [
      "Cálculo de la huella financiada para las principales carteras de la entidad: préstamos corporativos, préstamos",
      "Estudio de la metodología actual de la entidad para el cálculo de emisiones financiadas, alineación con estándares del",
      "Desarrollo de un plan de descarbonización, diseñado para cumplir los requisitos normativos y adaptado a los sectores",
      "Diseño de un plan de transición que comprenda el análisis de riesgos y oportunidades por sector .",
      "Implementación de un sistema de scoring que permita evaluar el desempeño climático de las contrapartes a partir de la",
      "Diseño de una herramienta que posibilite el diagnóstico de progresos en la consecución de los objetivos sectoriales"
    ],
    "deliverables": [
      "Cálculo de emisiones financiadas y objetivos de descarbonización revisadas",
      "Solución táctica adaptada a las necesidades de la entidad",
      "Diseño de un plan de transición a nivel sectorial y por contraparte",
      "SIstema de scoring para el desempeño climático de las contrapartes. Herramienta para el diagnóstico de progresos"
    ]
  },
  "reporting-cross-border": {
    "challenge": "xx",
    "approach": [
      "xx"
    ],
    "deliverables": [
      "xx"
    ]
  },
  "reporting-alineamiento-con-la-eaa": {
    "challenge": "Diseñar un plan de acción para Banca Pichincha España, garantizando la adecuación de sus productos, servicios, canales y oficinas a los requisitos de la Ley 11/2023. El proyecto incluye la definición del plan de trabajo, la revisión documental y de entornos para la identificación y priorización de brechas de accesibilidad, y la validación con las áreas implicadas para asegurar el cumplimiento normativo.",
    "approach": [
      "Identificación de los responsables de cada una de las áreas afectadas por la ley 11/2023.",
      "Análisis de materialidad con el objetivo de priorizar aquellas áreas de mayor impacto en materia de accesibilidad de",
      "Distribución de cuestionarios de evaluación por bloque de accesibilidad para recopilar información del diagnóstico.",
      "Análisis de la información recopilada para identificar brechas frente a los requisitos de la normativa de accesibilidad y",
      "Comparación del nivel del cumplimiento frente a la normativa europea - EEA - y la ley 11/2023, así como las prácticas de",
      "Clasificación de los gaps detectados según criticidad, impacto y área de negocio implicada.",
      "Diseño de un plan de acción para adaptar los productos y servicios existentes a los requisitos de accesibilidad."
    ],
    "deliverables": [
      "Listado de ámbitos/entornos de BPE impactados y equipos responsables",
      "Listado de directrices, marcos y adaptación de cuestionarios/checklist a las necesidades de BPE",
      "Informe análisis gap con respecto al cumplimiento de la normativa, mejores prácticas aplicables y nivel de madurez percibido."
    ]
  },
  "frameworks-taxonomia": {
    "challenge": "Evaluación del impacto de la Taxonomía para una compañía industrial del sector automovilístico dado que su actividad no es elegible, y realización de árboles de decisión de alineamiento para la actividad de manufactura de vehículos (aplicación por analogía).\n\nReglamento de Taxonomía y los principales ejercicios a acometer en el proyecto. criterios de contribución sustancial, DNSH y garantías mínimas de aplicación para la empresa. contribución significativa directa, facilitadores de otras actividades con contribución significativa, o actividades no elegibles. alineación a la Taxonomía. Recomendaciones para mejoras futuras",
    "approach": [
      "Formación inicial de 4 horas de duración por videoconferencia con el objetivo de transmitir una noción sobre el",
      "Revisión. Análisis de requisitos legales que aplican a la empresa en cuanto a Taxonomía Financiera. Atención a los",
      "Clasificación de los activos. Categorización de los activos de la empresa según si pertenecen a actividades con",
      "Medición. Cálculo de indicadores (turnover , OPEX y CAPEX) de las actividades y desarrollo de informe que recoge la",
      "Guía metodológica. Desarrollo de una guía metodológica para empresas, recomendaciones y tendencias a futuro."
    ],
    "deliverables": [
      "Alineamiento de las actividades con Taxonomía",
      "Evaluación del impacto en una compañía del sector automovilístico",
      "Elaboración de una guía para empresas y recomendaciones a futuro"
    ]
  },
  "mecanismos-de-financiacion-smart-cities": {
    "challenge": "Acompañamiento a un grupo de ciudades en el proceso de transición hacia la consecución de la neutralidad climática para 2050 mediante el apoyo en el desarrollo de planes de financiación que faciliten y optimicen la obtención de recursos financieros para la implementación de sus proyectos.\n\nfinanciación, considerando casos de éxito y best practices de ciudades que aplicaron mecanismos de financiación innovadores. hora de conceder financiación, así priorización de fuentes de financiación e instrumentos financieros (bonos verdes, préstamos, capital riesgo) más adecuados para los proyectos de las ciudades. climática y determinación de la financiación necesaria y fuentes/instrumentos disponibles más adecuados. proyectos, así como los organismos y entidades implicadas; alineado con el programa de rehabilitación energética puesto en marcha por las ciudades.",
    "approach": [
      "Evaluación de los proyectos climáticos y plan de inversión para la identificación y cuantificación de las necesidades de",
      "Identificación de criterios financieros utilizados por entidades y fondos para la evaluación de proyectos ambientales a la",
      "Cumplimentación de las fichas de cartera de proyectos para que incorporen conjuntamente la visión financiera y",
      "Asistencia en la elaboración de los planes financieros, que incorporen potenciales fuentes de financiación para los"
    ],
    "deliverables": [
      "Climate City Contract revisados para la integración de los criterios financieros",
      "Portfolio de proyectos que consolide los criterios de elegibilidad financiera",
      "Guía de acompañamiento que recopile los requerimientos y métricas, así como mecanismos financieros"
    ]
  },
  "frameworks-second-party-opinion-spo": {
    "challenge": "Una corporación formaliza una transacción corporativa con un consorcio de instituciones financieras mediante un préstamo sindicado. Con el objetivo de su concesión, se requiere la evaluación de diversos indicadores relacionados con la sostenibilidad y el establecimiento de objetivos específicos en concordancia con los Principios de Préstamos Vinculados a la Sostenibilidad (SLLP) de la Asociación de Mercados de Préstamos.",
    "approach": [
      "Diagnóstico relacionado con el modelo de governance e identificación de órganos y personalidades clave.",
      "Comprensión de los pilares estratégicos de la compañía en materia de sostenibilidad, así como de los últimos avances en",
      "Revisión de los impactos derivados de la estrategia de sostenibilidad y las operaciones de la compañía en términos de",
      "Evaluación de los KPIs propuestos y de su materialidad, con el fin de aportar nuestro punto de vista con respecto a los",
      "Calibración de los SPT s y verificación de su ambición.",
      "Assessment sectorial en el que opera la compañía y del instrumento de financiación.",
      "Emisión del reporte SPO considerando los pasos previos del proceso y proporcionando una opinión veraz, razonable y",
      "Verificación anual del cumplimiento de los objetivos, y definición de áreas de mejora.",
      "Informe de Second Party Opinion",
      "Pre-Assessment KPI",
      "Informe de seguimiento y verificación de KPIs y SPT s"
    ],
    "deliverables": []
  },
  "frameworks-dashboard-esg": {
    "challenge": "Una entidad financiera especializada en soluciones de renting y gestión de flotas buscaba definir un modelo de indicadores ESG alineado con los marcos normativos vigentes y los compromisos estratégicos del Grupo. El objetivo era disponer de una base sólida de KPIs para facilitar el seguimiento interno, el cumplimiento regulatorio y la respuesta a requerimientos de clientes en materia de sostenibilidad.",
    "approach": [
      "Identificación y definición de KPIs ESG clave, alineados con CSRD, los compromisos de sostenibilidad del Grupo y las",
      "Análisis detallado de las fuentes de información para cada KPI: disponibilidad, formato, responsable, periodicidad y nivel",
      "Elaboración de fichas de seguimiento técnicas por indicador , incluyendo toda la trazabilidad del dato y los objetivos",
      "Diseño de un boceto visual del dashboard, estructurado por temáticas ESG, con criterios de escalabilidad y facilidad de",
      "Dashboard de indicadores de sostenibilidad"
    ],
    "deliverables": []
  },
  "reporting-esg-reporting": {
    "challenge": "Iniciativa internas de una entidad bancaria para satisfacer su reporte de la información sostenible cuya finalidad es montar una new data model que centralice toda la información sostenible apoyado en Control Financiero basado en los KPIs definidos por Banca Responsable y Finanzas, y validados por Control de Gestión. Identificación, medición y control de la información cualitativa y cuantitativa sostenible.",
    "approach": [
      "Stakeholders: Identificación de roles y responsabilidades",
      "Procesos BAU para capturar los datos requeridos y el control de los mismos y análisis de futuras automatizaciones",
      "Análisis del GAP . Evaluación de los datos. En caso de GAP de los mismos, elevar la petición a las diferentes áreas y/o",
      "Automatización. Diseño y elaboración de las herramientas necesarias para el volcado automático de la información en",
      "Resultados. Presentación de la información en las plantillas oficiales y generación de informes a las áreas involucradas",
      "Reporte Green Dashboard",
      "T arget Operating Model (define quién realiza cada tarea en todo el proceso desde la originación hasta el reporte)",
      "Pilar III Reporting Regulatorio"
    ],
    "deliverables": []
  },
  "reporting-einf-2021-y-estrategia": {
    "challenge": "Elaboración del estado de información no financiera para la compañía, con el fin de dar respuesta a los contenidos exigidos por la Ley 11/2018, contribuyendo a medir , supervisar y gestionar el rendimiento de la compañía y su impacto en la sociedad. Alineamiento completo de la estrategia de sostenibilidad de la organización de acuerdo con los Objetivos del Desarrollo Sostenible.",
    "approach": [
      "Solicitud y recopilación de la información. Definición de fichas para recopilar la información, de manera que se agrupen",
      "Análisis de la información recopilada. Definición de la metodología, procedimientos, cálculos, etc, para garantizar la",
      "Redacción del estado de la información. Preparación del índice y redacción de los diferentes capítulos que componen el",
      "Análisis de contribución a los ODS. Ejercicio de alineación entre el reporte corporativo y las contribuciones a los ODS de",
      "Apoyo, resolución de gaps, y alineamiento con los ODS",
      "Estado de Información no Financiera 2021"
    ],
    "deliverables": []
  },
  "reporting-einf-2022-y-csrd": {
    "challenge": "Elaboración del estado de información no financiera para la compañía, con el fin de dar respuesta a los contenidos exigidos por la Ley 11/2018, contribuyendo a medir , supervisar y gestionar el rendimiento de la compañía y su impacto en la sociedad. Análisis de gaps existentes con CSRD para gestionar la evolución del reporting en la compañía.",
    "approach": [
      "Solicitud y recopilación de la información. Definición de fichas para recopilar la información, de manera que se agrupen",
      "Análisis de la información recopilada. Definición de la metodología, procedimientos, cálculos, etc, para garantizar la",
      "Redacción del informe. Preparación del índice y redacción de los diferentes capítulos que componen el estado de",
      "Análisis de contribución a los ODS. Ejercicio de alineación con los ODS de las Naciones Unidas por ámbito de actuación.",
      "Análisis de gaps de acuerdo a CSRD. Ejercicio de análisis de gaps de la información reportada con la nueva directiva de",
      "Documento de análisis de gaps de acuerdo a la nueva directiva de sostenibilidad 2022/2464 CSRD",
      "EINF 2022"
    ],
    "deliverables": []
  },
  "reporting-einf-2023-orientado-a-csrd": {
    "challenge": "Elaboración del estado de información no financiera para la compañía, con el fin de dar respuesta a los contenidos exigidos por la Ley 11/2018, contribuyendo a medir , supervisar y gestionar el rendimiento de la compañía y su impacto en la sociedad. Inclusión de los indicadores ESRS como la base de reporting en el capítulo de medioambiente.",
    "approach": [
      "Solicitud y recopilación de la información. Definición de fichas para recopilar la información, de manera que se agrupen",
      "Análisis de la información recopilada. Definición de la metodología, procedimientos, cálculos, etc, para garantizar la",
      "Redacción del informe. Preparación del índice y redacción de los diferentes capítulos que componen el estado de",
      "Índice de contenidos del EINF 2023",
      "Fichas de recogida de información - Ley 11/2018, GRI y ESRS E- 1",
      "Estado de Información No Financiera 2023"
    ],
    "deliverables": []
  },
  "reporting-taxonomia": {
    "challenge": "Evaluación del impacto de la Taxonomía para una compañía industrial del sector automovilístico dado que su actividad no es elegible, y realización de árboles de decisión de alineamiento para la actividad de manufactura de vehículos (aplicación por analogía).",
    "approach": [
      "Formación inicial de 4 horas de duración por videoconferencia con el objetivo de transmitir una noción sobre el",
      "Revisión. Análisis de requisitos legales que aplican a la empresa en cuanto a Taxonomía Financiera. Atención a los",
      "Clasificación de los activos. Categorización de los activos de la empresa según si pertenecen a actividades con",
      "Medición. Cálculo de indicadores (turnover , OPEX y CAPEX) de las actividades y desarrollo de informe que recoge la",
      "Guía metodológica. Desarrollo de una guía metodológica para empresas, recomendaciones y tendencias a futuro.",
      "Alineamiento de las actividades con Taxonomía",
      "Evaluación del impacto en una compañía del sector automovilístico",
      "Elaboración de una guía para empresas y recomendaciones a futuro"
    ],
    "deliverables": []
  },
  "reporting-elaboracion-ley-7-2021-y-tcfd": {
    "challenge": "Evaluación inicial del desempeño actual de la compañía para el establecimiento de la línea base para su identificación, diseño de un plan de acción 2024-2025 y generación del informe alineado con la Ley 7 /2021 e impartición de sesiones de formación para asegurar la transmisión de conocimientos así como la definición de plantillas de seguimiento.",
    "approach": [
      "Análisis de los requerimientos definidos en la Ley 7 /2021 de Cambio Climático y T ransición Energética y el Real Decreto",
      "Identificación de GAPs respecto a las recomendaciones del marco regulatorio y elaboración de un informe de resultados",
      "Definición y desarrollo de las líneas de acción en función de los marcos de referencia en cada uno de los ámbitos de",
      "Adaptar las recomendaciones del reglamento para realizar una monitorización continuada de su desempeño en materia",
      "Sesiones unilaterales con las áreas impactadas por el plan, con el propósito de desarrollar una comprensión de las",
      "Cuestionario de autoevaluación",
      "Informe de diagnóstico",
      "Plan de acción y seguimiento",
      "Informe alineado con Ley 7 /2021",
      "Plantilla para reporting"
    ],
    "deliverables": []
  },
  "reporting-einf-2022-2023": {
    "challenge": "Elaboración del primer EINF con el fin de dar respuesta a los contenidos exigidos por la Ley 11/2018, tomando como referencia el estándar de Global Reporting Initiative; análisis de gaps de información solicitada y elaboración del primer análisis de materialidad, a fin de conocer los asuntos más relevantes en cuanto a su impacto en el planeta y al impacto de los asuntos en el valor de la compañía.",
    "approach": [
      "Análisis de fuentes externas para el desarrollo de la materialidad: expectativas de inversores, TCFD, CSRD, Corporate",
      "Solicitud y recopilación de la información. Definición de fichas para recopilar la información, de manera que se agrupen",
      "Análisis de gaps, tomando como referencia la información preliminar recibida, con el objetivo de dar respuesta completa",
      "Análisis de la información recopilada y elaboración del informe. Definición de la metodología y cálculos de consolidación",
      "Análisis de materialidad",
      "Análisis GAP Ley 11/2018",
      "EINF 2023"
    ],
    "deliverables": []
  },
  "reporting-informe-de-sostenibilidad-csrd": {
    "challenge": "Elaboración completa de la memoria de sostenibilidad 2026 en alineamiento con los estándares ESRS establecidos por la Directiva Corporate Sustainability Reporting Directive (CSRD) de la Comisión Europea, incluyendo el reporte de Taxonomía UE, circunscrito en la misma normativa, y dando cumplimiento a la Ley 11/2018 sobre cambio climático.",
    "approach": [
      "Análisis de doble materialidad para la identificación de los aspectos relevantes en términos ESG, mediante el análisis de",
      "Análisis GAP de la memoria anterior con respecto a los estándares ESRS, que definen los requisitos de divulgación del",
      "Análisis de actividades elegibles y alineadas a los criterios de la Taxonomía UE para el reporte de los indicadores",
      "Elaboración de fichas de recogida de información de acuerdo a los requisitos cuantitativos y cualitativos definidos por los",
      "Elaboración y maquetación de la Memoria de Sostenibilidad.",
      "Análisis de materialidad",
      "Listado de DP a reportar y resultados del análisis GAP",
      "Análisis y reporte de la Taxonomía UE",
      "Informe de sostenibilidad 2026 maquetado y etiquetado"
    ],
    "deliverables": []
  },
  "reporting-analisis-de-materialidad-y-acompanamiento-esg": {
    "challenge": "Elaboración y posterior actualización del análisis de materialidad para identificar y priorizar los asuntos materiales para la organización en función de su relevancia para las partes interesadas internas y externas, así como la definición de una hoja de ruta integrada para la definición y cumplimiento de los objetivos estratégicos de la empresa.",
    "approach": [
      "Para identificar las cuestiones prioritarias para la compañía se atenderá a las siguientes recomendaciones: GRI, Dow",
      "Validación del resultado de la matriz de materialidad para asegurar que refleja adecuadamente las prioridades que son",
      "Presentación de las cuestiones identificadas como más relevantes a los stakeholders y a los expertos externos para",
      "Estudio de la elegibilidad de las actividades de la compañía para su reporte a la Taxonomía de la Unión Europea.",
      "Análisis de riesgos climáticos y sociales",
      "Análisis de materialidad",
      "Reporting: alineamiento con la taxonomía UE y EINF"
    ],
    "deliverables": []
  },
  "reporting-huella-de-carbono-y-ciclo-de-vida": {
    "challenge": "Estudio comparativo de emisiones de GEI asociadas a la producción, procesamiento y suministro de siete (7) cultivos diferentes desde diferentes puntos de distribución en República Dominicana y el mundo.",
    "approach": [
      "Estudio comparativo de emisiones de GEI asociadas a la producción, procesamiento y suministro de siete (7) cultivos",
      "Cálculo de emisiones utilizando Cool Farm T ool, determinando que el abastecimiento de productos desde el km 0",
      "Estudio realizado según las normas ISO14067 (huella de carbono del producto), ISO14040 e ISO14044 (Life Cycle",
      "Análisis de emisiones relacionadas con los cultivos.",
      "Cálculo de la huella de carbono"
    ],
    "deliverables": []
  },
  "reporting-analisis-de-doble-materialidad": {
    "challenge": "Elaboración y posterior actualización del análisis de materialidad para identificar y priorizar los asuntos materiales para la organización en función de su relevancia para las partes interesadas internas y externas, así como la definición de una hoja de ruta integrada para la definición y cumplimiento de los objetivos estratégicos de la empresa.\n\nmaterial",
    "approach": [
      "Para identificar las cuestiones prioritarias para la compañía se atenderá a las siguientes recomendaciones: GRI, Dow",
      "Validación del resultado de la matriz de materialidad para asegurar que refleja adecuadamente las prioridades que son",
      "Presentación de las cuestiones identificadas como más relevantes a los stakeholders y a los expertos externos para",
      "Estudio de la elegibilidad de las actividades de la compañía para su reporte a la Taxonomía de la Unión Europea.",
      "Matriz de doble materialidad alineada con los requirimientos de la CSRD y los estándares ESRS",
      "Informe de contexto y resultados del análisis de doble materialidad, incluyendo fichas específicas de cada asunto"
    ],
    "deliverables": []
  },
  "reporting-alineamiento-con-la-taxonomia": {
    "challenge": "Evaluación de alineamiento de las actividades elegibles de una compañía para su divulgación en el EINF de 2023 (respecto ejercicio 2022), habiendo priorizado cinco de las 17 actividades conforme a su materialidad financiera. identificando los requerimientos documentales para la contribución sustancial a los dos primeros objetivos climáticos, el cumplimiento de DNSH y la salvaguarda de las garantías mínimas sociales.",
    "approach": [
      "Revisión. Revisión del Reglamento de Taxonomía e identificación de los criterios de contribución sustancial, DNSH y",
      "Enfoque top-down. Identificación de soportes documentales necesarios para responder a todos los requerimientos",
      "Análisis. Revisión de los sistemas de gestión de información financiera y no financiera de la compañía.",
      "Enfoque Bottom-up. Composición de una muestra de las operaciones con el fin de identificar todos los soportes",
      "Cálculo de KPI´s. Cálculo de KPI exigibles en línea con los requerimientos del Reglamento de Taxonomía.",
      "Sesiones de trabajo y formativas sobre la evaluación inicial",
      "Árboles de decisión, cuestionarios y requerimientos sobre la metodología definida",
      "Informe de alineamiento",
      "Hoja de Ruta de la Taxonomía"
    ],
    "deliverables": []
  },
  "reporting-reporting-indices-esg": {
    "challenge": "Respuesta a requerimientos del CSA de S&P Global y apoyo en la elaboración del EINF . Acompañamiento integral durante la respuesta al Corporate Sustainability Assessment (CSA) a compañías de diversos sectores como la construcción, entidades bancarias o real estate, entre otros.",
    "approach": [
      "Preparación de los borradores correspondientes con la última versión de Corporate Sustainability Assessment (CSA)",
      "Cumplimentación de cada uno de los borradores en base a la documentación de dominio público de la entidad",
      "Solicitud de información por área para garantizar la completitud de las respuestas aportadas para cada una de las",
      "Coordinación del envío a los diferentes responsables por área de los capítulos correspondientes para la validación del",
      "Emisión de un informe de resultados y recomendaciones (tras la publicación de resultados por parte de S&P)",
      "Respuesta a DJSI",
      "Apoyo en la actualización del EINF"
    ],
    "deliverables": []
  },
  "reporting-cuantificacion-de-impacto-socioeconomico": {
    "challenge": "Diseño e implantación de un modelo de cuantificación del impacto socioeconómico para Grupo ILUNION, capaz de traducir su contribución social y económica a métricas homogéneas, trazables y monetizables. El proyecto debía dar respuesta a la complejidad derivada de la diversidad de líneas de negocio, la necesidad de evitar dobles contabilizaciones y la integración de información interna y fuentes externas para obtener resultados comparables y útiles para reporting y gestión.\n\nPendiente",
    "approach": [
      "Definición de un marco metodológico de impacto socioeconómico alineado con la lógica de impacto directo, indirecto e",
      "Diseño de un sistema de indicadores orientado a stakeholders clave —empleados, proveedores, clientes y",
      "Desarrollo de un motor de cálculo en Excel parametrizable por línea de negocio, producto, geografía y periodo,",
      "Integración de fuentes externas, proxies y coeficientes técnicos para la estimación del impacto en cadena de valor ,",
      "Generación de salidas consolidadas y desagregadas para reporting, análisis interno y soporte a la toma de decisiones,",
      "Motor de cuantificación y monetización de impacto socioeconómico",
      "Documento metodológico sobre el funcionamiento del motor de cálculo"
    ],
    "deliverables": []
  },
  "reporting-acompanamiento-reporte-csrd": {
    "challenge": "Acompañar a una compañía española cotizada en el proceso completo de preparación y adaptación para realizar su primer Informe de Sostenibilidad bajo CSRD para el año fiscal 2024, incluyendo análisis de doble materialidad, análisis GAP frente a ESRS y desarrollo de un “informe tipo” .",
    "approach": [
      "Identificación de los aspectos más relevantes para en términos de impacto en el medio ambiente y la sociedad, así como",
      "Selección de data points ESRS a divulgar en el Informe de Sostenibilidad de 2024 de acuerdo con el análisis de doble",
      "Elaboración de una propuesta detallada de índice y estructura para el Informe de Sostenibilidad 2024, con la tabla de",
      "Desarrollo de Equity Story ESG para transmitir el valor de la compañía en ESG.",
      "Análisis de materialidad",
      "Listado de DP a reportar y resultados del análisis GAP",
      "Esqueleto del Inf. de Sost. 2024",
      "Equity Story ESG 2024"
    ],
    "deliverables": []
  },
  "reporting-assessment-benchmarking": {
    "challenge": "Realización de un análisis exhaustivo de la compañía y de las expectativas de sus principales stakeholders, junto con un estudio de los insights encontrados para seleccionar indicadores clave que faciliten el correcto diseño de la estrategia de sostenibilidad de la empresa. Análisis comprensivo de la compañía y de su comportamiento en términos de sostenibilidad.",
    "approach": [
      "Revisión de los resultados y criterios utilizados por las distintas agencias de calificación ESG",
      "Estudio de las fuentes de información y de los principales actores mundiales",
      "Identificación de las mejores prácticas disponibles en los sectores en los que opera la organización",
      "Análisis de los criterios considerados para la elaboración de benchmarks europeos relacionados con el clima",
      "Revisión de los análisis de los proxy advisors y solicitors, así como de las cuestiones ESG más controvertidas",
      "Identificación de las principales contrapartes de la empresa.",
      "Análisis de referencia y brechas en términos de KPI para los sectores definidos"
    ],
    "deliverables": []
  },
  "reporting-riesgo-climatico-stress-test": {
    "challenge": "Dentro de los compromisos para alcanzar las emisiones cero en 2050 y los requerimientos regulatorios, se han generado ficheros dentro de los reportes regulatorios (REA) para dar respuesta al ejercicio de Stress T est Climático del BCE y aquellas FLAGs fallidas devueltas por el supervisor .\n\nllevado a cabo una: parametrización y ejecución de los modelos de PD y LGD de los países seleccionados para el ejercicio, incluyendo todas las dimensiones de los escenarios propuestos por el NGFS en Brasil, Portugal, España y Low Default Portfolio. solución desde el nodo analítico para asegurar la correcta generación de los templates oficiales de la EBA a través de Python. consolidación de los T emplates EBA con el objetivo de identificar y anticipar posibles excepciones que garanticen el correcto funcionamiento de los modelos.",
    "approach": [
      "Ejecución de Modelos en Scenario Analyzer para Stress T est Climático de Moody´s Scenario Analyzer para el que se ha",
      "Automatización de la generación de las Plantillas Oficiales mediante la participación en la implementación de una",
      "Soporte Usuario y realización de pruebas UA T s, así como la validación de la integridad del flujo completo del motor de"
    ],
    "deliverables": [
      "Resultados de los parámetros de PDs y LGDs acorde a los escenarios de Moody´s Scenario Analyzer",
      "Motor de consolidación programado en Python"
    ]
  },
  "reporting-integracion-esg-en-supply-chain": {
    "challenge": "Se necesita integrar factores ESG en su modelo de gestión de compras y relaciones con proveedores. El objetivo es establecer una metodología consolidada end-to-end para la integración de factores ESG en todas las etapas del modelo de gestión de compras.\n\n○ Análisis AS IS del modelo actual de compras de la entidad. ○ Análisis de regulación y benchmark de las mejores prácticas del sector . ○ Assessment de materialidad para identificar los aspectos materiales de ESG más relevantes para considerar en la posterior integración. ○ Action plan con diferentes actions levers para integrar los aspectos materiales en las diferentes fases del proceso de compras . ○ Entregables vinculados a cada una de las fases definidas por el modelo de compras con sus acciones correspondientes a ESG. ○ Definición de una metodología end-to-end de integración ESG.",
    "approach": [
      "Assessment inicial y definición:",
      "Integración ESG en el modelo de compras:",
      "Piloto ESG de la metodología propuesta",
      "Implementación en sistemas existentes y utilizados por SLB para el modelo de gestión de compras."
    ],
    "deliverables": [
      "Análisis de materialidad y heatmap",
      "ESG Risk assessment",
      "Cuestionarios ESG y metodología de scoring"
    ]
  },
  "esg-data-climate-risk-programme-ws5-data-and-mi": {
    "challenge": "El objetivo del programa es facilitar la correcta gestión de Riesgos financieros relacionados con el clima. Pretende cumplir con las directrices regulatorias del Reino Unido y la Unión Europea, incluyendo, pero no limitado a, las directrices de la PRA. El roadmap ha sido definido basándose en los pilares fundamentales y objetivos del Grupo.",
    "approach": [
      "Identificación de usuarios de Datos ESG en SLB.",
      "Recopilar las necesidades de Datos y MI de usuarios de SLB.",
      "Capturar todas las necesidades de Datos y MI del resto de workstreams del programa.",
      "Asegurar que las necesidades de SLB se incorporan en el Catálogo de datos de SCIB CDO.",
      "Asegurar que existen procesos BAU para capturar e implementar las necesidades futuras de Datos."
    ],
    "deliverables": [
      "Lista de usuarios de Datos",
      "Inventario de necesidades de Datos de Riesgo climático de áreas de SLB",
      "Inventario de necesidades de datos generado por SCIB CDO",
      "Procesos BAU para gestión de necesidades de Datos"
    ]
  },
  "climate-risk-management-climate-risk-programme-ws4-compliance-legal": {
    "challenge": "Revisar , actualizar e implementar cambios en el SLB Compliance Framework. Revisar y actualizar la definición de “Legal Risk” incluyendo las consideraciones de riesgo climático. Impartir formación de ESG a todo SLB dentro del curso anual de “Conduct Risk” .\n\n○ Revisar el marco de cumplimiento de la SLB (incluyendo políticas, procedimientos, métricas y controles) para determinar las actualizaciones necesarias de riesgo climático. ○ Identificar las brechas en el marco de cumplimiento de la SLB y acordar plan de acción para remediarlo con los responsables de cada línea. ○ Implementar los cambios para cumplir con los requerimientos de riesgo climático. ○ Desarrollar un curso de formación de riesgo climatico e impartirlo en la SLB. ○ Revisar y actualizar la definición de “Legal Risk” considerando riesgo climático.",
    "approach": [
      "Cumplimiento, Conducta y Riesgo Reputacional",
      "Legal"
    ],
    "deliverables": [
      "Mandato SLB para la integración de riesgos climáticos",
      "Formación en Compliance",
      "Definición de procesos de clasificación y trazabilidad SLB."
    ]
  },
  "frameworks-marisa-cib-bbva": {
    "challenge": "Adaptación y reestructuración del Estándar de Financiación de Actividades Sostenibles de BBVA CIB para su correcta interpretación y procesamiento por el modelo de Inteligencia Artificial “Marisa” . El objetivo es normalizar los datos y enriquecer la información para superar las inconsistencias de formato existentes, asegurando así la correcta interpretación de las reglas y criterios para la clasificación automática de operaciones y la resolución de consultas.\n\ninformación y heterogeneidad de formatos en el Estándar de Financiación Sostenible. Esta fase inicial permitió mapear las deficiencias clave que impedían un procesamiento automatizado y eficaz por parte de la Inteligencia Artificial. interpretable por la IA. Se definieron plantillas y reglas estructurales comunes para todo el documento, eliminando ambigüedades y asegurando que el modelo de IA procesa la información de manera consistente y sin errores. modelo de IA para su mejor funcionamiento.",
    "approach": [
      "Diagnóstico y análisis de la documentación existente con el objetivo de identificar las inconsistencias, lagunas de",
      "Estandarización y reestructuración de contenido para crear un formato unificado y coherente que fuese fácilmente",
      "Enriquecimiento del documento, complementando la información existente con los datos específicos requeridos por el"
    ],
    "deliverables": [
      "Estándar optimizado para su procesamiento por la IA",
      "Aumento de la fiabilidad de las respuestas de la IA"
    ]
  },
  "climate-risk-management-pacta": {
    "challenge": "Desarrollo de un motor de cálculo para generar KPIs a nivel cliente y cartera, orientados a medir el alineamiento climático con los escenarios Net Zero 2050. Estos indicadores permiten a los analistas evaluar la distancia respecto a los objetivos establecidos e identificar qué clientes contribuyen positiva o negativamente al desempeño climático agregado de la cartera.",
    "approach": [],
    "deliverables": [
      "Documentos con metodologías adaptadas al entorno BBVA",
      "Benchmarking de mejores prácticas",
      "Documentos en respuesta a la auditoría interna.",
      "Análisis sectorial de las mejores prácticas disponibles e implementación de la metodología PACT A adaptada a las particularidades de la cartera de la entidad.",
      "Evaluación del portfolio orientada a segmentación de exposición en base a criterios sectoriales e identificación de posibles outliers.",
      "Coordinación y planificación de equipos internos implicados en el proceso de implementación de la metodología.",
      "Gestión de proveedores de datos externos, y planificación preventiva en base a actualizaciones periódicas aplicadas por los mismos.",
      "Benchmarking sectorial de mejores prácticas disponibles.",
      "Soporte técnico en la respuesta a los procesos de auditoría interna."
    ]
  },
  "esg-data-inteligencia-artificial-generativa": {
    "challenge": "Mejorar la obtención de información de sostenibilidad de clientes de la entidad financiera, aplicando soluciones tecnológicas innovadoras para obtener datos de fuentes públicas como Science Based T argets Initiative (SBTi), Transition Pathway Initiative (TPI) y memorias de sostenibilidad de las empresas, con el objetivo de brindar información relevante a múltiples stakeholders del banco.\n\nTPI usando web scraping.",
    "approach": [
      "Extracción automatizada de datos sobre objetivos de descarbonización y planes de transición de clientes desde SBTi y",
      "Aplicación de IA (OCR, NLP) para extraer datos de métricas GRI de memorias de sostenibilidad.",
      "Uso de grafos para inferir relaciones de sostenibilidad entre empresas.",
      "Automatización de procesos con Docker y A WS para generar repositorios de datos actualizados."
    ],
    "deliverables": [
      "Extracción automática de 24 campos de datos de SBTi y 57 de TPI para 7 - 10 compañías",
      "Informe con Respuestas a 80 preguntas sobre ESG de memorias de sostenibilidad con 75-85% de acierto",
      "Documentación complementaria sobre Prompts y metodologías aplicadas"
    ]
  },
  "climate-risk-management-sistema-integrado-riesgos-climaticos-cris": {
    "challenge": "Featuring con BlackRock: implementación de Aladdin Foresight orientada a la gestión del riesgo climático de transición sobre carteras de inversión y de crédito (valoraciones y parámetros ajustados al clima). Atender las necesidades de las instituciones financieras y los inversores de cuantificar el riesgo climático en sus carteras a medida que se acelera la transición global hacia un modelo de emisiones netas cero. A través del suministro de valoraciones y parámetros de riesgo ajustados al clima será posible analizar el riesgo y las oportunidades climáticas, así como cuantificar el impacto de los cambios en políticas, tecnología y suministro de energía en inversiones.",
    "approach": [
      "Integración del stack BlackRock Aladdin Foresight con el modelo de datos del cliente y clases de activo (inversión y crédito) para escenarios de transición.",
      "Parametría y controles de calidad de datos de entrada a los modelos de riesgo físico y de transición; PMO con riesgos y negocio en primera ejecución."
    ],
    "deliverables": [
      "Implementación de una herramienta destinada a cuantificar los impactos financieros del riesgo climático en la cartera.",
      "Definición funcional de casos de uso vinculados a la herramienta",
      "El asesoramiento y la PMO trabajan con los diferentes equipos involucrados en la primera ejecución de los modelos de Riesgo Físico y de T ransición, desde la extracción de información del modelo único de datos del cliente, hasta el análisis de los resultados proporcionados por la herramienta.",
      "Preparación de insumos relacionados con la ejecución de cada modelo por clase de activo y sector , considerando el modelado de los datos, controles de calidad de los datos y otros flujos de trabajo relacionados con la preparación y completitud de los datos.",
      "Diseño de la capa de explotación soportada en un aplicativo de inteligencia de negocios, así como almacenamiento de la información dentro del modelo único de datos del cliente.",
      "Definición de los casos de uso relacionados con la práctica de gestión de riesgos del cliente, considerando la elaboración de materiales que sirvan de referencia para los responsables del área de práctica y el trazado de métricas relevantes ajustadas al clima."
    ]
  },
  "portfolio-alignment-what-if-scenario-analysis-pa-wif": {
    "challenge": "Desarrollo de una solución estratégica en el entorno de la entidad financiera con el objetivo de medir el impacto marginal de nuevas operaciones a través de PACT A. Esta calculadora permite a los banqueros realizar simulaciones de los impactos en Portfolio Alignment de las oportunidades registradas, con el objetivo de ser revisadas en los comités locales y globales para su aprobación.",
    "approach": [],
    "deliverables": [
      "Diseños funcionales de la calculadora",
      "Formación a los usuarios por geografías y producto",
      "Planes sectoriales para los sectores con objetivos definidos",
      "Reuniones con los responsables sectoriales y los comités de negocio (locales y globales) para conocer las necesidades en términos de Portfolio Alignment.",
      "Definición de los requerimientos funcionales de la calculadora en términos de desarrollo, funcionalidades, diseño, arquitectura de datos y seguridad.",
      "Diseño del flujo de la simulación, desde su apertura por parte del banquero hasta la revisión por parte del comité y su finalización con la entrada en sistemas.",
      "Asesoramiento en el diseño de planes sectoriales por cada uno de los sectores que se han definido objetivos para conocer la exposición en términos económicos (commitment) y en términos ambientales (intensidad o emisiones absolutas).",
      "T areas de formación a los usuarios de la herramienta, por cada una de las geografías y los distintos áreas de CIB."
    ]
  },
  "climate-risk-integration-tri-htr-generic": {
    "challenge": "Implementación de un modelo de evaluación del riesgo de transición que clasifica a las contrapartes según su exposición y preparación frente al riesgo de transición climático. El análisis debía permitir normalizar resultados entre actividades, identificar outliers y detectar oportunidades comerciales individualizadas, ofreciendo una visión homogénea y estratégica del posicionamiento climático de cada compañía.",
    "approach": [],
    "deliverables": [
      "Desarrollo del cálculo sectorizado y normalizado",
      "Diseños funcionales de la calculadora y almacenamiento en BBDD",
      "Comparación entre compañías",
      "Segmentación de actividades con el objetivo de estructurar adecuadamente la información por tipo de exposición al riesgo de transición. Esta segmentación permitió trabajar con clusters homogéneos de compañías, facilitando el análisis comparativo y la identificación de patrones de riesgo.",
      "Identificación de KPIs relevantes para cada grupo de compañías, seleccionados en función de su actividad, ubicación geográfica y grado de exposición al riesgo climático. Homogeneizando los riesgos comunes entre compañías, integrando tanto la dimensión sectorial como la geográfica. Este enfoque buscó ofrecer una visión robusta y comparable de la exposición de cada compañía, minimizando sesgos por tamaño, región o actividad.",
      "Normalización y tratamiento de resultados asegurando la trazabilidad completa de los indicadores utilizados. Focalizados en la detección de outliers y oportunidades de mejora. Esto permitió ofrecer recomendaciones específicas por compañía y a nivel agregado, facilitando la toma de decisiones estratégicas por parte del cliente."
    ]
  },
  "climate-risk-integration-analytics-c-e-risks": {
    "challenge": "Integración de factores de riesgo climático - transición y físico - en la gestión de riesgo de banco y el cálculo del impacto de estos factores sobre riesgos financieros - crédito, mercado, operacional, etc - obteniendo provisiones y requerimientos de capital económico y regulatorio afectados por riesgo climático.",
    "approach": [
      "Estudio de la disponibilidad de información por parte de la entidad acerca de sus carteras y selección de los escenarios",
      "Estudio de la materialidad de los riesgos a impactar - crédito, mercado, operacional, liquidez, etc. - y los componentes de",
      "Desarrollo de modelos de impacto en función a la información disponible, pudiendo ser modelos top-down - en base a",
      "Integración del modelo de impacto sobre los modelos de riesgos empleados por el banco.",
      "Desarrollo de cálculos preliminares fuera de motores, así como testeos y documentación de modelos. Acompañamiento",
      "Implementación de los modelos desarrollados en los sistemas y motores de la entidad."
    ],
    "deliverables": [
      "Desarrollo metodológico de los modelos empleados",
      "Implementación e integración en los sistemas y motores de la entidad"
    ]
  },
  "esg-data-repositorio-esg-cliente-toolkit": {
    "challenge": "La iniciativa busca construir una herramienta para banqueros, analistas, riesgos y países para poder visualizar y gestionar de forma centralizada los datos de sostenibilidad de clientes. El objetivo es que todos los datos de Sostenibilidad estén en Datio - plataforma propia del banco en colaboración con Stratio en donde se analizan y gestionan los datos del sector bancario - a largo plazo, bajo Modelo Global.",
    "approach": [
      "Digitalización del conocimiento y la estandarización de los datos ESG y los procesos clave automatizando y",
      "Definición de reglas de calidad sobre información climática disponible en base de datos dirigidos a garantizar la solidez",
      "Definición funcional de las funcionalidades de la herramienta con el fin de acomodar las necesidades de diferentes",
      "Convertirse en la plataforma de información de referencia de CIB y Risk Holding para la información de los clientes de"
    ],
    "deliverables": [
      "Desarrollo de soluciones de arquitectura",
      "Modelo de gobierno del dato",
      "T ablón local con datos de sostenibilidad",
      "Alimentación de Toolkit (Salesforce) con la información centralizada"
    ]
  },
  "marcaje-clasificador-de-operaciones": {
    "challenge": "Desde el área de T ecnología & Operaciones de la entidad financiera, se busca crear una herramienta simple, flexible y ágil que dé soporte en la admisión de nuevas operaciones a las diferentes Geografías del Banco. Este marcaje de operaciones como sostenibles, debe cumplir con los requerimientos internos de la entidad, los criterios de la Taxonomía EU y demás regulaciones.",
    "approach": [
      "Análisis de la Taxonomía aplicable a las diferentes geografías donde el banco desarrolla algún tipo de actividad.",
      "Desarrollo de una taxonomía interna del grupo aplicable a todas las filiales.",
      "Definición de los requerimientos funcionales necesarios para el desarrollo de la herramienta.",
      "Pruebas y desarrollos en los diferentes entornos definidos de cara a detectar mejoras continuas en la herramienta.",
      "Redacción de guías de usuario con el objetivo de facilitar el entendimiento de los requerimientos a los equipos más",
      "Elaboración de manuales de usuario de cara a formar a los banqueros de las diferentes geografías."
    ],
    "deliverables": [
      "Excel de Taxonomía por país en donde se implantará la herramienta",
      "Excel de la taxonomía global del banco (diferentes niveles de destino de los fondos, métricas, evidencias y aspectos técnicos de la taxonomía de la UE",
      "DDRs: guías de usuario de cara a mejorar la implantación de requerimientos por parte del equipo de tecnología de la entidad"
    ]
  },
  "reporting-impacto-socioeconomico-y-ambiental": {
    "challenge": "Elaborar un estudio de impacto socioeconómico y ambiental para una compañía del sector retail. Para ello, se evaluó su plan de expansión para el período 2021-2025 y, a través de diversas metodologías (Input-Output, externalidades, sistemas SIG, etc.) se obtuvo su contribución al PIB español, su generación de empleo directa e indirecta, su impacto ambiental neto, entre otros.",
    "approach": [
      "Entendimiento del ‘Plan de Expansión 2021-2025’ y otra información interna, además de la solicitud de documentación",
      "Selección de KPIs a estudiar y reportar , y pasos a seguir junto con las conclusiones del análisis realizado.",
      "Medición del impacto socioeconómico y ambiental en todos los niveles a través de la metodología input-output para la",
      "Utilización de tecnología SIG para análisis multivariante territorial y análisis estadísticos para los KPI definidos en la fase",
      "Presentación de la metodología y los resultados obtenidos. Revisión y consenso con IKEA, reuniones adicionales de"
    ],
    "deliverables": [
      "Listado de indicadores",
      "Fichas de recogida de información",
      "Resumen ejecutivo",
      "Informe de impacto"
    ]
  },
  "frameworks-formacion-esg": {
    "challenge": "Formación ESG con el fin de aportar a la comisión una base sólida de conocimientos que les facilite la comprensión, impacto, implicaciones y oportunidades de la integración de los criterios ESG y evaluación de las mejores prácticas del mercado en esta materia.",
    "approach": [
      "Proporcionar los conocimientos básicos que permitan a la entidad integrar los criterios ESG, así como establecer las",
      "Como directriz para la sesión, el esquema a seguir es el siguiente:"
    ],
    "deliverables": [
      "Material formativo de apoyo a la sesión",
      "Sesión formativa de conocimientos ESG"
    ]
  },
  "reporting-evaluacion-de-la-cadena-de-suministro": {
    "challenge": "Creación de un marco de colaboración público-privada donde las compañías del sector privado, junto con el gobierno vasco, generen un ecosistema que fomente la ejecución de proyectos de ecodiseño innovador transferible al tejido industrial vasco.",
    "approach": [
      "Elaboración del estado del arte en materia de esquemas de evaluación de la cadena de suministro en el ámbito de la",
      "Mapeo de los esquemas de evaluación ESG;",
      "Análisis individual de cada esquema previamente mapeado;",
      "Comparación integral de los esquemas seleccionados;",
      "Identificación de los elementos que pueden ser incorporados en un sistema de evaluación de PYMEs vascas;",
      "Planteamiento de un sistema de evaluación para PYMEs avalado por el Gob. vasco."
    ],
    "deliverables": [
      "Identificación de los principales esquemas de evaluación ESG especializados en la cadena de producción",
      "Informe comparativo de los diferentes esquemas de evaluación comercial",
      "Propuesta para un modelo de evaluación propio para el gobierno vasco"
    ]
  },
  "frameworks-formacion-esg-a-la-comision": {
    "challenge": "Formación ESG con el fin de aportar a la comisión una base sólida de conocimientos que les permita comprender el panorama global en torno a la sostenibilidad y los factores ESG. Este aprendizaje les dará las herramientas necesarias para identificar y afrontar los desafíos que enfrentan las entidades financieras en este ámbito.",
    "approach": [
      "Proporcionar los conocimientos básicos que permitan entender el contexto global ESG y los impactos a los que las",
      "Como directriz para la sesión, el esquema a seguir es el siguiente:"
    ],
    "deliverables": [
      "Material formativo de apoyo de la sesión",
      "Sesión formativa de conocimientos ESG"
    ]
  },
  "reporting-preparedness-review-para-la-certificacion-iso-14001": {
    "challenge": "Desde el departamento responsable de la gestión ambiental de NWorld solicitan soporte al equipo especializado de la firma de cara a la obtención de la ISO 14.001. Establecer un sistema de gestión ambiental (SGA) eficaz y sostenible para mejorar el desempeño ambiental, reducir el impacto ambiental negativo de las actividades, productos y servicios, así como cumplir con las leyes y regulaciones ambientales aplicables.",
    "approach": [
      "Identificar y evaluar los aspectos ambientales: La organización debe identificar los aspectos ambientales relevantes en",
      "Establecer objetivos y metas: Una vez identificados los aspectos ambientales, la organización debe establecer objetivos y",
      "Desarrollar un plan de acción: La organización debe desarrollar un plan de acción para lograr sus objetivos y metas",
      "Implementar y operar el sistema: Implementación y apoyo en la operativa del sistema de gestión ambiental (SGA) para",
      "Realizar una revisión del sistema: Revisión del SGA para evaluar su efectividad y realizar las mejoras necesarias.",
      "Preparar para la auditoría: Revisión detallada de los procesos, procedimientos y registros del SGA antes de comenzar el"
    ],
    "deliverables": [
      "Cuadro de mando de indicadores ambientales de la compañía",
      "Hoja de ruta para la mejora continua en la gestión ambiental y la reducción de emisiones de GEI",
      "Apoyo durante la auditoría conducida por un tercero independiente"
    ]
  },
  "climate-risk-management-solucion-de-parametria-water": {
    "challenge": "En el año 2020 la Compañía de Saneamiento Básico del Estado de São Paulo (Sabesp) apostó por el futuro de su sociedad incorporando Elliot Water a su gestión. Implementación y mantenimiento de soluciones integradas de automatización, telemetría y análisis de datos, así como la comunicación de los mismos, para mejorar la gestión comercial, operativa y de pérdidas de la unidad de negocio.",
    "approach": [
      "Diseño de una solución para el análisis del ciclo integral del agua (abastecimiento, saneamiento y depuración de aguas",
      "Instalación de convertidores para la transmisión de datos vía GPRS desde la recolección de agua cruda",
      "Servicios de escaneo y automatización del proceso de gestión de cuentas con energía eléctrica, considerando la",
      "Diseño e implantación de un sistema de machine learning para el mantenimiento predictivo aplicado a activos en las"
    ],
    "deliverables": [
      "Solución llave en mano para la gestión en real-time de diferentes variables vinculadas a la gestión del agua",
      "Apoyo técnico y funcional a los responsables del uso de la solución"
    ]
  },
  "climate-risk-management-solucion-de-parametria-energy": {
    "challenge": "Solarig se planteó la integración de la información relacionada con el monitoreo de sus instalaciones fotovoltaicas en una única solución, con el fin de obtener una mejor comprensión, control y visibilidad de los parques que gestiona. Implantar una solución software para incorporar diferentes sistemas de monitorización en un sistema global.",
    "approach": [
      "Integrar en la plataforma de una compañía de producción de energía los datos disponibles en la plataforma de",
      "Integrar en dicha plataforma los datos disponibles en la plataforma de ISOTROL con el fin de que los usuarios tengan una",
      "Integración de ARDEXA en la plataforma de Solarig permite a los usuarios monitorear y administrar los dispositivos Io T",
      "Fase de testing para garantizar que los datos se integren sin problemas en la plataforma de Solarig y que se puedan"
    ],
    "deliverables": [
      "Cuadro de mando de indicadores ambientales de la compañía",
      "Hoja de ruta para la mejora continua en la gestión ambiental y la reducción de emisiones de GEI",
      "Apoyo durante la auditoría conducida por un tercero independiente"
    ]
  },
  "net-zero-estudio-de-la-huella-de-carbono": {
    "challenge": "Apoyo a una relevante asociación sectorial en la identificación de claves para la mejora continua de sus operaciones en materia climática. Elaboración de un estudio referente al cálculo de la huella de carbono de la producción de gas natural en diferentes emplazamientos geográficos, y composición de un cuadro de mando orientado al seguimiento de los progresos en cada KPI.",
    "approach": [
      "Identificación de los procesos de producción en base a su localización geográfica y estudio de las alternativas",
      "Cuantificación del impacto en términos de Huella de carbono de cada una de las opciones planteadas.",
      "Justificación del beneficio asociado a la producción nacional frente a las alternativas ofrecidas.",
      "Elaboración del informe de conclusiones relacionado con el estudio realizado, considerando las recomendaciones"
    ],
    "deliverables": [
      "Cuadro de mando de indicadores ambientales de la compañía para el correcto seguimiento",
      "Hoja de ruta para la mejora continua en la gestión ambiental y la reducción de emisiones de GEI",
      "Apoyo durante la auditoría conducida por un tercero independiente"
    ]
  },
  "esg-data-captura-de-metricas-esg": {
    "challenge": "A partir de información de sostenibilidad obtenida aplicar LLMs para facilitar la implantación de procesos de inteligencia comercial con fuerte expertise / foco en sostenibilidad.",
    "approach": [
      "Análisis e identificación de los potenciales usos que se podría dar a los datos junto con el área de sostenibilidad para",
      "Uso de librerías open source de IA (OCR T esseract y LP) y ChatGPT para extraer datos vinculados a métricas GRI de las",
      "Proceso de validación y confirmación de utilidad de los resultados tanto a nivel funcional de contenido y datos ESG y a",
      "Uso de Docker y A WS para programar la ejecución automatizada de la extracción de los datos y generación de un",
      "Diseño de un chatbot orientado a garantizar la autonomía de banqueros en el proceso de obtención de información"
    ],
    "deliverables": [
      "Prueba de concepto vinculada con motor IA de captura de datos",
      "Chatbot basado en LLM para banqueros",
      "Manual de usuario relacionado con solución"
    ]
  },
  "marcaje-marcaje-y-estrategia-de-seleccion": {
    "challenge": "Realizar una metodología de marcaje integral para clasificar las operaciones que cumplan con los factores ESG definidos en el sistema de clasificación de finanzas sostenibles interno de una entidad financiera, además de que puedan estar alineados con la Taxonomía Europea.",
    "approach": [
      "Assessment inicial y overview de la situación de Operaciones en Stock.",
      "Análisis de la regulación y benchmark de las prácticas del sector en términos de certificados necesarios, evidencias y",
      "Bajada del análisis a las territoriales para la recopilación de evidencias.",
      "Formación de equipos territoriales y middle office para el marcaje de operaciones.",
      "Integración del análisis en el nuevo circuito de marcaje para un aporte de evidencias en origen, con la coordinación de los",
      "Definición de una metodología de clasificación de productos AGRO.",
      "Implementación de modelos de marcaje desarrollados conjuntamente con el equipo de estrategia del dato, para la"
    ],
    "deliverables": [
      "Marcaje operaciones AGRO como verdes",
      "Monitoreo y recopilación de evidencias",
      "Clasificación interna"
    ]
  },
  "frameworks-implementacion-de-framework-de-sostenibilidad": {
    "challenge": "La entidad financiera ha creado un sistema donde categorizar según directrices y principios internacionales del sector las distintas operaciones. Este sistema define normas de elegibilidad para dos categorías de producto y servicios financieros.",
    "approach": [
      "Identificación de Financing Category y Use Of Proceeds para determinar la sostenibilidad de una transacción.",
      "Monitorización de las transacciones sostenibles de la entidad financiera a nivel global y por geografía desde que se",
      "Distintos procesos de aprobación por diferentes stakeholders para determinar si el deal es finalmente sostenible.",
      "Integración de sistemas con el objetivo de obtener un proceso automático y unificado para todo tipo de productos y"
    ],
    "deliverables": [
      "Elaboración de una metodología sobre los productos y servicios financieros sostenibles",
      "Monitorizar las transacciones sostenibles",
      "Aprobación por diferentes stakeholders del deal sostenible"
    ]
  },
  "esg-data-transformacion-digital": {
    "challenge": "Apoyo al Director de Operaciones en el área de Organización y Gestión de proyectos para la coordinación de programas del ámbito estratégico y regulatorio.",
    "approach": [
      "El apoyo en este ámbito se estructura en varias ramas: implementación de herramientas AML, CFT y de IT Governance,",
      "Con el fin de conseguir dichos objetivos, desde NWorld llevamos a cabo la gestión integral de iniciativas y programas",
      "La definición de planes estratégicos de cada iniciativa para cumplimiento de requerimientos y alineamiento con",
      "Modelo de gobierno y comunicación con la elaboración de matriz RACI y comités periódicos, incluyendo reporte a",
      "La gestión económica: Seguimiento económico, análisis de costes y ahorros y la elaboración de herramienta para"
    ],
    "deliverables": [
      "Planes alineados con estrategia del grupo",
      "Gestión de riesgos",
      "Coordinación y comunicación eficaz entre áreas.",
      "Cumplimiento estándar de calidad y metodolodía de gestión de grupo y PMP"
    ]
  },
  "frameworks-agile-y-gestion-del-cambio": {
    "challenge": "El objetivo de la colaboración es el acompañamiento en la definición e implantación del plan de transformación a través metodologías ágiles que permitan optimizar el desarrollo de producto orientado a cliente.",
    "approach": [
      "La colaboración está basada en la definición del plan de transformación de la entidad basado en 3 grandes bloques:",
      "Estructuras organizativas: definición de las nuevas estructuras (T ribus) incorporando a equipos de tecnología, negocio y",
      "Priorización por impacto: definición e implantación del proceso de asignación presupuestaria QBR (Quarterly Business",
      "Acompañamiento y puesta en marcha de la metodología agile en los diferentes squads y su escalado dentro de la",
      "T alleres de diseño de producto usando Design thinking.",
      "Elaboración plan de comunicación de la transformación y plan de gestión del cambio levantando las principales barreras"
    ],
    "deliverables": [
      "Implantación de metodologías ágiles",
      "Diseño de roadmaps y diseño de producto",
      "Implantación QBRs y OKRs",
      "Plan de comunicación"
    ]
  },
  "frameworks-consultoria-de-procesos": {
    "challenge": "La entidad tiene un plan agresivo para extender su presencia geográfica de manera internacional, dentro del programa de registro como Security Based Swap Dealer se requiere la definición de la solución y flujo operativo del Bono Forward (entregable y no entregable).",
    "approach": [
      "Nfq tuvo un papel relevante en la definición de la operativa del bono forward realizando las siguientes actividades:",
      "Análisis y requerimientos del negocio.",
      "Modelo operativo, matrices de organización, funciones y roles, e identificación de sistemas.",
      "Definición del workflow para una solución táctica y estratégica.",
      "Elaboración de business case (costes vs KPIs).",
      "Validación de AS-IS y TO-BE con los stakeholders.",
      "Elaboración de backlog de procedimientos y desarrollos asociados."
    ],
    "deliverables": [
      "Modelo operativo para solución táctica",
      "Modelo operativo para solución táctica",
      "Implementación de workflow y activación de KPIs",
      "Seguimiento y control"
    ]
  },
  "frameworks-pmo-y-oficina-digital": {
    "challenge": "Soporte a una entidad bancaria en su área de T&O GCB para la definición y coordinación del Master Plan dedicado al área de Riesgos de Mercado (RDA & RRF) con el objetivo de cumplir con los plazos definidos por el regulador .",
    "approach": [
      "En conjunto con el cliente se realizó el levantamiento de requerimientos y las claves de éxito para cada uno, haciendo foco a los",
      "Definición del Plan de Cumplimiento de RDA & RFB (BCBs 239) junto a T&O GCB y el departamento de Riesgo de",
      "Coordinación de su implementación en todas las unidades del grupo, siendo un trabajo exhaustiva orientado a"
    ],
    "deliverables": [
      "Planes alineados con estrategia de negocio con +50 iniciativas",
      "Gestión de información para mejoras, riesgos y autogestión de activos",
      "Coordinación y comunicación eficaz entre áreas.",
      "Cumplimiento estándar de calidad y metodología de gestión de grupo y PMP"
    ]
  },
  "reporting-gestion-de-residuos": {
    "challenge": "Proyecto para la obtención de datos de composición de residuos para rechazo en la separación de envases de una planta dedicada a la logística de residuos de la empresa minorista. Clasificación de las fracciones de envases para su separación en aquellas características determinadas por el cliente, por tipología de materiales y distinción de plásticos con el objetivo de identificar áreas de mejora y evaluación de los procesos de la planta.",
    "approach": [
      "Clasificación y separación de los diferentes tipos de materiales, residuos y plásticos. Inspección y selección manual de",
      "Separación de las diferentes fracciones de rechazo según los diferentes tipos de plásticos, así como otros materiales para",
      "Seguimiento de protocolos y regulaciones que aseguren la correcta gestión de los residuos y respeto al medio ambiente.",
      "Adaptación del trabajo según demanda del cliente, implicando una gestión flexible y preparación para responder con",
      "Monitoreo y evaluación de procesos a lo largo de los cuatro años del proyecto que permita evaluar la eficiencia del triaje,"
    ],
    "deliverables": [
      "Informe de caracterizaciones mensuales con reportaje fotográfico e informes de por muestra realizada (pdf y xls)",
      "Análisis estadístico anual de fracciones en conjunto, y distribución porcentual anual por punto de control."
    ]
  },
  "reporting-alineamiento-con-tcfd": {
    "challenge": "Proyecto de análisis de alineamiento ambiental de terceras partes para la industria de la investigación científica y la educación en materiales y tecnologías de nanoescala. Análisis de tercera parte sobre el alineamiento de los Estudios de Impacto Ambiental de infraestructuras del sector con los requerimientos internacionales de Principios de Ecuador según TFCD en materia de riesgos climáticos (mitigación y adaptación).",
    "approach": [
      "Análisis de estudios de impacto ambiental para identificar áreas de mejora en relación con los riesgos climáticos.",
      "Establecimiento de criterios específicos basados en Principios de Ecuador según TCFD para evaluar la conformidad con",
      "Ejecución de auditorías para determinar la conformidad y proporcionar recomendaciones concretas.",
      "Establecimiento de un sistema de seguimiento para garantizar el cumplimiento de estándares de mitigación y"
    ],
    "deliverables": [
      "Informe de evaluación de alineamiento (visión completa de los riesgos climáticos identificados y las medidas recomendadas para su mitigación y adaptación)",
      "Manual de Cumplimiento Climático (pautas y criterios específicos de los Principios de Ecuador según TCFD y estándares internacionales)"
    ]
  },
  "climate-risk-management-riesgos-ambientales": {
    "challenge": "Análisis cuantitativo de Riesgos Ambientales y cálculo de la garantía financiera para la industria agroalimentaria. Se trata de cubrir posibles impactos ambientales adversos, asegurando así la protección del medio ambiente y el cumplimiento de las regulaciones ambientales vigentes.",
    "approach": [
      "Análisis exhaustivo de las operaciones de la industria agroalimentaria para identificar todos los posibles riesgos",
      "Evaluación cuantitativa para determinar la probabilidad y las posibles consecuencias de cada riesgo mediante la",
      "Cálculo de la cantidad de fondos necesarios para cubrir los costos asociados con la mitigación y la reparación de daños",
      "Desarrollo de estrategias de mitigación con base en la identificación y evaluación de riesgos, se proponen estrategias y"
    ],
    "deliverables": [
      "Informe integral de Riesgos Ambientales (resultados de todas las etapas del proyecto)",
      "Plan de Gestión Ambiental (acciones específicas a tomar en relación con los riesgos ambientales)"
    ]
  },
  "net-zero-alquid-net-zero": {
    "challenge":
      "Las gestoras necesitan una fuente única de intensidades y emisiones por ISIN y cartera, con linaje defendible y sin cierres manuales en paralelo.",
    "approach": [
      "Cálculo y linaje desde fuentes hasta vista de cartera y benchmark.",
      "Proyección bajo escenarios de referencia y alineación con política de inversión.",
    ],
    "deliverables": [
      "Definiciones y perimetraje alineados entre unidades",
      "Base única para reporting climático y análisis de cartera",
    ],
  },
  "esg-data-gdo-esg-assessment": {
    "challenge":
      "Generación de cuestionarios a contrapartes para la recopilación de datos ESG e integración en procesos de admisión y reporting.",
    "approach": [
      "Diseño de bloques temáticos ESG y personalización por sector y tipología de contraparte.",
      "Evaluación de calidad y completitud de respuestas para consumo en riesgo y cartera.",
    ],
    "deliverables": [
      "Definición de cuestionarios por bloque temático",
      "Criterios de calidad de dato y trazabilidad a maestros",
    ],
  },
  "esg-data-gdo-asset-repository": {
    "challenge":
      "Definición de un repositorio centralizado de información ESG a nivel activo para consumo transversal en la entidad.",
    "approach": [
      "Gobierno del dato y hoja de ruta de implementación.",
      "Requerimientos funcionales y modelo de integración con sistemas de origen.",
    ],
    "deliverables": [
      "Especificación funcional del repositorio",
      "Diseño de gobierno y flujos de actualización",
    ],
  },
  "marcaje-helena-vdc-sostenibilidad-dentro-de-la-plataforma": {
    "challenge":
      "La plataforma de inversión debe integrar sostenibilidad en el mismo hilo operativo que posición, producto y reporting.",
    "approach": [
      "Extensión de capacidades ESG en el ciclo de gestión de cartera y producto.",
      "Trazabilidad hasta maestro de datos y vistas por ISIN o mandato.",
    ],
    "deliverables": [
      "Funcionalidad ESG embebida en el flujo de gestión",
      "Base común para supervisión y comité",
    ],
  },
}
) as const;

export function getCredentialFichaBody(slug: string): CredentialFichaBody | undefined {
  return CREDENTIAL_FICHA_BY_SLUG[slug];
}

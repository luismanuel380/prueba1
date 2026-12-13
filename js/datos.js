/* ==========================================================================
   Base de datos local de la Parroquia de Sto. Tomás Apóstol y S. Felipe Neri
   Datos extraídos de https://tomasapostol.es/wp/
   ========================================================================== */

const DATOS_PARROQUIA = {
  identidad: {
    nombre: "Parroquia de Sto. Tomás Apóstol y S. Felipe Neri",
    archidiocesis: "Archidiócesis de Valencia · Portal Parroquial",
    direccion: "Plaza de San Vicente Ferrer, s/n (1), 46003 Valencia (España)",
    telefono: "+34 963 918 755",
    correos: {
      despacho: "despacho@tomasapostol.es",
      administracion: "administracion@tomasapostol.es",
      parroco: "ramonc@tomasapostol.es"
    },
    webReferencia: "https://tomasapostol.es/wp/"
  },

  avisos: [
    {
      id: 1,
      fecha: "14 de diciembre",
      mesClave: "2026-12",
      categoria: "matrimonios",
      etiqueta: "Matrimonial y Familiar",
      destacado: true,
      titulo: "14 de diciembre. Encuentro de matrimonios: «Amar, perdonar, perdonarse.»",
      resumen: "14 de diciembre a las 21:00 h. En sala de catequesis.",
      detalle: "Convocatoria mensual de Pastoral Matrimonial y Familiar de la Parroquia de Sto. Tomás Apóstol y San Felipe Neri. Nos reuniremos el lunes 14 de diciembre a las 21:00 h en la sala de catequesis parroquial bajo el lema «Amar, perdonar, perdonarse». Abierto a todos los matrimonios de la parroquia."
    },
    {
      id: 2,
      fecha: "20 de diciembre",
      mesClave: "2026-12",
      categoria: "matrimonios",
      etiqueta: "Nueva fecha · Novios",
      destacado: true,
      titulo: "NUEVA FECHA: 20 de diciembre. Acompañamiento de novios. «ConocerME para quererTE»",
      resumen: "Domingo 20 de diciembre a las 18:30 h.",
      detalle: "Sesión de acompañamiento y preparación al matrimonio para parejas de novios. Tendrá lugar el domingo 20 de diciembre a las 18:30 h en los locales parroquiales. Un espacio de diálogo, reflexión y crecimiento en pareja."
    },
    {
      id: 3,
      fecha: "13 de diciembre",
      mesClave: "2026-12",
      categoria: "liturgia",
      etiqueta: "Liturgia y Palabra",
      destacado: false,
      titulo: "Domingo 13 de diciembre: «Scrutatio» de la Palabra.",
      resumen: "Scrutatio 13 de diciembre en «La Epifanía».",
      detalle: "Encuentro de lectura orante y profundización en la Sagrada Escritura («Scrutatio» de la Palabra) el domingo 13 de diciembre en «La Epifanía»."
    },
    {
      id: 4,
      fecha: "7 de diciembre",
      mesClave: "2026-12",
      categoria: "liturgia",
      etiqueta: "Celebraciones",
      destacado: false,
      titulo: "7 de diciembre: Vigilia de la Inmaculada.",
      resumen: "A las 19:30 h celebraremos la Vigilia en el templo. Las comunidades, a partir de su horario habitual.",
      detalle: "Celebración solemne de la Vigilia de la Inmaculada Concepción de la Virgen María el 7 de diciembre a las 19:30 h en el templo parroquial. Las comunidades neocatecumenales celebrarán según su horario habitual."
    },
    {
      id: 5,
      fecha: "30 de noviembre",
      mesClave: "2026-11",
      categoria: "liturgia",
      etiqueta: "Adviento 2026",
      destacado: false,
      titulo: "Inicio Laudes ADVIENTO. 30 de noviembre.",
      resumen: "30 de noviembre INICIO LAUDES. De lunes a viernes (excepto festivos), de 6:30 a 7:30 h en el templo.",
      detalle: "Con el comienzo del tiempo de Adviento, celebramos comunitariamente el rezo de Laudes en el templo parroquial de lunes a viernes (excepto festivos) de 6:30 a 7:30 h."
    },
    {
      id: 6,
      fecha: "Noviembre 2026",
      mesClave: "2026-11",
      categoria: "catequesis",
      etiqueta: "Primera Comunión",
      destacado: false,
      titulo: "Primeras Comuniones 2026 con instrucciones fotógrafos.",
      resumen: "Primeras Comuniones + Instrucciones FOTOS para familias y fotógrafos acreditados.",
      detalle: "Información general para las familias de catequesis de Primera Comunión 2026, turnos de celebración e instrucciones para el desarrollo digno y ordenado de las fotografías durante la liturgia en el templo."
    },
    {
      id: 7,
      fecha: "Noviembre 2026",
      mesClave: "2026-11",
      categoria: "comunidades",
      etiqueta: "Camino Neocatecumenal",
      destacado: false,
      titulo: "Anuncios ADVIENTO 2026. Corrección",
      resumen: "Comunidades 1 y 2 Buen Consejo. San Martín. Ntra. Sra. del Lluch (Alzira). Comunidades 4...",
      detalle: "Convocatoria y distribución de anuncios de Adviento 2026 para las comunidades parroquiales: Comunidades 1 y 2 del Buen Consejo, San Martín, Ntra. Sra. del Lluch (Alzira) y comunidades de la parroquia."
    },
    {
      id: 8,
      fecha: "Noviembre 2026",
      mesClave: "2026-11",
      categoria: "catequesis",
      etiqueta: "Confirmación 2026",
      destacado: false,
      titulo: "AVISO, Jóvenes y familias de Confirmación 2026:",
      resumen: "Queridas familias: Como ya comunicamos a los jóvenes confirmandos en la Convivencia pasada, este es...",
      detalle: "Recordatorio importante dirigido a los jóvenes confirmandos y sus familias sobre la preparación próxima a la recepción del sacramento de la Confirmación tras la convivencia celebrada."
    },
    {
      id: 9,
      fecha: "15 de noviembre",
      mesClave: "2026-11",
      categoria: "matrimonios",
      etiqueta: "Novios",
      destacado: false,
      titulo: "15 de noviembre. Acompañamiento de novios. «Las etapas del amor: ¿Dónde estamos tú y yo?»",
      resumen: "Domingo 15 de noviembre a las 18:30 h.",
      detalle: "Encuentro de acompañamiento para parejas de novios celebrado el domingo 15 de noviembre a las 18:30 h en la parroquia."
    },
    {
      id: 10,
      fecha: "Noviembre 2026",
      mesClave: "2026-11",
      categoria: "catequesis",
      etiqueta: "Confirmaciones 2026",
      destacado: false,
      titulo: "CONFIRMACIONES 2026: Convivencia y Datos.",
      resumen: "Convivencia 14 noviembre · Confirmaciones 21 y 22 noviembre.",
      detalle: "Calendario de celebraciones del Sacramento de la Confirmación 2026 en la Parroquia de Sto. Tomás Apóstol y San Felipe Neri: convivencia preparatoria el 14 de noviembre y celebraciones los días 21 y 22 de noviembre."
    },
    {
      id: 11,
      fecha: "2 de noviembre",
      mesClave: "2026-11",
      categoria: "matrimonios",
      etiqueta: "Matrimonial y Familiar",
      destacado: false,
      titulo: "2 de noviembre. Encuentro de matrimonios: «¿Ser feliz o entregarse?»",
      resumen: "2 de noviembre a las 21:00 h. En sala de catequesis.",
      detalle: "Primer encuentro del trimestre de Pastoral Matrimonial y Familiar celebrado el 2 de noviembre a las 21:00 h en la sala de catequesis."
    },
    {
      id: 12,
      fecha: "Octubre / Noviembre",
      mesClave: "2026-10",
      categoria: "catequesis",
      etiqueta: "Catequesis Jóvenes",
      destacado: false,
      titulo: "AVISO: Grupo de 4º ESO – 1º Bachillerato",
      resumen: "Aviso sobre la sesión de catequesis del grupo de 4º ESO – 1º BAC (grupo de Alberto Sabater).",
      detalle: "Comunicado dirigido a los jóvenes y padres del grupo de catequesis de 4.º de ESO y 1.º de Bachillerato sobre el calendario de sesiones de los viernes."
    }
  ],

  pastoral: [
    {
      id: "bautismo",
      titulo: "Bautismo",
      bloque: "Iniciación Cristiana",
      descripcion: "Acogida a los padres y padrinos que solicitan el Bautismo para sus hijos. Preparación prebautismal y celebración los domingos a las 13:00 h en el templo parroquial."
    },
    {
      id: "comunion",
      titulo: "Catequesis Niños y Jóvenes · Primera Comunión",
      bloque: "Iniciación Cristiana",
      descripcion: "Itinerario catequético de infancia hacia la Primera Comunión (+ histórico de promociones), seguido de Post-Comunión y Talleres formativos."
    },
    {
      id: "confirmacion",
      titulo: "Confirmación y Post-Confirmación (P-C)",
      bloque: "Iniciación Cristiana",
      descripcion: "Preparación de adolescentes y jóvenes para el sacramento de la Confirmación (+ histórico), convivencias y grupos de Post-Confirmación y Actividades (P-C)."
    },
    {
      id: "juvenil",
      titulo: "Pastoral Juvenil y Campamento «Tomasín»",
      bloque: "Jóvenes y Campamento",
      descripcion: "Actividades semanales, peregrinaciones juveniles (P.J.), catequesis de adultos y jóvenes (locales C/ Conde de Montornés, 5) y el tradicional Campamento de niños y jóvenes «Tomasín»."
    },
    {
      id: "peregrinaciones",
      titulo: "Peregrinaciones y Encuentros",
      bloque: "Peregrinaciones",
      descripcion: "Preparación de la JMJ Corea 2027 (Seúl, agosto 2027), Encuentro con el Papa León en Madrid (junio), Javier – Loyola 2026 e histórico de peregrinaciones (Barbastro, Santo Toribio, Santo Espíritu)."
    },
    {
      id: "novios-matrimonios",
      titulo: "Novios, Matrimonial y Familiar",
      bloque: "Familia",
      descripcion: "Acompañamiento de preparación al matrimonio (sesiones dominicales para novios), encuentros mensuales de matrimonios y biblioteca de documentos familiares."
    },
    {
      id: "sordos",
      titulo: "Pastoral de Sordos «Ntra. Sra. del Silencio»",
      bloque: "Acogida Especial",
      descripcion: "Atención pastoral específica, recursos en vídeo y celebración de la Santa Misa interpretada en Lengua de Signos todos los domingos y festivos a las 18:00 h."
    },
    {
      id: "ancianos-caritas",
      titulo: "Ancianos, Enfermos y Cáritas Parroquial",
      bloque: "Acción Caritativa",
      descripcion: "Equipos de visita periódica y comunión a enfermos e impedidos (Tel. 963 918 755). Atención de Cáritas Parroquial los martes de 19:00 a 20:00 h y colecta los segundos domingos de mes."
    },
    {
      id: "cultura-coro-deporte",
      titulo: "Cultura Popular, Coro y Deporte",
      bloque: "Vida Comunitaria",
      descripcion: "Centro Católico de Cultura Popular, Coro parroquial para el canto litúrgico y actividades deportivas abiertas a jóvenes y familias (Fútbol y Liga de Pádel)."
    }
  ],

  ciclosLiturgicos: [
    { ciclo: "Recientes · Ciclo B-impar (26–27)", tiempos: "Adviento y Navidad 26–27 · Homilías y celebraciones recientes" },
    { ciclo: "Ciclo A – par (25–26)", tiempos: "Adviento y Navidad 25–26 · T. Ordinario 25–26 (Parte I y II) · Cuaresma–Semana Santa 26 · Pascua 2026" },
    { ciclo: "Ciclo C – impar (24–25)", tiempos: "Adviento y Navidad 24–25 · T. Ordinario 24–25 (Parte I y II) · Cuaresma–Semana Santa 25 · Pascua 2025" },
    { ciclo: "Ciclo B – par (23–24)", tiempos: "Adviento y Navidad 23–24 · T. Ordinario 23–24 (Parte I y II) · Cuaresma–Semana Santa 24 · Pascua 2024" },
    { ciclo: "Ciclo A – impar (22–23)", tiempos: "Adviento y Navidad 22–23 · T. Ordinario 22–23 (Parte I y II) · Cuaresma 2023 · Semana Santa 23 · Pascua 23" },
    { ciclo: "Ciclo C – par (21–22)", tiempos: "Adviento y Navidad 21–22 · T. Ordinario 21–22 (Parte I y II) · Cuaresma 21–22 · Semana Santa 22 · Pascua 22" },
    { ciclo: "Ciclo B – impar (20–21)", tiempos: "Adviento 20–21 · Navidad 20–21 · T. Ordinario 20–21 (Parte I y II) · Cuaresma · Semana Santa 21 · Pascua 21" },
    { ciclo: "Ciclo A – par (19–20)", tiempos: "Adviento y Navidad A-par · T. Ordinario A-par (Partes I, II y III) · Cuaresma A-par · Semana Santa 2020 · Pascua A-par" },
    { ciclo: "Ciclo C – impar (18–19)", tiempos: "Adviento y Navidad Ciclo C · T. Ordinario C-impar (Partes I, II y III) · Cuaresma · Semana Santa · Pascua" },
    { ciclo: "Ciclo B – par y Celebraciones", tiempos: "Tiempo Ordinario Ciclo B · Fiestas · Celebraciones Varias · Vídeos de Formación y Otros" }
  ],

  eventosCalendario: {
    "2026-12-07": "7 de diciembre · 19:30 h: Vigilia de la Inmaculada en el templo.",
    "2026-12-13": "13 de diciembre · Domingo: «Scrutatio» de la Palabra en «La Epifanía» y Misa en lengua de signos (18:00 h).",
    "2026-12-14": "14 de diciembre · 21:00 h: Encuentro de matrimonios «Amar, perdonar, perdonarse» en sala de catequesis.",
    "2026-12-20": "20 de diciembre · 18:30 h: Acompañamiento de novios «ConocerME para quererTE»."
  },

  archivosMensuales: [
    "diciembre 2026", "noviembre 2026", "octubre 2026", "septiembre 2026",
    "agosto 2026", "julio 2026", "junio 2026", "mayo 2026",
    "abril 2026", "marzo 2026", "febrero 2026", "enero 2026",
    "diciembre 2025", "noviembre 2025", "octubre 2025", "septiembre 2025",
    "julio 2025", "junio 2025", "mayo 2025", "marzo 2025",
    "abril 2023", "mayo 2022", "marzo 2022", "octubre 2021",
    "marzo 2021", "febrero 2021", "enero 2021", "diciembre 2020", "enero 2019"
  ],

  traducciones: {
    es: {
      subtitulo: "Valencia — Vida parroquial, pastoral, liturgia, formación, historia y agenda",
      avisosTitulo: "Avisos y Actualidad Parroquial",
      buscarPlaceholder: "Buscar avisos, horarios, catequesis..."
    },
    ca: {
      subtitulo: "València — Vida parroquial, pastoral, litúrgia, formació, història i agenda",
      avisosTitulo: "Avisos i Actualitat Parroquial",
      buscarPlaceholder: "Cercar avisos, horaris, catequesi..."
    },
    en: {
      subtitulo: "Valencia — Parish life, pastoral care, liturgy, formation, history and schedule",
      avisosTitulo: "Parish Announcements & News",
      buscarPlaceholder: "Search announcements, mass times..."
    },
    la: {
      subtitulo: "Valentia — Vita paroecialis, pastoralis, liturgia, institutio et historia",
      avisosTitulo: "Nuntii et Acta Paroecialia",
      buscarPlaceholder: "Quaerere in situ..."
    }
  }
};

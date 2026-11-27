/* =========================================================
   Proyectos del portafolio. Para agregar uno, copia un bloque
   y cambia sus datos. "id" se usa en proyecto.html?id=...
   ========================================================= */
const PROYECTOS = [
  {
    id: "inventarios",
    titulo: "Gestor de inventarios",
    categoria: "backend",
    portada: "tabla",
    resumen: "Aplicación web para registrar entradas, salidas y existencias de productos de un pequeño negocio.",
    tecnologias: ["Python", "Django", "PostgreSQL", "Bootstrap"],
    rol: "Desarrollo full stack",
    duracion: "8 semanas",
    anio: "2025",
    reto: "El negocio llevaba el inventario en hojas de cálculo que varias personas editaban a la vez. Los datos se desactualizaban, se perdían movimientos y nadie sabía con certeza qué productos estaban por agotarse.",
    solucion: "Diseñé una aplicación con Django donde cada entrada o salida queda registrada con fecha y responsable. Las existencias se calculan a partir de los movimientos, así que no se pueden editar a mano por error. Un panel muestra alertas de stock mínimo.",
    funciones: ["Registro de productos, categorías y proveedores", "Movimientos de entrada y salida con historial", "Alertas automáticas de stock mínimo", "Roles de administrador y operador", "Exportación de reportes a Excel"],
    resultados: [["3", "roles de usuario con permisos distintos"], ["1", "fuente de verdad en lugar de varias hojas"], ["100%", "de los movimientos con responsable y fecha"]]
  },
  {
    id: "reservas",
    titulo: "Plataforma de reservas",
    categoria: "web",
    portada: "calendario",
    resumen: "Sitio para agendar citas en línea, con calendario de disponibilidad y confirmación por correo.",
    tecnologias: ["JavaScript", "React", "API REST", "Node.js"],
    rol: "Desarrollo frontend",
    duracion: "6 semanas",
    anio: "2025",
    reto: "Las citas se pedían por mensajes y llamadas, lo que generaba cruces de horario y muchas consultas repetidas sobre disponibilidad.",
    solucion: "Construí una interfaz en React que consume una API REST: la persona ve los horarios libres en un calendario, elige uno y recibe la confirmación. El administrador gestiona horarios y cancelaciones desde un panel.",
    funciones: ["Calendario con horarios disponibles en tiempo real", "Formulario de reserva con validaciones", "Confirmación y recordatorio por correo", "Panel para bloquear días y gestionar citas", "Diseño adaptable a celular"],
    resultados: [["0", "cruces de horario al validar en el servidor"], ["24/7", "disponibilidad para reservar"], ["3", "pasos para completar una reserva"]]
  },
  {
    id: "ventas",
    titulo: "Tablero de ventas",
    categoria: "datos",
    portada: "graficas",
    resumen: "Tablero que convierte los registros de ventas en indicadores y gráficas fáciles de leer.",
    tecnologias: ["Python", "Pandas", "Plotly", "Docker"],
    rol: "Análisis y desarrollo",
    duracion: "4 semanas",
    anio: "2026",
    reto: "La información de ventas existía, pero estaba dispersa en archivos mensuales y tomaba horas armar un informe para tomar decisiones.",
    solucion: "Automaticé la limpieza y unión de los archivos con Pandas y construí un tablero con Plotly que muestra ventas por mes, por producto y por vendedor, con filtros por fecha. Todo corre en un contenedor Docker.",
    funciones: ["Carga y limpieza automática de archivos CSV", "Indicadores clave: total, ticket promedio, crecimiento", "Gráficas interactivas con filtros por fecha", "Ranking de productos y vendedores", "Despliegue reproducible con Docker"],
    resultados: [["Minutos", "en lugar de horas para armar el informe"], ["5", "indicadores clave en una sola vista"], ["1", "comando para levantar el tablero"]]
  },
  {
    id: "portafolio",
    titulo: "Este portafolio",
    categoria: "web",
    portada: "navegador",
    resumen: "El sitio que estás viendo: diseñado en Figma y programado con HTML, CSS, JavaScript y Bootstrap.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "Figma"],
    rol: "Diseño y desarrollo",
    duracion: "3 semanas",
    anio: "2026",
    reto: "Necesitaba un lugar propio para mostrar mi trabajo que fuera claro, rápido, adaptable a celular y fácil de mantener sin depender de plantillas.",
    solucion: "Partí de un briefing y un inventario de contenidos, diseñé el wireframe en Figma y lo programé con Bootstrap 5, personalizando colores y tipografía. Los proyectos se cargan desde un archivo de datos para agregarlos sin tocar el diseño. Está publicado con hosting gratuito.",
    funciones: ["Diseño adaptable con la cuadrícula de Bootstrap", "Proyectos cargados desde un archivo de datos", "Filtros por categoría", "Formulario con validación", "Video del proceso de creación"],
    resultados: [["8", "páginas conectadas"], ["1", "solo color de acento para todo lo interactivo"], ["0", "contenidos de plantilla"]]
  }
];

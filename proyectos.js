/* ------------------------------------------------------------------
   TUS PROYECTOS
   Para agregar uno: guarda la imagen en la carpeta img/, copia un
   renglón de abajo y cambia los textos.

   grupo: "marca" | "redes" | "web" | "impreso" | "cevimed"
   es / en: [título, descripción] en español y en inglés
   ------------------------------------------------------------------ */
const PROYECTOS = [
  { img: "marlly", grupo: "marca", es: ["Marlly", "Identidad visual para una psicóloga clínica"], en: ["Marlly", "Visual identity for a clinical psychologist"] },
  { img: "bermellon", grupo: "marca", es: ["Bermellón Village", "Identidad visual para un proyecto de vivienda"], en: ["Bermellón Village", "Visual identity for a housing project"] },
  { img: "tic-energy", grupo: "marca", es: ["TIC Energy", "Identidad visual para una empresa de energía solar"], en: ["TIC Energy", "Visual identity for a solar energy company"] },
  { img: "wow-detailers", grupo: "marca", es: ["WOW Detailers", "Identidad visual para un centro de cuidado de autos"], en: ["WOW Detailers", "Visual identity for a car detailing company"] },

  { img: "yakari", grupo: "redes", es: ["Yakari", "Publicaciones para un proyecto de vivienda"], en: ["Yakari", "Posts for a housing project"] },
  { img: "cnx", grupo: "redes", es: ["CNX Equipo Creativo", "Historias para una agencia"], en: ["CNX Equipo Creativo", "Stories for an agency"] },
  { img: "omega", grupo: "redes", es: ["Sang Fit, Omega 3", "Carrusel para suplementos deportivos"], en: ["Sang Fit, Omega 3", "Carousel for sports supplements"] },
  { img: "optica", grupo: "redes", es: ["Óptica", "Publicaciones para una óptica"], en: ["Optician", "Posts for an optical store"] },
  { img: "copa-futbol", grupo: "redes", es: ["Copa de Fútbol", "Campaña para un torneo femenino"], en: ["Copa de Fútbol", "Campaign for a women's tournament"] },
  { img: "nexo-point", grupo: "redes", es: ["Nexo Point", "Publicaciones para una firma de asesoría empresarial"], en: ["Nexo Point", "Posts for a business consulting firm"] },
  { img: "salud", grupo: "redes", es: ["Sector salud", "Publicaciones para marcas de medicina y rehabilitación"], en: ["Healthcare", "Posts for medical and rehabilitation brands"] },
  { img: "unbroken-redes", grupo: "redes", es: ["Unbroken", "Carrusel para una tienda de CrossFit"], en: ["Unbroken", "Carousel for a CrossFit store"] },
  { img: "construcciones-palacios", grupo: "redes", es: ["Construcciones Palacios", "Publicaciones de expectativa para vivienda"], en: ["Construcciones Palacios", "Teaser posts for a housing developer"] },
  { img: "doux", grupo: "redes", es: ["Doux", "Publicaciones para una marca de depilación"], en: ["Doux", "Posts for a hair removal brand"] },
  { img: "sangfit", grupo: "redes", es: ["Sang Fit", "Pieza de marca para suplementos deportivos"], en: ["Sang Fit", "Brand piece for sports supplements"] },
  { img: "historias-quindio", grupo: "redes", es: ["Historias", "Vivienda, comercio y campaña ambiental en el Quindío"], en: ["Stories", "Housing, retail and an environmental campaign in Quindío"] },
  { img: "dia-mujer", grupo: "redes", es: ["Día de la Mujer", "Campaña para una clínica oftalmológica"], en: ["Women's Day", "Campaign for an eye clinic"] },
  { img: "unbroken-banners", grupo: "redes", es: ["Unbroken", "Banners digitales en varios formatos"], en: ["Unbroken", "Digital banners in several formats"] },
  { img: "apartamentos-torre", grupo: "redes", es: ["Torre 3", "Carrusel de venta de apartamentos"], en: ["Torre 3", "Carousel for apartment sales"] },

  { img: "joy-kindergarten", grupo: "web", es: ["Joy Kindergarten", "Sitio web para un jardín infantil"], en: ["Joy Kindergarten", "Website for a kindergarten"] },
  { img: "unas-celular", grupo: "web", es: ["Perfección natural en el celular", "Versión móvil de la tienda en línea"], en: ["Perfección natural on mobile", "Mobile version of the online store"] },
  { img: "unas-escritorio", grupo: "web", es: ["Perfección natural", "Tienda en línea de productos para uñas"], en: ["Perfección natural", "Online store for nail products"] },
  { img: "aso-emprende", grupo: "web", es: ["Aso-Emprende", "Página de registro para una asociación de emprendedores"], en: ["Aso-Emprende", "Sign-up page for an entrepreneurs' association"] },

  { img: "oficina-corporativa", grupo: "impreso", es: ["Espacio corporativo", "Mural, cuadros y folletos para una constructora"], en: ["Corporate space", "Mural, wall art and brochures for a developer"] },
  { img: "capones", grupo: "impreso", es: ["Capone's", "Empaque para una línea de cuidado masculino"], en: ["Capone's", "Packaging for a men's care line"] },
  { img: "pendones", grupo: "impreso", es: ["Pendones", "Material de punto de venta para Construcciones Palacios"], en: ["Roll-up banners", "Point-of-sale material for Construcciones Palacios"] },
  { img: "barf", grupo: "impreso", es: ["Barf El Origen", "Moto de reparto para alimento natural de mascotas"], en: ["Barf El Origen", "Delivery bike for natural pet food"] },
  { img: "sierra-verde", grupo: "impreso", es: ["Sierra Verde", "Volantes para un edificio de apartamentos"], en: ["Sierra Verde", "Flyers for an apartment building"] },
  { img: "uniformes", grupo: "impreso", es: ["Copa de Fútbol", "Uniformes de jugadora y arquera"], en: ["Copa de Fútbol", "Player and goalkeeper kits"] },
  { img: "menu-cafe", grupo: "impreso", es: ["Menú de café y parrilla", "Diseño editorial para restaurante"], en: ["Café and grill menu", "Editorial design for a restaurant"] },

  { img: "cevimed-revista", grupo: "cevimed", es: ["Revista interna", "Dos ediciones bilingües para Cevi Med"], en: ["Internal magazine", "Two bilingual editions for Cevi Med"] },
  { img: "cevimed-stand", grupo: "cevimed", es: ["Stand de feria", "Material gráfico para Cevi Med"], en: ["Trade show booth", "Graphics for Cevi Med"] },
  { img: "cevimed-instagram", grupo: "cevimed", es: ["Instagram", "Contenido de redes para Cevi Med"], en: ["Instagram", "Social content for Cevi Med"] },
  { img: "cevimed-caja", grupo: "cevimed", es: ["Caja de bienvenida", "Empaque para clientes de Cevi Med"], en: ["Welcome box", "Customer packaging for Cevi Med"] }
];

/* ------------------------------------------------------------------
   TUS VIDEOS
   Mientras la lista esté vacía, la sección no aparece en la página.
   Cada video puede venir de una de dos partes:
     archivo: "nombre.mp4"    guardado en la carpeta videos/ (menos de 25 MB)
     youtube: "dQw4w9WgXcQ"   el código que sale en el enlace de YouTube
   portada: imagen de la carpeta img/ (con su terminación, por ejemplo "reel.jpg")
   forma: "vertical" (reel), "horizontal" o "cuadrado"

   Ejemplo:
   { archivo: "reel-cafe.mp4", portada: "reel-cafe.jpg", forma: "vertical", es: ["Título", "Qué hiciste"], en: ["Title", "What you did"] },
   ------------------------------------------------------------------ */
const VIDEOS = [
  { archivo: "cevimed-626.mp4", portada: "reel-cevimed-626.jpg", forma: "vertical", es: ["Cevi Med", "Presentación de producto con textos animados"], en: ["Cevi Med", "Product presentation with animated text"] },
  { archivo: "vivelo-decoracion.mp4", portada: "reel-vivelo-decoracion.jpg", forma: "vertical", es: ["Vívelo Estudio de Diseño", "Entrevista con subtítulos y tomas de apoyo"], en: ["Vívelo Design Studio", "Interview with captions and supporting shots"] },
  { archivo: "bermellon-quindio.mp4", portada: "reel-bermellon-quindio.jpg", forma: "vertical", es: ["Bermellón Village", "Estilo de vida en el Quindío para un proyecto de vivienda"], en: ["Bermellón Village", "Lifestyle in Quindío for a housing project"] },
  { archivo: "doux-depilacion.mp4", portada: "reel-doux-depilacion.jpg", forma: "vertical", es: ["Doux", "Collage animado para una marca de depilación"], en: ["Doux", "Animated collage for a hair removal brand"] },
  { archivo: "parasiempre-villas.mp4", portada: "reel-parasiempre-villas.jpg", forma: "vertical", es: ["Parasiempre Villas", "Recorrido con presentadora y tomas aéreas"], en: ["Parasiempre Villas", "Presenter-led tour with aerial shots"] },
  { archivo: "lowpoly-tornado.mp4", portada: "reel-lowpoly-tornado.jpg", forma: "vertical", es: ["Low poly en movimiento", "Proyecto personal: ilustración vectorial propia, animada con IA"], en: ["Low poly in motion", "Personal project: my own vector illustration, animated with AI"] }
];

/* Trayectoria, de lo más reciente a lo más antiguo.
   anios: [inicio, fin]; fin null = actualidad. logo es opcional: imagen cuadrada
   de la carpeta logos/, con el logo centrado y aire alrededor. fondo: color del rombo */
const TRAYECTORIA = [
  { empresa: "Cevi Med", anios: [2022, null], logo: "cevimed", fondo: "#fff", es: ["Diseñadora gráfica", "Identidad visual y contenido digital, en remoto para Florida, Estados Unidos."], en: ["Graphic designer", "Visual identity and digital content, remote for Florida, United States."] },
  { empresa: "CNX Equipo Creativo", anios: [2024, 2026], logo: "cnx", fondo: "#0c2f48", es: ["Diseñadora creativa", "Marcas de vivienda, arquitectura, odontología y psicología."], en: ["Creative designer", "Housing, architecture, dental and psychology brands."] },
  { empresa: "DG Marketing Lab", anios: [2020, 2022], logo: "dg", fondo: "#fff", es: ["Diseñadora gráfica", "Identidad y sitios web para salud, seguros, hotelería y comercio."], en: ["Graphic designer", "Identity and websites for health, insurance, hotels and retail."] },
  { empresa: "UnbrokenShop", anios: [2020, 2022], logo: "unbroken", fondo: "#111", es: ["Diseñadora gráfica", "Ilustración para camisetas, marca y productos en Shopify."], en: ["Graphic designer", "T-shirt illustration, branding and Shopify products."] },
  { empresa: "Woorange", anios: [2020, 2021], es: ["Diseñadora gráfica", "Tiendas virtuales para emprendimientos."], en: ["Graphic designer", "Online stores for small businesses."] },
  { empresa: "Contagio Publicidad", anios: [2020, 2020], logo: "contagio", fondo: "#332d2d", es: ["Auxiliar de diseño", "Banners, anuncios, empaques y contenido para redes."], en: ["Design assistant", "Banners, ads, packaging and social content."] },
  { empresa: "Lifehuni", anios: [2019, 2019], logo: "lifehuni", fondo: "#fff", es: ["Community manager", "Toda la comunicación visual, interna y externa."], en: ["Community manager", "All visual communication, internal and external."] },
  { empresa: "Guadalupe Publicidad", anios: [2018, 2018], logo: "guadalupe", fondo: "#fff", es: ["Diseñadora gráfica", "Marcas y parrillas de contenido en agencia."], en: ["Graphic designer", "Brands and content calendars at an agency."] },
  { empresa: "Industrias Printex", anios: [2017, 2017], logo: "printex", fondo: "#fff", es: ["Auxiliar de diseño gráfico", "Comunicación interna, fotografía y video."], en: ["Graphic design assistant", "Internal communication, photo and video."] },
  { empresa: "Fundación América en mi Piel", anios: [2016, 2017], logo: "america", fondo: "#fff", es: ["Auxiliar de diseño gráfico", "Diseño editorial y cubrimiento de eventos."], en: ["Graphic design assistant", "Editorial design and event coverage."] },
  { empresa: "Trabajo independiente", empresaEn: "Freelance", anios: [2016, null], es: ["Diseñadora gráfica freelance", "Marcas, ilustración y publicidad para clientes de Colombia y Estados Unidos."], en: ["Freelance graphic designer", "Brands, illustration and advertising for clients in Colombia and the United States."] }
];

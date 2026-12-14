/* =========================================================================
   FIKA STORE — DATOS DEL CATÁLOGO
   =========================================================================
   Este es el ÚNICO archivo que necesitas editar para:
   - Crear o renombrar categorías (colecciones)
   - Agregar, editar o eliminar productos
   - Configurar ciudades y valores de envío
   - Editar reseñas de clientes y logos de métodos de pago

   No necesitas tocar el HTML, CSS ni el resto del JS.
   Lee el README.md para instrucciones paso a paso con ejemplos.
   ========================================================================= */

/* -------------------------------------------------------------------------
   1) CATEGORÍAS / COLECCIONES
------------------------------------------------------------------------- */
const CATEGORIES = [
  { slug: "cuadros-parejas",  name: "Cuadros para Parejas",  image: "images/Banner_Cat_Parejas_2.png" },
  { slug: "cuadros-albumes",  name: "Cuadros de Álbumes",    image: "images/Banner_Álbumes.png" },
  { slug: "cuadros-diplomas", name: "Cuadros Diplomas",      image: "images/Banner_Diplomas.png" },
  { slug: "cuadros-mama",     name: "Cuadros para Mamá",     image: "images/Banner_Mamá.png" },
  { slug: "cuadros-papa",     name: "Cuadros para Papá",     image: "images/Banner_Papá.png" }
];

/* -------------------------------------------------------------------------
   2) PRODUCTOS
   -------------------------------------------------------------------------
   - id: identificador único (no repetir, ej: "p11")
   - name: nombre del producto
   - price: precio en pesos, solo número
   - category: debe coincidir EXACTO con un "slug" de CATEGORIES
   - images: LISTA de fotos del producto (mínimo 1). La primera es la
     imagen principal que se ve en las tarjetas y galerías.
   - description: texto de la página del producto
   - bestseller: true/false → aparece en "Los más vendidos"
------------------------------------------------------------------------- */
const PRODUCTS = [


  /* -------------------------------------------------------------------------
   
  Categoria: Cuadros para Parejas
   
  ------------------------------------------------------------------------- */
  {
    id: "cuadro-foto-cancion-spotify",
    name: "Cuadro con Foto y Canción Spotify",
    price: 67000,
    salePrice: 47000,

    seoTitle: "Cuadro Foto y Canción Personalizada | Fika Store",
    seoDescription: "Dedica una canción a esa persona especial acompañada de su foto favorita. Diseño especial de 24 x 33 cm, fabricado en madera sintética y acrílico protector. Envíos a Colombia.",
    
    category: "cuadros-parejas",
    images: [
      "images/Parejas/M6/1001_Ikea_M6.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "Convierte una canción especial en un recuerdo único. Este cuadro personalizado combina tu foto favorita con la canción y artista que elijas, creando un detalle original y emotivo para regalar. ❤️🎶\n\n📸 Para personalizarlo necesitamos:\n\n• 1 foto.\n• Título de la canción y artista.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: true,
    seo: true
  },
  {
    id: "1002",
    name: "Cuadro con Canción y Frase",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1002_Ikea_M6.png", "images/Parejas/M4/1002_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Haz de una canción y una foto un recuerdo inolvidable. Este cuadro personalizado combina tu fotografía favorita, la canción que elijas y una frase especial para crear un regalo único y emotivo. ❤️🎶\n\n📸 Para personalizarlo necesitamos:\n\n• 1 foto.\n• Título de la canción y artista.\n• 1 frase corta.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "cuadro-collage-corazon",
    name: "Cuadro Collage Corazón",
    price: 67000,
    salePrice: 47000,

    seoTitle: "Cuadro Collage Fotos Corazón | Fika Store",
    seoDescription: "Una recopilación de sus mejores momentos enmarcados en forma de corazón. Diseño especial de 24 x 33 cm, fabricado en madera sintética y acrílico protector. Envíos a Colombia.",
    
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1003_Ikea_M6.png", "images/Parejas/M4/1003_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un recuerdo lleno de momentos especiales. Este cuadro personalizado reúne hasta 16 de tus fotos favoritas, acompañadas de los nombres, una fecha importante y un mensaje corto para crear un detalle único y lleno de significado. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• Hasta 16 fotos.\n• Nombres.\n• Fecha especial.\n• 1 mensaje corto.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: true,
    seo: true
  },
  {
    id: "1004",
    name: "Cuadro Fecha + 3 Fotos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1004_Ikea_M6.png", "images/Parejas/M4/1004_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle sencillo y lleno de significado para celebrar una fecha especial. Este cuadro personalizado combina tres fotografías con una fecha importante, creando un recuerdo único para conservar esos momentos para siempre. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 3 fotos.\n• Fecha especial.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1005",
    name: "Cuadro Fecha + 4 Fotos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1005_Ikea_M6.png", "images/Parejas/M4/1005_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un recuerdo único para celebrar el amor y una fecha especial. Este cuadro personalizado reúne cuatro fotografías de la pareja, su fecha especial y sus nombres, creando un detalle romántico para conservar sus mejores momentos. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 4 fotos.\n• Fecha especial.\n• Nombres de la pareja.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1006",
    name: "Cuadro Fecha + 8 Fotos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1006_Ikea_M6.png", "images/Parejas/M4/1006_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Celebra su historia de amor con un recuerdo lleno de momentos especiales. Este cuadro personalizado reúne ocho fotografías, una fecha importante y un mensaje especial para crear un detalle romántico y único. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 8 fotos.\n• Fecha especial.\n• 1 mensaje.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1007",
    name: "Cuadro Iniciales + 3 Fotos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1007_Ikea_M6.png", "images/Parejas/M4/1007_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle especial para celebrar una conexión única. Este cuadro personalizado combina tres fotografías con las iniciales de dos personas, creando un recuerdo sencillo, elegante y lleno de significado. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 3 fotos.\n• 2 letras iniciales.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1008",
    name: "Cuadro Buscador de Google",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1008_Ikea_M6.png", "images/Parejas/M4/1008_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un recuerdo personalizado inspirado en tus momentos más especiales. Este cuadro combina seis fotografías con un título único, creando un detalle original y emotivo para regalar a alguien especial. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 6 fotos.\n• 1 título.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1009",
    name: "Cuadro Calendario #1",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1009_Ikea_M6.png", "images/Parejas/M4/1009_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Haz de una fecha especial un recuerdo inolvidable. Este cuadro personalizado combina tu fotografía favorita con la fecha más importante para ti, resaltada en un diseño de calendario elegante y emotivo. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 1 foto.\n• 1 fecha especial.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: true,
    seo: true
  },
  {
    id: "1010",
    name: "Cuadro Calendario #2",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1010_Ikea_M6.png", "images/Parejas/M4/1010_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Convierte una fecha especial en un recuerdo único para celebrar el amor. Este cuadro personalizado combina una fotografía especial, una fecha importante y una frase corta en un diseño elegante y emotivo. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 1 foto.\n• 1 fecha especial.\n• Nombres de la pareja.\n• 1 frase corta.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1011",
    name: "Cuadro Collage Calendario",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1011_Ikea_M6.png", "images/Parejas/M4/1011_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Cuenta la historia de tu amor a través de tus recuerdos favoritos. Este cuadro personalizado reúne hasta 18 fotografías y una fecha especial, creando un collage único para recordar esos momentos que hacen parte de su historia. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• Hasta 18 fotos.\n• 1 fecha especial.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1012",
    name: "Cuadro Collage Canción",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1012_Ikea_M6.png", "images/Parejas/M4/1012_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle lleno de recuerdos y música para celebrar el amor. Este cuadro personalizado reúne hasta 16 fotografías, los nombres de la pareja y la canción que quieren dedicar, creando un regalo único y especial. ❤️🎶\n\n📸 Para personalizarlo necesitamos:\n\n• Hasta 16 fotos.\n• Nombres de la pareja.\n• Título de la canción a dedicar.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1013",
    name: "Cuadro Frase + 12 Fotos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1013_Ikea_M6.png", "images/Parejas/M4/1013_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un recuerdo lleno de momentos especiales para celebrar a esa persona que llegó para mejorar tu vida. Este cuadro personalizado reúne hasta 12 fotografías y un mensaje corto, creando un regalo único y lleno de amor. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• Hasta 12 fotos.\n• 1 mensaje corto.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1014",
    name: "Cuadro Infinito Calendario",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1014_Ikea_M6.png", "images/Parejas/M4/1014_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Celebra el amor con un recuerdo lleno de momentos especiales. Este cuadro personalizado reúne ocho fotografías, los nombres de la pareja, una fecha importante y una frase corta, creando un regalo único y lleno de significado. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 8 fotos.\n• Los dos nombres.\n• 1 fecha especial.\n• 1 frase corta.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1015",
    name: "Cuadro InstaLove con Fotos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1015_Ikea_M6.png", "images/Parejas/M4/1015_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un pedacito de su propio InstaLove. Este cuadro personalizado recrea el estilo de un perfil de Instagram para convertir sus recuerdos y su historia de amor en un detalle único y original. ❤️📱\n\n📸 Para personalizarlo necesitamos:\n\n• 7 fotos.\n• 1 fecha especial.\n• Nombres de la pareja \n• Tiempo que lleva la relación.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1016",
    name: "Cuadro Superhéroes de Amor",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1016_Ikea_M6.png", "images/Parejas/M4/1016_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un amor digno de una historia de superhéroes. Este cuadro personalizado combina tus mejores recuerdos con un diseño inspirado en Marvel, creando un regalo original para celebrar un amor que puede con todo. ❤️🦸‍♂️🦸‍♀️\n\n📸 Para personalizarlo necesitamos:\n\n• 8 fotos.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: true,
    seo: false
  },
  {
    id: "1017",
    name: "Cuadro Mensaje + 3 Fotos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1017_Ikea_M6.png", "images/Parejas/M4/1017_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un recuerdo para celebrar una historia de amor y todos los momentos que han compartido. Este cuadro personalizado combina tus fotografías favoritas con un mensaje especial y una fecha importante, creando un regalo romántico y lleno de significado. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 3 fotos.\n• 1 mensaje.\n• 1 fecha especial.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1018",
    name: "Cuadro Noticia de Amor",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1018_Ikea_M6.png", "images/Parejas/M4/1018_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Una noticia de amor que merece ser contada. Este cuadro personalizado presenta su historia como una portada especial, combinando sus mejores recuerdos, creando un detalle romántico y único. ❤️📰\n\n📸 Para personalizarlo necesitamos:\n\n• 2 fotos.\n• Nombres de la pareja.\n• 1 fecha especial.\n• 1 canción para dedicar.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: true,
    seo: true
  },
  {
    id: "1019",
    name: "Cuadro Significado de Amor",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1019_Ikea_M6.png", "images/Parejas/M4/1019_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un diseño elegante para convertir sus mejores recuerdos en una historia de amor. Este cuadro personalizado reúne nueve fotografías y un mensaje especial que puedes cambiar para hacerlo completamente único. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 9 fotos.\n• 1 mensaje personalizado.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1020",
    name: "Cuadro Corazón + Canción Spotify",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1020_Ikea_M6.png", "images/Parejas/M4/1020_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un recuerdo lleno de amor, fotografías y música. Este cuadro personalizado reúne los mejores momentos de la pareja junto con una canción para dedicar, creando un detalle único y romántico. ❤️🎶\n\n📸 Para personalizarlo necesitamos:\n\n• Hasta 16 fotos.\n• Nombres de la pareja.\n• 1 fecha especial.\n• 1 canción para dedicar.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "1021",
    name: "Cuadro Estilo Netflix",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1021_Ikea_M6.png", "images/Parejas/M4/1021_Ikea_M4.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Convierte su historia de amor en una producción digna de Netflix. Este cuadro personalizado recrea el estilo de una plataforma de streaming, combinando sus fotografías, nombres y un mensaje especial para crear un regalo original y único. ❤️🎬\n\n📸 Para personalizarlo necesitamos:\n\n• 7 fotos.\n• Nombres de la pareja.\n• 1 mensaje.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "1022",
    name: "Cuadro Collage Corazón Spotify",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1022_Ikea_M6.png",  "images/MedidasCuadroIkea_23_32.png"],
    description: "Convierte su canción favorita en un recuerdo que podrán conservar para siempre. Este cuadro personalizado combina sus fotografías más especiales, incluyendo el nombre de su canción favorita y artista. ❤️🎵\n\n📸 Para personalizarlo necesitamos:\n\n• 16 fotos.\n• Nombres de la pareja.\n• Nombre de la canción y artista.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },

  {
    id: "1023",
    name: "Cuadro Nuestros Momentos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1023_Ikea_M6.png",  "images/MedidasCuadroIkea_23_32.png"],
    description: "Hay momentos que merecen quedarse para siempre. Este cuadro personalizado reúne sus fotografías favoritas en un hermoso collage, acompañado de un mensaje especial que representa su historia. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 14 fotografías. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },

  {
    id: "1024",
    name: "Cuadro TE AMO",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1024_Ikea_M6.png",  "images/MedidasCuadroIkea_23_32.png"],
    description: "Inmortaliza los momentos más especiales de su historia de amor con este cuadro personalizado. Combina 4 fotografías favoritas con un diseño romántico y elegante, acompañado de la frase 'Te Amo' y una fecha importante para recordar siempre ese momento tan especial. ❤️\n\n📸 Para personalizarlo necesitamos:\n\n• 4 fotografías de la pareja.\n• Fecha especial.\n• Frase o dedicatoria (opcional).\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },

  {
    id: "1025",
    name: "Cuadro Especial Cumpleaños",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1025_Ikea_M6.png",  "images/MedidasCuadroIkea_23_32.png"],
    description: "Haz que su cumpleaños sea aún más especial con un regalo lleno de amor y gratitud. Este cuadro personalizado combina sus fotografías favoritas, un calendario con la fecha de cumpleaños y un mensaje dedicado a esa persona que siempre ha estado contigo. 💗🎂\n\n📸 Para personalizarlo necesitamos:\n\n• 11 fotografías.\n• Nombre o apodo de la persona.\n• Fecha de cumpleaños.\n• Mensaje o dedicatoria especial.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },

  {
    id: "1026",
    name: "Cuadro Donde Nos Conocimos",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-parejas",
    images: ["images/Parejas/M6/1026_Ikea_M6.png",  "images/MedidasCuadroIkea_23_32.png"],
    description: "Toda gran historia tiene un lugar donde comienza. Inmortaliza ese sitio tan especial con este cuadro personalizado que representa el mapa del lugar donde se conocieron, acompañado de sus nombres, una fecha importante y un mensaje lleno de significado. ❤️📍\n\n📸 Para personalizarlo necesitamos:\n\n• Nombres de la pareja.\n• Fecha especial.\n• Lugar donde comenzó su historia.\n• Frase o dedicatoria personalizada.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },


  /* -------------------------------------------------------------------------
   
  Categoria: Cuadros para Mamá
   
  ------------------------------------------------------------------------- */
  {
    id: "mama-01",
    name: "Cuadro Para Mamá REF-01",
    
    price: 67000,
    salePrice: 47000,
    seoTitle: "Cuadro personalizado para mamá con foto | Fika Store",
    seoDescription: "Regala a mamá un cuadro personalizado con su foto y nombre. Diseño especial de 24 x 33 cm, fabricado en madera sintética y acrílico protector. Envíos a Colombia.",
    
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_01_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 1 Foto.\n• Nombre de la mamá \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-02",
    name: "Cuadro Para Mamá REF-02",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_02_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 4 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-03",
    name: "Cuadro Para Mamá REF-03",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_03_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 9 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-04",
    name: "Cuadro Para Mamá REF-04",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_04_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 9 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-05",
    name: "Cuadro Para Mamá REF-05",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_05_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 4 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-06",
    name: "Cuadro Para Mamá REF-06",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_06_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 9 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-07",
    name: "Cuadro Para Mamá REF-07",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_07_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 1 Foto. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-08",
    name: "Cuadro Para Mamá REF-08",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_08_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 6 Fotos.\n• Nombre de la mamá \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-09",
    name: "Cuadro Para Mamá REF-09",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_09_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 6 Fotos.\n• Nombre de la mamá \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-10",
    name: "Cuadro Para Mamá REF-10",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_10_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 3 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-11",
    name: "Cuadro Para Mamá REF-11",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_11_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 8 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-12",
    name: "Cuadro Para Mamá REF-12",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_12_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 5 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-13",
    name: "Cuadro Para Mamá REF-13",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_14_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 4 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-14",
    name: "Cuadro Para Mamá REF-14",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_15_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 11 Fotos. \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "mama-15",
    name: "Cuadro Para Mamá REF-15",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-mama",
    images: ["images/Mamá/M3/Mamá_16_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle hecho para celebrar a mamá y agradecerle por todo su amor. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 6 Fotos.\n• Mensaje Personalizado \n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },

  /* -------------------------------------------------------------------------
   
  Categoria: Diplomas
   
  ------------------------------------------------------------------------- */
  {
    id: "diploma-mama-01",
    name: "Diploma a la Mejor Mamá",
    price: 55000,
    category: "cuadros-diplomas",
    images: ["images/Diplomas/Diploma_Mamá_1.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Porque mamá merece un reconocimiento por todo lo que hace. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• Nombre de la mamá. \n• Nombre de quien entrega el diploma.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "diploma-mama-02",
    name: "Diploma Reconocimiento Mamá",
    price: 55000,
    category: "cuadros-diplomas",
    images: ["images/Diplomas/Diploma_Mamá_2.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Porque mamá merece un reconocimiento por todo lo que hace. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• Nombre de la mamá.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "diploma-mama-foto",
    name: "Diploma Mejor Mamá con Foto",
    price: 55000,
    category: "cuadros-diplomas",
    images: ["images/Diplomas/Diploma_Mamá_Foto.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Porque mamá merece un reconocimiento por todo lo que hace. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• Nombre de la mamá.\n• 1 foto.\n• Nombre de quien entrega el diploma.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },


  /* -------------------------------------------------------------------------
   
  Categoria: Cuadros para Papá
   
  ------------------------------------------------------------------------- */
  {
    id: "papa-01",
    name: "Cuadro Para Papá REF-01",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-papa",
    images: ["images/Papá/M3/Papá_01_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle especial para celebrar a papá y agradecerle por todo su amor, apoyo y enseñanzas. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 3 Fotos.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "papa-02",
    name: "Cuadro Para Papá REF-02",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-papa",
    images: ["images/Papá/M3/Papá_02_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle especial para celebrar a papá y agradecerle por todo su amor, apoyo y enseñanzas. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 4 Fotos.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "papa-03",
    name: "Cuadro Para Papá REF-03",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-papa",
    images: ["images/Papá/M3/Papá_03_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle especial para celebrar a papá y agradecerle por todo su amor, apoyo y enseñanzas. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 4 Fotos.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "papa-04",
    name: "Cuadro Para Papá REF-04",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-papa",
    images: ["images/Papá/M3/Papá_04_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle especial para celebrar a papá y agradecerle por todo su amor, apoyo y enseñanzas. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 9 Fotos.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "papa-05",
    name: "Cuadro Para Papá REF-05",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-papa",
    images: ["images/Papá/M3/Papá_05_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle especial para celebrar a papá y agradecerle por todo su amor, apoyo y enseñanzas. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 12 Fotos.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },
  {
    id: "papa-06",
    name: "Cuadro Para Papá REF-06",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-papa",
    images: ["images/Papá/M3/Papá_06_M3.png", "images/MedidasCuadroIkea_23_32.png"],
    description: "Un detalle especial para celebrar a papá y agradecerle por todo su amor, apoyo y enseñanzas. ❤️ \n\n📸 Para personalizarlo necesitamos:\n\n• 6 Fotos.\n\n📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: true
  },

  /* -------------------------------------------------------------------------
   
  Categoria: Cuadros Álbumes
   
  ------------------------------------------------------------------------- */
  {
    id: "cuadro-1989-ts",
    name: "Cuadro 1989 (TS)",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/1989_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-5202-duki",
    name: "Cuadro 5202 - Duki",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/5202_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-ameri",
    name: "Cuadro Ameri",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/Ameri_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-astroworld",
    name: "Cuadro Astroworld",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/Astroworld_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-cosa-nuestra",
    name: "Cuadro Cosa Nuestra",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/CosaNuestra_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-vida-muerte",
    name: "Cuadro Vida Muerte",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/VidaMuerte_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: true,
    seo: false
  },
  {
    id: "cuadro-dangerous",
    name: "Cuadro Dangerous",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/Dangerous_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-dtmf-bad-bunny",
    name: "Cuadro DTMF - Bad Bunny",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/DTMF_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-en-dormir-sin-madrid",
    name: "Cuadro En Dormir Sin Madrid",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/EnDormirSinMadrid_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-short-n-sweet",
    name: "Cuadro Short N Sweet",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/ShortNSweet_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-estado-de-enlace",
    name: "Cuadro Estado De Enlace",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/EstadoDeEnlace_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-eternal-sunshine",
    name: "Cuadro Eternal Sunshine",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/EternalSunshine_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-Ferxxocalipsis",
    name: "Cuadro Ferxxocalipsis",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/Ferxxocalipsis_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-ferxxo-sky-las-9",
    name: "Cuadro Las 9 de Ferxxo y Sky",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/FerxxoSky_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-flak-daniels",
    name: "Cuadro Flak Daniel's",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/FlakDaniels_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-four-deluxe",
    name: "Cuadro Four Deluxe",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/FourDeluxe_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-hit-me-hard-and-soft",
    name: "Cuadro Hit Me Hard and Soft",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/HitMe_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-hot-space",
    name: "Cuadro Hot Space",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/HotSpace_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-inter-shibuya",
    name: "Cuadro Inter Shibuya",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/Intershibuya_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-l3tra-2",
    name: "Cuadro L3TRA 2",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/L3TRA2_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-la-bomba-de-ziroshima",
    name: "Cuadro La Bomba de Ziroshima",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/LaBombaHiroshima_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-la-nave-del-olvido",
    name: "Cuadro La Nave Del Olvido",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/LaNaveDelOlvido_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-la-nube-en-el-jardin",
    name: "Cuadro La Nube En El Jardin",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/LaNubeEnElJardin_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-las-leyendas-nunca-mueren",
    name: "Cuadro Las Leyendas Nunca Mueren",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/LasLeyendasNuncaMueren_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-nadie-sabe-bad-bunny",
    name: "Cuadro Nadie sabe Lo que va a pasar mañana",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/NadieSabe_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-nectar",
    name: "Cuadro Nectar",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/Nectar_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-oscuro-extasis",
    name: "Cuadro Oscuro Extasis",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/OscuroExtasis_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },
  {
    id: "cuadro-dangerous",
    name: "Cuadro Dangerous",
    price: 67000,
    salePrice: 47000,
    category: "cuadros-albumes",
    images: [
      "images/Albumes/M5/Dangerous_Ikea_M5.png",
      "images/MedidasCuadroIkea_23_32.png"
    ],
    description: "📏 Medidas: 23 × 32 cm\n⚒️ Materiales: Madera sintética y acrílico protector.\n🚚 Envío: 2 a 5 días hábiles.",
    bestseller: false,
    seo: false
  },





  





];

/* -------------------------------------------------------------------------
   3) CIUDADES Y VALORES DE ENVÍO
   -------------------------------------------------------------------------
   Esta es tu "base de datos" de ciudades. Agrega, edita o elimina las
   ciudades a las que despachas, con el valor del envío según la forma de
   pago del envío (anticipado o contraentrega). El carrito usa esta lista
   para calcular el costo automáticamente según lo que elija el cliente.
   - name: nombre de la ciudad (se muestra en el selector)
   - shippingPrepaid: costo de envío si el cliente paga el envío anticipado
   - shippingCOD: costo de envío si el cliente paga el envío contraentrega
------------------------------------------------------------------------- */
const CITIES = [
  { name: "Bogotá",       shippingPrepaid: 18500, shippingCOD: 20750 },
  { name: "Medellín",     shippingPrepaid: 12500, shippingCOD: 14750 },
  { name: "Cali",         shippingPrepaid: 8800, shippingCOD: 11050 },
  { name: "Barranquilla", shippingPrepaid: 18500, shippingCOD: 20750 },
  { name: "Cartagena",    shippingPrepaid: 18500, shippingCOD: 20750 },
  { name: "Bucaramanga",  shippingPrepaid: 18500, shippingCOD: 20750},
  { name: "Pereira",      shippingPrepaid: 18500, shippingCOD: 20750 },
  { name: "Caldas Antioquia", shippingPrepaid: 12500, shippingCOD: 14750 },
  { name: "Otra (Escribir en observaciones)",  shippingPrepaid: 20900, shippingCOD: 23150 }
];

/* -------------------------------------------------------------------------
   4) MÉTODOS DE PAGO (sección "Pagos seguros" en el Inicio)
   -------------------------------------------------------------------------
   Reemplaza el "logo" por la ruta de tu imagen real cuando la tengas
   (guárdala en la carpeta images/, por ejemplo images/logo-nequi.png).
------------------------------------------------------------------------- */
const PAYMENT_METHODS = [
  { name: "Nequi",        logo: "images/LogosPagos/Nequi_Logo_2.png" },
  { name: "Bancolombia",  logo: "images/LogosPagos/Bancolombia_Logo.png" },
  { name: "Daviplata",    logo: "images/LogosPagos/Daviplata_Logo.png" },
  { name: "Bre-B",        logo: "images/LogosPagos/Bre-B_Logo.png" },
  { name: "PayPal",       logo: "images/LogosPagos/Paypal_Logo.png" }
];

/* -------------------------------------------------------------------------
   5) RESEÑAS DE CLIENTES (sección "Lo que dicen nuestros clientes")
   -------------------------------------------------------------------------
   - stars: número del 1 al 5
   - photo: foto del cliente (opcional, puedes dejar el placeholder)
------------------------------------------------------------------------- */
const REVIEWS = [
  {
    name: "Mariana C.",
    photo: "images/reviewer-1.svg",
    stars: 5,
    comment: "El cuadro quedó hermoso, la calidad superó lo que esperaba y llegó en buen tiempo. ¡Totalmente recomendados!"
  },
  {
    name: "Julián R.",
    photo: "images/reviewer-2.svg",
    stars: 5,
    comment: "Pedí un cuadro para el cumpleaños de mi mamá y le encantó. La atención por WhatsApp fue súper rápida."
  },
  {
    name: "Andrea L.",
    photo: "images/reviewer-3.svg",
    stars: 5,
    comment: "Muy buen producto y llegó a tiempo a mi ciudad. Lo volvería a pedir sin duda."
  }
];

/* -------------------------------------------------------------------------
   6) DATOS GENERALES DEL NEGOCIO
------------------------------------------------------------------------- */
const STORE = {
  name: "Fika Store Colombia",
  logo: "images/LogoFikaStore.svg",
  shippingText: "Cuadros Personalizados con Envíos a Colombia ",
  whatsappNumber: "573159159677", // sin "+" y sin espacios
  instagram: "fika_store_col",
  tiktok: "fika_store_col",
  bannerImage: "images/Banner_Inicio_Fika.png",
  bannerTitle: "Cuadros que cuentan tu historia",
  bannerSubtitle: "Personalizados, hechos con amor",
  codTitle: "Valor del Envío Contraentrega",
  codText: "Manejamos envíos a toda Colombia con la opción de pago contraentrega del envío: Pagas el valor del envío cuando recibes tu pedido en la puerta de tu casa"
};

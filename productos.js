const CONFIG_TIENDA = {
  esDemo: false,
  nombre: "Mate, luego existo",
  fraseDestacada: "",
  bio: "Mates, accesorios y acompañamientos para tu mateada. Armá tu pedido online y envialo por WhatsApp.",
  ubicacion: "Pedidos por WhatsApp",
  horario: "Envíos a coordinar con el vendedor",
  textoPromo: "Envíos a coordinar directamente con el vendedor • Armá tu pedido online y envialo por WhatsApp",
  minimoCompra: 0,
  whatsapp: "5491131387333",
  instagram: "mateluegoexistook",
  urlFinal: "https://mateluegoexistook.com.ar",
  urlPortfolio: "https://vkartes.com",
  avatar: "img/mateluegoexisto.jpg",
  categorias: ["MATES", "ACCESORIOS", "ALIMENTOS", "STICKERS"],
  promoBundle: {
    activa: false,
    categoria: "ACCESORIOS",
    cantidadRequerida: 3,
    precioPack: 15000,
    etiquetaDescuento: "Promo x3"
  },
  opcionesEntrega: [
    "A coordinar directamente con el vendedor"
  ]
};

const PRODUCTOS = [
  {
    id: "mate-poligonal-materate",
    nombre: "Mate Poligonal Materate",
    categoria: "MATES",
    precio: 10000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate de PVC con diseño poligonal moderno.",
    imagen: "img/Mate-Poligonal-Materate1.jpg",
    imagenes: [
      "img/Mate-Poligonal-Materate1.jpg",
      "img/Mate-Poligonal-Materate2.jpg"
    ]
  },
  {
    id: "mateava-no-se-lava",
    nombre: "Mateava No se lava",
    categoria: "MATES",
    precio: 8000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate de plástico térmico con tapa incluida.",
    imagen: "img/Mateava-No-se-lava.jpg",
    imagenes: [
      "img/Mateava-No-se-lava.jpg"
    ]
  },
  {
    id: "mate-imperial-coco-pvc",
    nombre: "Mate Imperial Coco PVC",
    categoria: "MATES",
    precio: 15000,
    etiqueta: "",
    agotado: false,
    descripcion: "Estilo imperial en PVC texturado con virola metálica labrada.",
    imagen: "img/Mate-imperial-coco-Pvc1.jpg",
    imagenes: [
      "img/Mate-imperial-coco-Pvc1.jpg",
      "img/Mate-imperial-coco-Pvc2.jpg"
    ]
  },
  {
    id: "mate-camionero",
    nombre: "Mate Camionero",
    categoria: "MATES",
    precio: 20000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate camionero clásico de boca ancha con virola metálica.",
    imagen: "img/Mate-Camionero.jpg",
    imagenes: [
      "img/Mate-Camionero.jpg"
    ]
  },
  {
    id: "poritos",
    nombre: "Poritos",
    categoria: "MATES",
    precio: 5000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mates tipo poro clásicos en variedad de colores.",
    imagen: "img/Poritos.jpg",
    imagenes: [
      "img/Poritos.jpg"
    ]
  },
  {
    id: "mate-galleta",
    nombre: "Mate Galleta",
    categoria: "MATES",
    precio: 33000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate galleta tradicional con aplique central decorativo y base.",
    imagen: "img/Mate-GALLETA.jpg",
    imagenes: [
      "img/Mate-GALLETA.jpg"
    ]
  },
  {
    id: "mate-yuyero",
    nombre: "Mate Yuyero",
    categoria: "MATES",
    precio: 30000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate de madera con compartimento lateral integrado para yuyos o hierbas.",
    imagen: "img/Mate-YUYERO.jpg",
    imagenes: [
      "img/Mate-YUYERO.jpg"
    ]
  },
  {
    id: "mate-torpedo-alpaca-bronce",
    nombre: "Mate Torpedo + Alpaca + Bolas de Bronce",
    categoria: "MATES",
    precio: 60000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate torpedo de cuero cincelado con virola de alpaca y detalles en bronce.",
    imagen: "img/Mate-Torpedo-Alpaca-Bolas-de-Bronce.jpg",
    imagenes: [
      "img/Mate-Torpedo-Alpaca-Bolas-de-Bronce.jpg"
    ]
  },
  {
    id: "mate-cuero-vegano",
    nombre: "Mate Cuero Vegano",
    categoria: "MATES",
    precio: 27000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate forrado en cuero vegano negro con virola metálica labrada.",
    imagen: "img/Mate-Cuero-Vegano1.jpg",
    imagenes: [
      "img/Mate-Cuero-Vegano1.jpg",
      "img/Mate-Cuero-Vegano2.jpg"
    ]
  },
  {
    id: "mate-pezuna",
    nombre: "Mate Pezuña",
    categoria: "MATES",
    precio: 45000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate artesanal estilo pezuña con virola metálica.",
    imagen: "img/Mate-pezuña1.jpg",
    imagenes: [
      "img/Mate-pezuña1.jpg",
      "img/Mate-pezuña2.jpg"
    ]
  },
  {
    id: "mate-tribal-calabaza-alpaca",
    nombre: "Mate Tribal Calabaza Alpaca",
    categoria: "MATES",
    precio: 33000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate de calabaza con grabado tribal y virola de alpaca.",
    imagen: "img/Mate-Tribal-Calabaza-alpaca1.jpg",
    imagenes: [
      "img/Mate-Tribal-Calabaza-alpaca1.jpg",
      "img/Mate-Tribal-Calabaza-alpaca2.jpg"
    ]
  },
  {
    id: "mate-ranchero-algarrobo",
    nombre: "Mate Ranchero Algarrobo",
    categoria: "MATES",
    precio: 31500,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate ranchero de madera de algarrobo con terminación artesanal.",
    imagen: "img/Mate-Ranchero-Algarrobo1.jpg",
    imagenes: [
      "img/Mate-Ranchero-Algarrobo1.jpg",
      "img/Mate-Ranchero-Algarrobo2.jpg"
    ]
  },
  {
    id: "mate-pvc-imperial",
    nombre: "Mate PVC Imperial",
    categoria: "MATES",
    precio: 13000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate imperial de PVC negro resistente con virola labrada.",
    imagen: "img/Mate-Pvc-Imperial1.jpg",
    imagenes: [
      "img/Mate-Pvc-Imperial1.jpg",
      "img/Mate-Pvc-Imperial2.jpg"
    ]
  },
  {
    id: "mate-algarrobo-lustrado-imperial",
    nombre: "Mate Algarrobo Lustrado Imperial",
    categoria: "MATES",
    precio: 34000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate de madera de algarrobo lustrada con virola imperial labrada.",
    imagen: "img/Mate-algarrobo-lustrado-Imperial1.jpg",
    imagenes: [
      "img/Mate-algarrobo-lustrado-Imperial1.jpg",
      "img/Mate-algarrobo-lustrado-Imperial2.jpg"
    ]
  },
  {
    id: "mate-poligonal-manijas",
    nombre: "Mate Poligonal con Manijas",
    categoria: "MATES",
    precio: 5000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate poligonal liviano con asas laterales integradas.",
    imagen: "img/Mate-poligonal.jpg",
    imagenes: [
      "img/Mate-poligonal.jpg"
    ]
  },
  {
    id: "mate-galleta-pvc",
    nombre: "Mate Galleta PVC",
    categoria: "MATES",
    precio: 15000,
    etiqueta: "",
    agotado: false,
    descripcion: "Mate estilo galleta en PVC con grabado en relieve y virola metálica.",
    imagen: "img/Mate-Galleta-Pvc.jpg",
    imagenes: [
      "img/Mate-Galleta-Pvc.jpg"
    ]
  },
  {
    id: "bombilla-acero-inoxidable",
    nombre: "Bombilla Acero Inoxidable",
    categoria: "ACCESORIOS",
    precio: 2500,
    etiqueta: "",
    agotado: false,
    descripcion: "Bombilla clásica de acero inoxidable resistente y fácil de limpiar.",
    imagen: "img/Bombilla-acero-inoxidable.jpg",
    imagenes: [
      "img/Bombilla-acero-inoxidable.jpg"
    ]
  },
  {
    id: "bombilla-no-se-tapa",
    nombre: "Bombilla \"No se tapa\" Acero Inox",
    categoria: "ACCESORIOS",
    precio: 6000,
    etiqueta: "",
    agotado: false,
    descripcion: "Bombilla de acero inoxidable pico de loro con filtro de coco. ¡Intapable!",
    imagen: "img/Bombilla-no-se-tapa-acero-inox1.jpg",
    imagenes: [
      "img/Bombilla-no-se-tapa-acero-inox1.jpg",
      "img/Bombilla-no-se-tapa-acero-inox2.jpg"
    ]
  },
  {
    id: "tapa-latex-cerradora-mate",
    nombre: "Tapa Látex Cerradora de Mate",
    categoria: "ACCESORIOS",
    precio: 8000,
    etiqueta: "",
    agotado: false,
    descripcion: "Tapa flexible de látex marca AFA para transportar el mate sin volcar yerba.",
    imagen: "img/Tapa-Latex-Cerradora-de-Mate1.jpg",
    imagenes: [
      "img/Tapa-Latex-Cerradora-de-Mate1.jpg",
      "img/Tapa-Latex-Cerradora-de-Mate.jpg"
    ]
  },
  {
    id: "limpiador-de-bombilla",
    nombre: "Limpiador de Bombilla",
    categoria: "ACCESORIOS",
    precio: 1000,
    etiqueta: "",
    agotado: false,
    descripcion: "Cepillo limpiador flexible para mantener el interior de la bombilla impecable.",
    imagen: "img/Limpiador-de-bombilla.jpg",
    imagenes: [
      "img/Limpiador-de-bombilla.jpg"
    ]
  },
  {
    id: "cierra-paquete-clip-tapa-rosca",
    nombre: "Cierra Paquete Clip c/ Tapa Rosca",
    categoria: "ACCESORIOS",
    precio: 3000,
    etiqueta: "",
    agotado: false,
    descripcion: "Clip hermético con pico vertedor y tapa a rosca para paquetes de yerba.",
    imagen: "img/Cierra-Paquete-Clip-con-tapa-Rosca1.jpg",
    imagenes: [
      "img/Cierra-Paquete-Clip-con-tapa-Rosca1.jpg",
      "img/Cierra-Paquete-Clip-con-tapa-Rosca2.jpg"
    ]
  },
  {
    id: "filtro-bombilla-x2",
    nombre: "Filtro para Bombilla de Mate x 2",
    categoria: "ACCESORIOS",
    precio: 1000,
    etiqueta: "",
    agotado: false,
    descripcion: "Pack por 2 filtros descartables/reutilizables para evitar el paso de polvo de yerba.",
    imagen: "img/Filtro-para-bombilla-de-mate-x-2.jpg",
    imagenes: [
      "img/Filtro-para-bombilla-de-mate-x-2.jpg"
    ]
  },
  {
    id: "luz-led-matera",
    nombre: "Luz LED Matera",
    categoria: "ACCESORIOS",
    precio: 5000,
    etiqueta: "Nuevo",
    agotado: false,
    descripcion: "Luz LED portátil que se sujeta a la bombilla; ilumina el interior del mate para cebar de noche o en viajes.",
    imagen: "img/Luz-Led-Matera1.jpg",
    imagenes: [
      "img/Luz-Led-Matera1.jpg",
      "img/Luz-Led-Matera2.jpg"
    ]
  },
  {
    id: "cosito-del-mate",
    nombre: "\"Cosito\" del Mate",
    categoria: "ACCESORIOS",
    precio: 12000,
    etiqueta: "Nuevo",
    agotado: false,
    descripcion: "Accesorio de acero inoxidable adaptable a cualquier bombilla para regular la caída del agua y evitar que la yerba se lave rápido.",
    imagen: "img/Cosito-del-mate1.jpg",
    imagenes: [
      "img/Cosito-del-mate1.jpg",
      "img/Cosito-del-mate2.jpg",
      "img/Cosito-del-mate3.jpg"
    ]
  },
  {
    id: "termo-mate-todo-en-uno",
    nombre: "Termo Mate Todo en Uno",
    categoria: "ACCESORIOS",
    precio: 30000,
    etiqueta: "",
    agotado: false,
    descripcion: "Termo matero todo en 1 práctico y portátil, ideal para el trabajo y los viajes.",
    imagen: "img/Termo-Mate-todo-en-uno1.jpg",
    imagenes: [
      "img/Termo-Mate-todo-en-uno1.jpg",
      "img/Termo-Mate-todo-en-uno2.jpg"
    ]
  },
  {
    id: "turron-de-mani-x5",
    nombre: "Turrón de Maní (Pack x 5)",
    categoria: "ALIMENTOS",
    precio: 1000,
    etiqueta: "",
    agotado: false,
    descripcion: "Pack por 5 unidades de turrón de maní clásico para acompañar la mateada.",
    imagen: "img/Turron-de-maní-x-5.jpg",
    imagenes: [
      "img/Turron-de-maní-x-5.jpg"
    ]
  },
  {
    id: "pack-de-cubanitos",
    nombre: "Pack de Cubanitos",
    categoria: "ALIMENTOS",
    precio: 2000,
    etiqueta: "",
    agotado: false,
    descripcion: "Pack de cubanitos listos para rellenar, ideales para acompañar el mate.",
    imagen: "img/pack-de-cubanitos.jpg",
    imagenes: [
      "img/pack-de-cubanitos.jpg"
    ]
  },
  {
    id: "cubanitos-rellenos",
    nombre: "Cubanitos Rellenos (c/u)",
    categoria: "ALIMENTOS",
    precio: 1000,
    etiqueta: "",
    agotado: false,
    descripcion: "Precio por unidad. Cubanitos rellenos o para rellenar en el momento, ideales para eventos y meriendas.",
    imagen: "img/cubanitos-rellenos.jpg",
    imagenes: [
      "img/cubanitos-rellenos.jpg"
    ]
  }
];

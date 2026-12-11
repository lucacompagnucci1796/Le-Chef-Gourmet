/* LE CHEF GOURMET · Aquí se cambian precios, platos, contacto y datos pendientes.
   Un dato vacío ("") no se muestra: no se inventa nada. */
window.CHEF = {
  whatsapp: "573215382583",
  telefono: "+57 321 538 2583",
  instagram: "https://www.instagram.com/le.chefgourmet",
  /* Chef: al llenar estos campos aparecen en la sección "Le chef" */
  chef: {
    nombre:"Florent Villard", foto:"",   // foto pendiente
    entrada:"Una historia que se cocina con el corazón.",
    historia:[
      "Entre las montañas de los Alpes franceses, en un pequeño pueblo donde la cocina era parte de la vida familiar, comenzó la historia de Florent Villard.",
      "Sus primeros recuerdos gastronómicos nacen alrededor de las mesas de sus abuelas. Entre recetas transmitidas de generación en generación, aromas familiares y largas horas en la cocina, descubrió la riqueza de la tradición francesa, las influencias italianas y, sobre todo, algo que marcaría para siempre su manera de cocinar: el amor de preparar algo especial para los demás.",
      "Con el tiempo, el destino lo llevó a recorrer el mundo. Vivió en distintos países de Europa, África y América que se convirtieron en escenarios de nuevos encuentros, sabores, ingredientes y culturas que ampliaron su mirada sobre la gastronomía.",
      "El camino lo trajo a Colombia, una tierra de extraordinaria riqueza, donde encontró una cultura que lo cautivó, productos que despertaron su creatividad y personas que lo hicieron sentir en casa. Fue aquí, en Rionegro, donde decidió echar raíces y dar vida a una nueva etapa de su historia.",
      "Hoy, en cada preparación de LE CHEF GOURMET se encuentran esos recuerdos y experiencias: la sensibilidad de la cocina francesa, la tradición italiana de la pasta artesanal y la calidez de aquellas cocinas familiares donde todo comienza con buenos ingredientes y mucho cariño.",
      "Una cocina que reúne dos mundos, respeta sus raíces y celebra los sabores de esta tierra.",
      "Porque detrás de cada plato hay una historia, y detrás de cada historia, una pasión por compartir.",
      "<em class=\"bienvenue\">Bienvenue à notre table.</em>"
    ]
  },

  /* Portada: para usar video, copie el archivo en public/video/ y escriba su ruta */
  video: "public/video/pasta-h.mp4",        // computador (horizontal)
  videoMovil: "public/video/pasta-v.mp4",   // celular (vertical)

  diaPasta: "martes",        // día de pasta fresca para llevar
  precioEmpanada: 3500,

  /* Datos de la ficha de Google Maps, consultados el 10/12/2026. Confirmar con el chef. */
  direccion: "Cl. 25 #54-21, Rionegro, Antioquia",
  horario: ["Martes a sábado: 12:30 a 9:00 p. m.", "Domingo: 3:00 a 9:00 p. m."],
  /* Horas por día para validar reservas (0 = domingo). Un día sin dato = cerrado. */
  atencion: { 0:["15:00","21:00"], 2:["12:30","21:00"], 3:["12:30","21:00"], 4:["12:30","21:00"], 5:["12:30","21:00"], 6:["12:30","21:00"] },
  google: { nota:5, total:15, fecha:"diciembre de 2026",
    ver:"https://maps.google.com/?cid=12127083803271203358",
    opinar:"https://search.google.com/local/writereview?placeid=ChIJcY8qS-6fRo4RHopfj3cOTKg" },

  /* Reseñas REALES copiadas de Google, con permiso. Ej.: { texto:"…", autor:"Nombre", estrellas:5 } */
  resenas: [
    { texto: "La comida es muy buena, la carta trae opciones de platos franceses e italianos, el servicio por parte del chef es muy bueno y tienes la oportunidad de disfrutar pasta artesanal muy deliciosa hecha ahí mismo en el restaurante.", autor: "David Olarte", estrellas: 5 },
    { texto: "El lugar es simplemente maravilloso, ver como preparan la pasta, la excelente atención de las personas que trabajan allí, de verdad es mágico. La comida es deliciosa, ¡de verdad que es lo mejor que he probado en la vida! Si les ofrecen el postre, acepten, es delicioso.", autor: "Michel Arias Ortiz", estrellas: 5 },
    { texto: "Qué delicia, una verdadera experiencia y gente maravillosa.", autor: "Santiago Molina", estrellas: 5 },
    { texto: "La mejor comida de la ciudad. No encontrarás un chef mejor en ningún otro lugar. ¡La mejor lasaña que he comido en Colombia!", autor: "Harvey Kaplan", estrellas: 5 },
    { texto: "Excelente lugar y experiencia, la persona que atiende es muy amable, su comida es deliciosa preparada en el momento…", autor: "Brayan Restrepo Duque", estrellas: 5 }
  ],

  /* Puntos de la foto de la cocotte (x, y en %) */
  ingredientes: [
    { x:31, y:69, n:"La res", t:"Trozos de res cocinados lentamente hasta quedar tiernos." },
    { x:22, y:30, n:"El vino tinto", t:"La base del guiso: la res se cuece despacio en vino tinto." },
    { x:54, y:24, n:"La zanahoria", t:"Aporta dulzor y color al fondo de cocción." },
    { x:28, y:57, n:"Los champiñones", t:"Absorben la salsa y suman textura." },
    { x:56, y:47, n:"Las hierbas", t:"Hierbas aromáticas que perfuman todo el guiso." }
  ],

  /* disponible: false oculta un plato sin borrarlo */
  carta: [
    { id:"francais", nombre:"Classique français", es:"La cocina francesa", platos:[
      { n:"Bœuf Bourguignon", p:31000, img:"bourguignon", d:"Guiso clásico de res cocinado lentamente en vino tinto con zanahoria, cebolla, champiñones y hierbas aromáticas.", x:"A elección con arroz o con nuestra pasta artesanal." },
      { n:"Salmón en papillote", p:45000, img:"salmon", d:"Filete de salmón horneado en papillote con zanahoria y pimentón salteados al wok, bañado en salsa beurre blanc.", x:"A elección con arroz o pasta." },
      { n:"Lord Poulet", p:22000, img:"poulet", d:"Sándwich en baguette con pollo, tomate y dos quesos gratinados al horno, con salsa de la casa de tomate cherry o pimentón.", x:"Con papas caseras naturales o a las finas hierbas: +$5.000." },
      { n:"Porción de papas, 300 g", p:10000, d:"Naturales o a las finas hierbas." }
    ]},
    { id:"italien", nombre:"Artisan italien", es:"Pastas hechas en casa", platos:[
      { n:"Pâtes pollo", p:25000, img:"pates-pollo", d:"Tagliatelle artesanal con trozos de pollo, en salsa de la casa de pimentón o tomate cherry." },
      { n:"Pâtes camarones", p:31000, img:"pates-camarones", d:"Tagliatelle artesanal con camarones en salsa de ajo, cebolla, tomate y paprika ahumada." },
      { n:"Pâtes noir camarones", p:33000, img:"pates-noir", d:"Tagliatelle a la tinta de calamar con camarones en salsa de ajo, cebolla, tomate y paprika ahumada." },
      { n:"Lasagna bolognesa", p:26000, img:"lasagna", d:"Capas de pasta artesanal con salsa boloñesa y bechamel, gratinada con queso americano semimadurado.", x:"Porción de pan baguette: +$5.000." }
    ]},
    { id:"desserts", nombre:"Desserts", es:"Los postres", platos:[
      { n:"Mousse française", p:7000, img:"mousse", d:"Suave y aireada. Classique (limón y naranja) o parfait (maracuyá y naranja), según disponibilidad." },
      { n:"Classique cookie", p:3000, img:"cookie", d:"Galleta con chips de chocolate y un toque de ralladura de limón." },
      { n:"Brownie", p:5000, img:"brownie", d:"Chocolate en polvo y en pasta, mantequilla y un toque aromático de maracuyá." },
      { n:"Petit tiramisú", p:4000, img:"tiramisu", d:"Galleta bañada en café, crema de mascarpone y chocolate en polvo." },
      { n:"Macaron", p:5000, img:"macaron", d:"Galleta francesa de harina de almendras con relleno cremoso de frutas." }
    ]},
    { id:"fraiches", nombre:"Boissons fraîches", es:"Bebidas frías", platos:[
      { n:"Soda saborizada", p:9000, img:"sodas", d:"Frutos amarillos, rojos o tamarindo en concentrado natural." },
      { n:"Jugo natural en agua", p:7000, d:"Fresa, lulo, tamarindo, mango o guanábana." },
      { n:"Jugo natural en leche", p:9000 },
      { n:"Limonada de coco o piña colada", p:11000, img:"limonada" },
      { n:"Limonada coco café", p:12000 },
      { n:"Hatsu", p:9000, img:"botellas", d:"Amarillo o morado." },
      { n:"Tres Cordilleras", p:11000 },
      { n:"Pilsen", p:6000 },
      { n:"Copa de vino", p:14000 },
      { n:"Soda", p:4000 },
      { n:"Coca-Cola personal", p:4500 },
      { n:"Coca-Cola mediana", p:7000 }
    ]},
    { id:"chaudes", nombre:"Boissons chaudes", es:"Bebidas calientes", platos:[
      { n:"Café", p:3000, img:"cafe" },
      { n:"Café au lait", p:5000, img:"cafe-postre" },
      { n:"Capuchino", p:7000 },
      { n:"Aromática", p:7000, img:"aromatica", d:"Frutos amarillos, rojos o tamarindo en concentrado natural." }
    ]}
  ],

  /* [foto, título, filtro] */
  galeria: [
    ["pates-noir-alto","Pâtes noir camarones","Pastas"],
    ["mousse-entera","Mousse de cítricos","Postres"],
    ["bourguignon","Bœuf Bourguignon","Clásicos"],
    ["sodas","Sodas saborizadas","Bebidas"],
    ["lasagna","Lasagna bolognesa","Pastas"],
    ["salmon","Salmón en papillote","Clásicos"],
    ["tiramisu","Petit tiramisú","Postres"],
    ["pates-camarones","Pâtes camarones","Pastas"],
    ["cafe-postre","Café y mousse","Bebidas"],
    ["macaron","Macarons","Postres"],
    ["pates-pollo","Pâtes pollo","Pastas"],
    ["limonada","Limonada","Bebidas"],
    ["poulet","Lord Poulet","Clásicos"],
    ["cookie","Classique cookie","Postres"],
    ["brownie","Brownie","Postres"],
    ["empanadas","Empanaditas","Clásicos"]
  ]
};

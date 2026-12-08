// 20 imágenes exclusivas SOLO para el carrusel superior (ninguna se repite en los locales)
const CARRUSEL_CATEGORIAS = {
  "Tiendas de Abarrotes": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80",
  "Pollerías": "https://images.unsplash.com/photo-1606728035253-49e8a23146de?auto=format&fit=crop&w=1000&q=80",
  "Carnicerías": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80",
  "Antojitos Mexicanos": "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=1000&q=80",
  "Tortillerías": "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1000&q=80",
  "Locales de Ropa": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
  "Fruterías": "https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=1000&q=80",
  "Farmacias": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=1000&q=80",
  "Dulcerías": "https://images.unsplash.com/photo-1516747773440-e114ee0d3c07?auto=format&fit=crop&w=1000&q=80",
  "Zapatería": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80",
  "Joyería": "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=80",
  "Jugueterías": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1000&q=80",
  "Tienda de Regalos": "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=1000&q=80",
  "Jarcerías": "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1000&q=80",
  "Estética": "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=80",
  "Venta de Telas": "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80",
  "Veterinarias": "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80",
  "Taller de Relojes": "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1000&q=80",
  "Electrónica": "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1000&q=80",
  "Baños Públicos": "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80"
};

const LOCALES_MERCADO = {
  // === 1. TIENDAS DE ABARROTES (6 locales — 18 fotos únicas) ===
  ab1: {
    nombre: 'Abarrotes "Don José"',
    cat: "Tiendas de Abarrotes",
    grupo: "alimentos",
    icono: "🛒",
    color: "#E53935",
    gal: [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Don José Martínez",
    ubicacion: "Pasillo 1, Local #01",
    horario: "Lun a Dom: 7:00 AM – 7:00 PM",
    tel: "5512345601",
    correo: "donjose.ab1@mercadolaaurora.com",
    desc: "Surtido completo de despensa, granos y semillas a granel con peso exacto.",
    productos: ["Frijol Flor de Mayo (kg)", "Arroz Súper Extra (kg)", "Azúcar Estándar (kg)", "Aceite Comestible 1L", "Huevo Blanco por Kilo"]
  },
  ab2: {
    nombre: 'Abarrotes "La Esquina"',
    cat: "Tiendas de Abarrotes",
    grupo: "alimentos",
    icono: "🛒",
    color: "#E53935",
    gal: [
      "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Esperanza Ruiz",
    ubicacion: "Pasillo 1, Local #04",
    horario: "Lun a Dom: 7:00 AM – 6:30 PM",
    tel: "5512345602",
    correo: "laesquina.ab2@mercadolaaurora.com",
    desc: "Lácteos, quesos frescos de rancho, embutidos, panadería y productos básicos.",
    productos: ["Queso Oaxaca Fresco", "Crema Ácida de Rancho", "Jamón de Pierna", "Leche Entera 1L", "Pan de Dulce Tradicional"]
  },
  ab3: {
    nombre: 'Miscelánea "El Ahorro"',
    cat: "Tiendas de Abarrotes",
    grupo: "alimentos",
    icono: "🛒",
    color: "#E53935",
    gal: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Fernando Castro",
    ubicacion: "Pasillo 2, Local #07",
    horario: "Lun a Sáb: 7:30 AM – 7:00 PM",
    tel: "5512345603",
    correo: "elahorro.ab3@mercadolaaurora.com",
    desc: "Precios de mayoreo y menudeo en aceites, azúcar, frijol y enlatados.",
    productos: ["Costal de Azúcar / Frijol", "Atún en Agua / Aceite", "Sopas de Pasta", "Papel Higiénico Paquete", "Refrescos Familiares"]
  },
  ab4: {
    nombre: 'Abarrotes "La Guadalupana"',
    cat: "Tiendas de Abarrotes",
    grupo: "alimentos",
    icono: "🛒",
    color: "#E53935",
    gal: [
      "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599909533681-74082b47c2d0?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Familia Mendoza",
    ubicacion: "Pasillo 2, Local #11",
    horario: "Lun a Dom: 7:00 AM – 6:30 PM",
    tel: "5512345604",
    correo: "guadalupana.ab4@mercadolaaurora.com",
    desc: "Chiles secos, especias, mole artesanal en pasta y semillas.",
    productos: ["Chile Guajillo y Ancho", "Mole Almendrado en Pasta", "Pepita y Ajonjolí", "Canela en Raja", "Jamaica y Tamarindo"]
  },
  ab5: {
    nombre: 'Mini Súper "El Centro"',
    cat: "Tiendas de Abarrotes",
    grupo: "alimentos",
    icono: "🛒",
    color: "#E53935",
    gal: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Lic. Alejandro Solís",
    ubicacion: "Pasillo 3, Local #14",
    horario: "Lun a Dom: 8:00 AM – 7:00 PM",
    tel: "5512345605",
    correo: "elcentro.ab5@mercadolaaurora.com",
    desc: "Pan de dulce tradicional, abarrotes selectos y bebidas frías.",
    productos: ["Despensa Completa", "Bebidas Frías", "Lácteos y Yogures", "Galletas y Cereales", "Artículos de Higiene"]
  },
  ab6: {
    nombre: 'Abarrotes "San Judas"',
    cat: "Tiendas de Abarrotes",
    grupo: "alimentos",
    icono: "🛒",
    color: "#E53935",
    gal: [
      "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1569288052389-dac9b01c9c05?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Martha Morales",
    ubicacion: "Pasillo 3, Local #19",
    horario: "Lun a Dom: 7:30 AM – 6:30 PM",
    tel: "5512345606",
    correo: "sanjudas.ab6@mercadolaaurora.com",
    desc: "Huevo fresco de granja por kilo o reja y productos básicos diarios.",
    productos: ["Huevo de Granja", "Aceite y Manteca", "Enlatados Variados", "Café de Grano y Soluble", "Veladoras y Cerillos"]
  },

  // === 2. POLLERÍAS (3 locales — 9 fotos únicas) ===
  po1: {
    nombre: 'Pollería "El Buen Sabor"',
    cat: "Pollerías",
    grupo: "alimentos",
    icono: "🍗",
    color: "#F57C00",
    gal: [
      "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615937691194-97dbd3f3dc29?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Don Roberto Hernández",
    ubicacion: "Pasillo 1, Local #10",
    horario: "Lun a Dom: 7:00 AM – 5:30 PM",
    tel: "5512345610",
    correo: "buensabor.po1@mercadolaaurora.com",
    desc: "Pollo fresco destazado al momento y aplanado gratis al gusto.",
    productos: ["Pechuga Entera / Aplanada", "Pierna y Muslo", "Retazo para Caldo", "Alitas Frescas", "Pollo Entero Limpio"]
  },
  po2: {
    nombre: 'Pollería "La Pechuga de Oro"',
    cat: "Pollerías",
    grupo: "alimentos",
    icono: "🍗",
    color: "#F57C00",
    gal: [
      "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Guadalupe Torres",
    ubicacion: "Pasillo 1, Local #13",
    horario: "Lun a Dom: 7:00 AM – 5:30 PM",
    tel: "5512345611",
    correo: "pechugaoro.po2@mercadolaaurora.com",
    desc: "Especialidad en pechuga sin hueso, milanesa delgada y fajitas.",
    productos: ["Milanesa de Pechuga", "Fajitas de Pollo", "Pechuga Molida", "Nuggets Caseros", "Menudencias Frescas"]
  },
  po3: {
    nombre: 'Pollería "Los Tres Hermanos"',
    cat: "Pollerías",
    grupo: "alimentos",
    icono: "🍗",
    color: "#F57C00",
    gal: [
      "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Hnos. Vázquez",
    ubicacion: "Pasillo 2, Local #16",
    horario: "Lun a Dom: 7:00 AM – 6:00 PM",
    tel: "5512345612",
    correo: "treshermanos.po3@mercadolaaurora.com",
    desc: "Pollo criollo y de granja con kilos exactos garantizados.",
    productos: ["Pollo Criollo Amarillo", "Muslo Deshuesado", "Pechuga con Hueso", "Alas Adobadas", "Caldo Concentrado"]
  },

  // === 3. CARNICERÍAS (5 locales — 15 fotos únicas) ===
  ca1: {
    nombre: 'Carnicería "La Suprema"',
    cat: "Carnicerías",
    grupo: "alimentos",
    icono: "🥩",
    color: "#B71C1C",
    gal: [
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Manuel Ortiz",
    ubicacion: "Pasillo 1, Local #12",
    horario: "Lun a Dom: 7:00 AM – 6:00 PM",
    tel: "5512345615",
    correo: "lasuprema.ca1@mercadolaaurora.com",
    desc: "Cortes finos de res, diezmillo, sirloin y chorizo casero.",
    productos: ["Bistec de Res Suave", "Diezmillo y Sirloin", "Carne Molida Especial", "Chorizo Casero", "Costilla Cargada"]
  },
  ca2: {
    nombre: 'Carnicería "El Novillo"',
    cat: "Carnicerías",
    grupo: "alimentos",
    icono: "🥩",
    color: "#B71C1C",
    gal: [
      "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Don Enrique Vargas",
    ubicacion: "Pasillo 1, Local #15",
    horario: "Lun a Dom: 7:00 AM – 6:00 PM",
    tel: "5512345616",
    correo: "elnovillo.ca2@mercadolaaurora.com",
    desc: "Carne de res y cerdo fresca del día, molida al instante.",
    productos: ["Lomo y Pierna de Cerdo", "Costilla de Puerco", "Bistec Bola / Aguayón", "Chambarete con Hueso", "Molida Mixta"]
  },
  ca3: {
    nombre: 'Carnicería "San Martín"',
    cat: "Carnicerías",
    grupo: "alimentos",
    icono: "🥩",
    color: "#B71C1C",
    gal: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Héctor Aguilar",
    ubicacion: "Pasillo 2, Local #20",
    horario: "Lun a Dom: 7:30 AM – 6:00 PM",
    tel: "5512345617",
    correo: "sanmartin.ca3@mercadolaaurora.com",
    desc: "Especialidad en carne para asar, arrachera marinada y costilla.",
    productos: ["Arrachera Marinada", "T-Bone y Rib Eye", "Chorizo Argentino", "Longaniza Roja y Verde", "Chistorra"]
  },
  ca4: {
    nombre: 'Carnicería "La Especial"',
    cat: "Carnicerías",
    grupo: "alimentos",
    icono: "🥩",
    color: "#B71C1C",
    gal: [
      "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588347818036-558601350947?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Familia Cruz",
    ubicacion: "Pasillo 2, Local #23",
    horario: "Lun a Dom: 7:00 AM – 5:30 PM",
    tel: "5512345618",
    correo: "laespecial.ca4@mercadolaaurora.com",
    desc: "Chicharrón prensado, manteca pura de cerdo y cortes al gusto.",
    productos: ["Chicharrón Prensado", "Manteca Pura de Cerdo", "Maciza y Surtida", "Espinazo de Cerdo", "Milanesa de Res"]
  },
  ca5: {
    nombre: 'Carnicería "El Toro Bravo"',
    cat: "Carnicerías",
    grupo: "alimentos",
    icono: "🥩",
    color: "#B71C1C",
    gal: [
      "https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504973960431-1c467e159aa4?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Ricardo Domínguez",
    ubicacion: "Pasillo 3, Local #24",
    horario: "Lun a Dom: 7:00 AM – 6:00 PM",
    tel: "5512345619",
    correo: "torobravo.ca5@mercadolaaurora.com",
    desc: "Bistec suave, retazo para caldo y cecina natural.",
    productos: ["Cecina Natural", "Cecina Enchilada", "Falda para Deshebrar", "Retazo con Hueso", "Hígado y Panza"]
  },

  // === 4. ANTOJITOS MEXICANOS (3 locales — 9 fotos únicas) ===
  an1: {
    nombre: 'Antojitos "Doña Mary"',
    cat: "Antojitos Mexicanos",
    grupo: "alimentos",
    icono: "🌮",
    color: "#E64A19",
    gal: [
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Doña María Elena",
    ubicacion: "Área Comida, Local #02",
    horario: "Lun a Dom: 8:00 AM – 5:30 PM",
    tel: "5512345620",
    correo: "donamary.an1@mercadolaaurora.com",
    desc: "Quesadillas hechas a mano al comal, sopes y pozole rojo.",
    productos: ["Quesadillas de Huitlacoche / Flor", "Sopes con Bistec o Pollo", "Pozole Rojo Tradicional", "Tostadas de Pata y Tinga", "Café de Olla"]
  },
  an2: {
    nombre: 'Gorditas y Quesadillas "El Comal"',
    cat: "Antojitos Mexicanos",
    grupo: "alimentos",
    icono: "🌮",
    color: "#E64A19",
    gal: [
      "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Silvia Reyes",
    ubicacion: "Área Comida, Local #05",
    horario: "Lun a Dom: 8:00 AM – 5:30 PM",
    tel: "5512345621",
    correo: "elcomal.an2@mercadolaaurora.com",
    desc: "Gorditas de chicharrón prensado, pambazos y aguas frescas naturales.",
    productos: ["Gorditas de Chicharrón", "Pambazos de Papa con Longaniza", "Huaraches con Costilla", "Agua de Horchata y Jamaica", "Flan Napolitano"]
  },
  an3: {
    nombre: 'Cocina y Antojitos "La Sazón"',
    cat: "Antojitos Mexicanos",
    grupo: "alimentos",
    icono: "🌮",
    color: "#E64A19",
    gal: [
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Chef Laura Díaz",
    ubicacion: "Área Comida, Local #08",
    horario: "Lun a Sáb: 8:30 AM – 5:30 PM",
    tel: "5512345622",
    correo: "lasazon.an3@mercadolaaurora.com",
    desc: "Tacos de guisado, enchiladas verdes y comida corrida diaria.",
    productos: ["Comida Corrida (3 tiempos)", "Enchiladas Suizas y Verdes", "Chilaquiles con Pollo o Huevo", "Tacos de Guisado Casero", "Consomé de Pollo"]
  },

  // === 5. TORTILLERÍAS (2 locales — 6 fotos únicas) ===
  to1: {
    nombre: 'Tortillería "El Maizal"',
    cat: "Tortillerías",
    grupo: "alimentos",
    icono: "🫓",
    color: "#FBC02D",
    gal: [
      "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1604467715878-83e57e8bc129?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Familia Ramírez",
    ubicacion: "Pasillo 2, Local #05",
    horario: "Lun a Dom: 6:30 AM – 6:30 PM",
    tel: "5512345625",
    correo: "elmaizal.to1@mercadolaaurora.com",
    desc: "Tortilla de maíz 100% nixtamalizado y masa fresca para tamales.",
    productos: ["Tortilla Caliente por Kilo", "Masa Fresca Nixtamalizada", "Masa Preparada para Tamales", "Tortilla Taquera", "Salsa Roja y Verde"]
  },
  to2: {
    nombre: 'Tortillería "La Espiga Dorada"',
    cat: "Tortillerías",
    grupo: "alimentos",
    icono: "🫓",
    color: "#FBC02D",
    gal: [
      "https://images.unsplash.com/photo-1582169296194-e4d644c48063?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Gustavo Peña",
    ubicacion: "Pasillo 4, Local #29",
    horario: "Lun a Dom: 7:00 AM – 6:00 PM",
    tel: "5512345626",
    correo: "espigadorada.to2@mercadolaaurora.com",
    desc: "Tortilla blanca, maíz azul, para taco y totopos crujientes.",
    productos: ["Tortilla de Maíz Azul", "Totopos Caseros", "Tostadas Horneadas", "Tortilla para Enchiladas", "Maíz Pozolero Precocido"]
  },

  // === 6. LOCALES DE ROPA (3 locales — 9 fotos únicas) ===
  ro1: {
    nombre: 'Moda Urbana "El Estilo"',
    cat: "Locales de Ropa",
    grupo: "comercio",
    icono: "👕",
    color: "#1A237E",
    gal: [
      "https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Andrea López",
    ubicacion: "Pasillo 4, Local #31",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345630",
    correo: "elestilo.ro1@mercadolaaurora.com",
    desc: "Jeans de mezclilla, playeras de algodón y sudaderas juveniles.",
    productos: ["Pantalones de Mezclilla", "Playeras Estampadas y Lisas", "Sudaderas con Capucha", "Chamarras de Temporada", "Gorras y Cinturones"]
  },
  ro2: {
    nombre: 'Novedades "La Elegancia"',
    cat: "Locales de Ropa",
    grupo: "comercio",
    icono: "👕",
    color: "#1A237E",
    gal: [
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Beatriz Ríos",
    ubicacion: "Pasillo 4, Local #33",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345631",
    correo: "laelegancia.ro2@mercadolaaurora.com",
    desc: "Blusas, vestidos, pantalones de vestir y ropa de dama.",
    productos: ["Blusas Casuales y Formales", "Vestidos de Temporada", "Pantalones de Vestir", "Suéteres y Cardigans", "Ropa Interior y Calcetería"]
  },
  ro3: {
    nombre: 'Ropa Infantil "Pequeños"',
    cat: "Locales de Ropa",
    grupo: "comercio",
    icono: "👕",
    color: "#1A237E",
    gal: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Mónica Salazar",
    ubicacion: "Pasillo 4, Local #36",
    horario: "Lun a Dom: 9:00 AM – 6:00 PM",
    tel: "5512345632",
    correo: "pequenos.ro3@mercadolaaurora.com",
    desc: "Conjuntos para bebés, niños y uniformes escolares completos.",
    productos: ["Conjuntos para Bebé", "Pants y Playeras Infantiles", "Uniformes Escolares", "Calcetas y Mallas Escolares", "Pijamas Infantiles"]
  },

  // === 7. FRUTERÍAS (5 locales — 15 fotos únicas) ===
  fr1: {
    nombre: 'Frutería "La Huerta"',
    cat: "Fruterías",
    grupo: "alimentos",
    icono: "🍎",
    color: "#2E7D32",
    gal: [
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Don José Luis",
    ubicacion: "Pasillo 2, Local #18",
    horario: "Lun a Dom: 7:00 AM – 6:30 PM",
    tel: "5512345635",
    correo: "lahuerta.fr1@mercadolaaurora.com",
    desc: "Aguacate Hass al punto, jitomate, cebolla y fruta de temporada.",
    productos: ["Aguacate Hass", "Jitomate Saladet y Bola", "Cebolla Blanca y Morada", "Plátano Chiapas", "Mango Ataulfo / Manila"]
  },
  fr2: {
    nombre: 'Frutas y Verduras "El Campo"',
    cat: "Fruterías",
    grupo: "alimentos",
    icono: "🍎",
    color: "#2E7D32",
    gal: [
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Juana Campos",
    ubicacion: "Pasillo 2, Local #21",
    horario: "Lun a Dom: 7:00 AM – 6:30 PM",
    tel: "5512345636",
    correo: "elcampo.fr2@mercadolaaurora.com",
    desc: "Verduras frescas diarias, hierbas de olor y cítricos jugosos.",
    productos: ["Cilantro, Perejil y Epazote", "Lechuga Romana y Orejona", "Brócoli y Coliflor", "Chiles Serranos y Jalapeños", "Espinacas y Acelgas"]
  },
  fr3: {
    nombre: 'Frutería "Los Cítricos"',
    cat: "Fruterías",
    grupo: "alimentos",
    icono: "🍎",
    color: "#2E7D32",
    gal: [
      "https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Oscar Benítez",
    ubicacion: "Pasillo 3, Local #26",
    horario: "Lun a Dom: 7:30 AM – 6:00 PM",
    tel: "5512345637",
    correo: "loscitricos.fr3@mercadolaaurora.com",
    desc: "Naranja para jugo, limón con semilla, papaya, piña y sandía dulce.",
    productos: ["Naranja Valenciana", "Limón Colima y Sin Semilla", "Papaya Maradol Dulce", "Piña Miel", "Sandía y Melón"]
  },
  fr4: {
    nombre: 'Verdulería "La Cosecha"',
    cat: "Fruterías",
    grupo: "alimentos",
    icono: "🍎",
    color: "#2E7D32",
    gal: [
      "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Familia Ortega",
    ubicacion: "Pasillo 3, Local #28",
    horario: "Lun a Dom: 7:00 AM – 6:00 PM",
    tel: "5512345638",
    correo: "lacosecha.fr4@mercadolaaurora.com",
    desc: "Papa, zanahoria, calabaza y nopales limpios picados al momento.",
    productos: ["Nopales Limpios y Picados", "Papa Blanca y Cambray", "Zanahoria y Chayote", "Calabacita Italiana", "Ejotes y Chícharos"]
  },
  fr5: {
    nombre: 'Frutería "Selecta"',
    cat: "Fruterías",
    grupo: "alimentos",
    icono: "🍎",
    color: "#2E7D32",
    gal: [
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Daniel Mora",
    ubicacion: "Pasillo 1, Local #06",
    horario: "Lun a Dom: 7:30 AM – 6:30 PM",
    tel: "5512345639",
    correo: "selecta.fr5@mercadolaaurora.com",
    desc: "Manzana gala, uva sin semilla, fresa fresca y fruta picada.",
    productos: ["Manzana Gala y Golden", "Uva Verde y Roja", "Fresa Fresca", "Guayaba y Durazno", "Vasos de Fruta Preparada"]
  },

  // === 8. FARMACIAS (3 locales — 9 fotos únicas) ===
  fa1: {
    nombre: 'Farmacia "San Rafael"',
    cat: "Farmacias",
    grupo: "servicios",
    icono: "💊",
    color: "#0277BD",
    gal: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Q.F.B. Laura Méndez",
    ubicacion: "Entrada Sur, Local #01",
    horario: "Lun a Dom: 8:00 AM – 7:00 PM",
    tel: "5512345640",
    correo: "sanrafael.fa1@mercadolaaurora.com",
    desc: "Medicamentos genéricos, de patente y toma de presión arterial gratis.",
    productos: ["Analgésicos y Antigripales", "Medicamentos Genéricos", "Toma de Presión y Glucosa", "Sueros Orales", "Material de Curación"]
  },
  fa2: {
    nombre: 'Farmacia "Del Mercado"',
    cat: "Farmacias",
    grupo: "servicios",
    icono: "💊",
    color: "#0277BD",
    gal: [
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Dr. Carlos Fuentes",
    ubicacion: "Pasillo 1, Local #09",
    horario: "Lun a Dom: 8:00 AM – 6:30 PM",
    tel: "5512345641",
    correo: "delmercado.fa2@mercadolaaurora.com",
    desc: "Amplio surtido farmacéutico, vitaminas, suplementos y atención rápida.",
    productos: ["Vitaminas y Complejo B", "Antibióticos con Receta", "Jarabes para la Tos", "Pomadas y Ungüentos", "Artículos para Bebé"]
  },
  fa3: {
    nombre: 'Botica y Farmacia "La Salud"',
    cat: "Farmacias",
    grupo: "servicios",
    icono: "💊",
    color: "#0277BD",
    gal: [
      "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Q.F.B. Sofía Jiménez",
    ubicacion: "Entrada Norte, Local #49",
    horario: "Lun a Dom: 8:00 AM – 7:00 PM",
    tel: "5512345642",
    correo: "lasalud.fa3@mercadolaaurora.com",
    desc: "Material de curación, dermatología, remedios tradicionales y atención amable.",
    productos: ["Alcohol, Gasas y Vendas", "Cremas Dermatológicas", "Tés Medicinales", "Termómetros y Cubrebocas", "Suplementos Alimenticios"]
  },

  // === 9. DULCERÍAS (3 locales — 9 fotos únicas) ===
  du1: {
    nombre: 'Dulcería "La Piñata Feliz"',
    cat: "Dulcerías",
    grupo: "alimentos",
    icono: "🍬",
    color: "#D81B60",
    gal: [
      "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534119428213-bd2626145164?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514517521153-1be72277b32f?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Carmen Luna",
    ubicacion: "Pasillo 3, Local #22",
    horario: "Lun a Dom: 8:30 AM – 6:30 PM",
    tel: "5512345645",
    correo: "pinatafeliz.du1@mercadolaaurora.com",
    desc: "Bolsas surtidas para piñatas, dulces por mayor y artículos de fiesta.",
    productos: ["Bolsas Surtidas para Piñata", "Paletas y Caramelos", "Piñatas Tradicionales", "Velas y Platos de Fiesta", "Frituras por Bolsa Grande"]
  },
  du2: {
    nombre: 'Dulces Típicos "El Rebozo"',
    cat: "Dulcerías",
    grupo: "alimentos",
    icono: "🍬",
    color: "#D81B60",
    gal: [
      "https://images.unsplash.com/photo-1575224300306-1b8da36134ec?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Antonio Flores",
    ubicacion: "Pasillo 3, Local #30",
    horario: "Lun a Dom: 9:00 AM – 6:00 PM",
    tel: "5512345646",
    correo: "elrebozo.du2@mercadolaaurora.com",
    desc: "Cocadas, tamarindos, alegrías de amaranto, obleas y dulces artesanales.",
    productos: ["Alegrías de Amaranto", "Cocadas Horneadas", "Pulpa de Tamarindo", "Obleas con Cajeta", "Palanquetas de Cacahuate"]
  },
  du3: {
    nombre: 'Chocolates y Botanas "El Antojo"',
    cat: "Dulcerías",
    grupo: "alimentos",
    icono: "🍬",
    color: "#D81B60",
    gal: [
      "https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Valeria Guzmán",
    ubicacion: "Pasillo 4, Local #32",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345647",
    correo: "elantojo.du3@mercadolaaurora.com",
    desc: "Gomitas enchiladas, cacahuates, semillas y chocolates por kilo.",
    productos: ["Gomitas Enchiladas", "Cacahuates Japoneses y Enchilados", "Chocolates Surtidos", "Papas Fritas Caseras", "Gomitas de Sabores"]
  },

  // === 10. ZAPATERÍA (1 local — 3 fotos únicas) ===
  za1: {
    nombre: 'Zapatería "Paso Firme"',
    cat: "Zapatería",
    grupo: "comercio",
    icono: "👞",
    color: "#4E342E",
    gal: [
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Héctor Navarro",
    ubicacion: "Pasillo 4, Local #35",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345650",
    correo: "pasofirme.za1@mercadolaaurora.com",
    desc: "Tenis deportivos, zapato escolar de piel, sandalias y huaraches.",
    productos: ["Zapato Escolar de Piel", "Tenis Deportivos y Urbanos", "Sandalias y Huaraches", "Botas de Trabajo", "Plantillas y Agujetas"]
  },

  // === 11. JOYERÍA (1 local — 3 fotos únicas) ===
  jo1: {
    nombre: 'Joyería "Brillo Eterno"',
    cat: "Joyería",
    grupo: "comercio",
    icono: "💍",
    color: "#C59B27",
    gal: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Patricia Gómez",
    ubicacion: "Pasillo Central, Local #15",
    horario: "Lun a Sáb: 9:30 AM – 6:00 PM",
    tel: "5512345651",
    correo: "brilloeterno.jo1@mercadolaaurora.com",
    desc: "Cadenas, argollas, aretes en plata .925 y oro con grabado gratis.",
    productos: ["Cadenas y Esclavas Plata .925", "Aretes y Broqueles de Oro", "Argollas de Matrimonio", "Acero Inoxidable", "Servicio de Grabado y Limpieza"]
  },

  // === 12. JUGUETERÍAS (2 locales — 6 fotos únicas) ===
  ju1: {
    nombre: 'Juguetería "Mundo Mágico"',
    cat: "Jugueterías",
    grupo: "comercio",
    icono: "🧸",
    color: "#1E88E5",
    gal: [
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Carlos y Mariana",
    ubicacion: "Pasillo 3, Local #25",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345652",
    correo: "mundomagico.ju1@mercadolaaurora.com",
    desc: "Juegos didácticos, carritos, muñecas y sistema de apartado.",
    productos: ["Carritos y Pistas", "Muñecas y Accesorios", "Juegos Didácticos de Madera", "Rompecabezas", "Sistema de Apartado"]
  },
  ju2: {
    nombre: 'Juguetes y Novedades "Sonrisas"',
    cat: "Jugueterías",
    grupo: "comercio",
    icono: "🧸",
    color: "#1E88E5",
    gal: [
      "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sr. Raúl Pacheco",
    ubicacion: "Pasillo 4, Local #37",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345653",
    correo: "sonrisas.ju2@mercadolaaurora.com",
    desc: "Peluches, pelotas, juegos de mesa y juguetes de colección.",
    productos: ["Peluches de Todos Tamaños", "Balones y Pelotas", "Juegos de Mesa Familiares", "Figuras de Acción", "Juguetes Económicos para Piñata"]
  },

  // === 13. TIENDA DE REGALOS (1 local — 3 fotos únicas) ===
  re1: {
    nombre: 'Regalos "El Detalle Perfecto"',
    cat: "Tienda de Regalos",
    grupo: "comercio",
    icono: "🎁",
    color: "#AD1457",
    gal: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Gabriela Soto",
    ubicacion: "Pasillo 3, Local #27",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345654",
    correo: "detalleperfecto.re1@mercadolaaurora.com",
    desc: "Arreglos de regalo, tazas decoradas, bolsas y envolturas al instante.",
    productos: ["Tazas Personalizadas", "Arreglos con Peluche y Dulces", "Cajas y Bolsas de Regalo", "Envoltura de Regalos al Momento", "Globos Metálicos con Helio"]
  },

  // === 14. JARCERÍAS (2 locales — 6 fotos únicas) ===
  ja1: {
    nombre: 'Jarcería "Hogar Limpio"',
    cat: "Jarcerías",
    grupo: "comercio",
    icono: "🧹",
    color: "#00838F",
    gal: [
      "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Don Arturo y Luis",
    ubicacion: "Pasillo 5, Local #40",
    horario: "Lun a Dom: 8:00 AM – 6:30 PM",
    tel: "5512345655",
    correo: "hogarlimpio.ja1@mercadolaaurora.com",
    desc: "Detergentes líquidos a granel, cloro, escobas, trapeadores y cubetas.",
    productos: ["Jabón Líquido y Suavizante a Granel", "Cloro y Pino por Litro", "Escobas y Trapeadores", "Jergas y Franela por Metro", "Cubetas y Tina Plástica"]
  },
  ja2: {
    nombre: 'Jarcería y Plásticos "La Económica"',
    cat: "Jarcerías",
    grupo: "comercio",
    icono: "🧹",
    color: "#00838F",
    gal: [
      "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Teresa Rivas",
    ubicacion: "Pasillo 5, Local #42",
    horario: "Lun a Dom: 8:00 AM – 6:30 PM",
    tel: "5512345656",
    correo: "laeconomica.ja2@mercadolaaurora.com",
    desc: "Recipientes plásticos, fibras, aromatizantes y artículos de aseo.",
    productos: ["Toppers y Recipientes", "Fibras y Esponjas", "Bolsas para Basura", "Aromatizantes Ambientales", "Cepillos y Recogedores"]
  },

  // === 15. ESTÉTICA (1 local — 3 fotos únicas) ===
  es1: {
    nombre: 'Estética "Glamour & Estilo"',
    cat: "Estética",
    grupo: "servicios",
    icono: "💇‍♀️",
    color: "#6A1B9A",
    gal: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Estilista Claudia",
    ubicacion: "Pasillo 5, Local #44",
    horario: "Mar a Dom: 9:30 AM – 6:30 PM",
    tel: "5512345657",
    correo: "glamour.es1@mercadolaaurora.com",
    desc: "Cortes dama y caballero, colorimetría, peinados y aplicación de uñas.",
    productos: ["Corte de Cabello Dama/Caballero", "Tintes y Mechas", "Aplicación de Uñas Acrílicas", "Gelish y Manicure", "Planchado Express de Ceja"]
  },

  // === 16. VENTA DE TELAS (1 local — 3 fotos únicas) ===
  te1: {
    nombre: 'Telas y Mercería "El Hilván"',
    cat: "Venta de Telas",
    grupo: "comercio",
    icono: "🧵",
    color: "#880E4F",
    gal: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1605289982774-9a6fef564df8?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Rosa María",
    ubicacion: "Pasillo 4, Local #38",
    horario: "Lun a Sáb: 9:00 AM – 6:00 PM",
    tel: "5512345658",
    correo: "elhilvan.te1@mercadolaaurora.com",
    desc: "Gran variedad de telas por metro y mercería completa para costura.",
    productos: ["Tela Popelina y Manta", "Telas para Cortinas y Manteles", "Hilos, Agujas y Cierres", "Botones y Elásticos", "Listones y Encajes"]
  },

  // === 17. VETERINARIAS (2 locales — 6 fotos únicas) ===
  ve1: {
    nombre: 'Veterinaria "Huellitas"',
    cat: "Veterinarias",
    grupo: "servicios",
    icono: "🐾",
    color: "#00796B",
    gal: [
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "M.V.Z. Alejandro Cruz",
    ubicacion: "Exterior Norte, Local #04",
    horario: "Lun a Sáb: 9:00 AM – 6:30 PM",
    tel: "5512345659",
    correo: "huellitas.ve1@mercadolaaurora.com",
    desc: "Consulta médica general, vacunación, desparasitación y croquetas.",
    productos: ["Consulta Veterinaria", "Vacuna Séxtuple y Antirrábica", "Desparasitación", "Croquetas por Kilo y Bulto", "Medicamento Veterinario"]
  },
  ve2: {
    nombre: 'Pet Shop y Clínica "San Roque"',
    cat: "Veterinarias",
    grupo: "servicios",
    icono: "🐾",
    color: "#00796B",
    gal: [
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "M.V.Z. Diana Torres",
    ubicacion: "Exterior Sur, Local #46",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345660",
    correo: "sanroque.ve2@mercadolaaurora.com",
    desc: "Estética canina, baño medicado, alimento premium y accesorios.",
    productos: ["Baño y Corte Estético Canino", "Alimento Premium Perro/Gato", "Collares, Pecheras y Correas", "Camas y Platos", "Juguetes para Mascotas"]
  },

  // === 18. TALLER DE RELOJES (1 local — 3 fotos únicas) ===
  rel1: {
    nombre: 'Taller de Relojes "El Minutero"',
    cat: "Taller de Relojes",
    grupo: "servicios",
    icono: "⌚",
    color: "#263238",
    gal: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Maestro Don Ernesto",
    ubicacion: "Pasillo Central, Local #17",
    horario: "Lun a Sáb: 9:30 AM – 6:00 PM",
    tel: "5512345661",
    correo: "elminutero.rel1@mercadolaaurora.com",
    desc: "Cambio de pilas japonesas al momento, ajuste de extensibles y reparación.",
    productos: ["Cambio de Pila al Instante", "Ajuste de Extensible", "Correas de Piel y Silicón", "Cambio de Cristal / Mica", "Servicio y Limpieza de Maquinaria"]
  },

  // === 19. ELECTRÓNICA (1 local — 3 fotos únicas) ===
  el1: {
    nombre: 'Electrónica "TechMercado"',
    cat: "Electrónica",
    grupo: "comercio",
    icono: "🔌",
    color: "#0D47A1",
    gal: [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Ing. Kevin Morales",
    ubicacion: "Pasillo 5, Local #48",
    horario: "Lun a Dom: 9:00 AM – 6:30 PM",
    tel: "5512345662",
    correo: "techmercado.el1@mercadolaaurora.com",
    desc: "Accesorios para celular, audio, cables HDMI y controles de TV.",
    productos: ["Cargadores Carga Rápida", "Cables USB-C / Lightning", "Micas de Cristal Templado", "Audífonos Alámbricos y Bluetooth", "Controles Remotos Universales"]
  },

  // === 20. BAÑOS PÚBLICOS (1 local — 3 fotos únicas) ===
  ba1: {
    nombre: "Baños Públicos y Regaderas",
    cat: "Baños Públicos",
    grupo: "servicios",
    icono: "🚻",
    color: "#0288D1",
    gal: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80"
    ],
    dueno: "Sra. Teresa y Sr. Jorge",
    ubicacion: "Zona Servicios, Acceso Sur",
    horario: "Lun a Dom: 7:00 AM – 7:00 PM",
    tel: "5512345663",
    correo: "servicios.ba1@mercadolaaurora.com",
    desc: "Sanitarios sanitizados cada 30 min, regaderas con agua caliente y kits de aseo.",
    productos: ["Acceso a Sanitarios Limpios", "Servicio de Regadera Agua Caliente", "Cambiador para Bebés", "Kit de Aseo (Jabón y Toalla)", "Lavamanos con Gel y Papel"]
  }
};
export const catalog = [
  // --- BEBIDAS ---
  {
    id: 1,
    title: "Cappuccino Artesanal",
    category: "bebidas",
    location: "Barra principal",
    description: "Espresso doble con leche texturizada y cacao en polvo. El clásico italiano con toque local.",
    tags: ["café", "leche", "clásico"],
    price: "$8.500",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6XNi0scgRgSSVvInGdI6sE-6OifKfEJOEOL1oTB9NX68Ml3Z0t7ORp78&s=10"
  },
  {
    id: 2,
    title: "Latte de Caramelo Salado",
    category: "bebidas",
    location: "Barra principal",
    description: "Espresso con leche vaporizada, jarabe de caramelo casero y un toque de sal marina.",
    tags: ["dulce", "especialidad", "caramelo"],
    price: "$9.200",
    image: "https://cdn.greenplantation.com/2020/08/X_IMG_8478-2.jpg"
  },
  {
    id: 3,
    title: "Cold Brew con Vainilla",
    category: "bebidas",
    location: "Barra principal",
    description: "Café extraído en frío por 18 horas, suave y con notas de vainilla natural.",
    tags: ["frío", "suave", "energía"],
    price: "$8.000",
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/starbucks_grande_vanilla_cream_cold_brew.jpg"
  },
  {
    id: 12,
    title: "Matcha Latte",
    category: "bebidas",
    location: "Barra principal",
    description: "Té verde ceremonial japonés con leche de avena y miel de agave.",
    tags: ["té", "vegetariano", "energía"],
    price: "$9.500",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiqzC9CL8zy6zfFQBDM7wsL7ZR9ImVEPYuaIFUIND51lf171mzETisSVCC&s=10"
  },

  // --- DESAYUNOS ---
  {
    id: 4,
    title: "Tostado de Aguacate",
    category: "desayunos",
    location: "Cocina",
    description: "Pan de masa madre, aguacate fresco, huevo pochado y semillas de sésamo.",
    tags: ["salado", "saludable", "ayuno"],
    price: "$14.000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZboe-Wuf8Z74u6wD6i_Bbd0T7vG5Ea-hqGEArYWB1TQBsp0ZSZSbQzLNL&s=10"
  },
  {
    id: 5,
    title: "Desayuno Campesino",
    category: "desayunos",
    location: "Cocina",
    description: "Huevo al gusto, arepa de maíz, queso costeño, aguacate y café de la casa.",
    tags: ["tradicional", "completo", "local"],
    price: "$16.500",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDWRfCDaiJlkfQ69SRYqo2KIuxfbDFJoKQWlj0GlxWtQ&s=10"
  },
  {
    id: 13,
    title: "Pancakes de Arándanos",
    category: "desayunos",
    location: "Cocina",
    description: "Torre de tres pancakes esponjosos con arándanos frescos, miel de maple y crema batida.",
    tags: ["dulce", "frutas", "familiar"],
    price: "$13.500",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYqpbqU9mA6e74e2egGkcSqhioo_KLcS6r3FK5JOUJ8QJBNUSKf_3m4JbF&s=10"
  },

  // --- POSTRES ---
  {
    id: 6,
    title: "Cheesecake de Frutos Rojos",
    category: "postres",
    location: "Repostería",
    description: "Base crujiente de galleta, crema de queso suave y coulis de frambuesas frescas.",
    tags: ["dulce", "frutas", "postre"],
    price: "$11.000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrLYAy7IlonkI4KWonahqf05EAR6Qj_XRG66RzkQo4jfvjUE0nFkjRGqUW&s=10"
  },
  {
    id: 7,
    title: "Brownie con Nueces",
    category: "postres",
    location: "Repostería",
    description: "Brownie húmedo de chocolate oscuro con trozos de nuez y helado de vainilla.",
    tags: ["chocolate", "horneado", "clásico"],
    price: "$9.800",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSARrMZHxfA2UJKAS4TrEvefGwChCChEe_HYR-Mbi9K3GzX2dyipLaKqh4P&s=10"
  },
  {
    id: 14,
    title: "Tarta de Limón",
    category: "postres",
    location: "Repostería",
    description: "Masa de mantequilla, crema de limón ácida y merengue italiano tostado.",
    tags: ["cítrico", "dulce", "refrescante"],
    price: "$10.500",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGku7TJacAMSal6Pv_sE6zc2AlsUyQQH_-_4yFA27CeQ&s=10"
  },

  // --- NUEVA CATEGORÍA: BOCADITOS ---
  {
    id: 8,
    title: "Mini Quesadillas",
    category: "bocaditos",
    location: "Cocina",
    description: "Tortilla de harina rellena de queso mozzarella, jamón y champiñones. Se sirven 3 unidades.",
    tags: ["salado", "rápido", "queso"],
    price: "$8.500",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTyAy2kvmDeS4wz_rYpOW6zwocLls4Kl5zdBUIcC4VXA&s=10"
  },
  {
    id: 9,
    title: "Sándwich de Pollo Al Pastor",
    category: "bocaditos",
    location: "Cocina",
    description: "Pan ciabatta, pollo marinado, piña asada, lechuga y salsa de aguacate.",
    tags: ["pollo", "frutal", "picante"],
    price: "$12.000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGEex95pSZZEO_yVfNbeqWYqPvwzQ3QJj7PMQuVWQATQ&s=10"
  },
  {
    id: 10,
    title: "Nachos Express",
    category: "bocaditos",
    location: "Cocina",
    description: "Totopos crujientes cubiertos con queso fundido, jalapeños, frijoles y guacamole.",
    tags: ["compartir", "picante", "mexicano"],
    price: "$10.000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv-Tkk9uxHmwKBDhTqptfWUUBX4FeRLgEpgecOE4zjag&s=10"
  },
  {
    id: 15,
    title: "Rollitos de Primavera",
    category: "bocaditos",
    location: "Cocina",
    description: "Fritura ligera de vegetales frescos y fideos de arroz, servidos con salsa de soya.",
    tags: ["vegetariano", "crujiente", "asiático"],
    price: "$9.500",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyqJFY_LlEPXhkH_c-J1nQrm5ZgFX0zzULWa3RRnvuPQ&s=10"
  }
];

// Exportar también las categorías únicas para el filtro
export const getCategories = () => {
  const categories = [...new Set(catalog.map(item => item.category))];
  return categories.sort();
};
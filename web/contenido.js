// ===== ARCHIVO PARA EDITAR: cambiá solo lo que está entre comillas =====
const bio = `Soy Lucía Villa, tengo 24 años, nacida y establecida en Rosario, Argentina. Soy Técnica en Diseño Digital (grad. en Instituto Belgrano)

Tengo experiencia en desarrollo de identidad de marca, diseño web, 3D, ilustración, animación 2D y armado de piezas.

Busco aportar creatividad, criterio estético y agilidad en el flujo de trabajo de producción tanto digital como gráfica.`;

const SITIO = {
  logo: "img/logo.png", banner: "img/banner.png", foto: "img/foto.png",
  imagenContacto: "img/contacto.png", marca: "img/marca.png",
  instagram: "#", linkedin: "#", behance: "#",   // pegá tus links
  bio,
  footer: "Como diseñadora me destaco en la ilustración digital y el diseño gráfico. Pero también tengo experiencia haciendo proyectos de Branding, Diseño 3D y UX/UI.",
  experiencia: [
    ["Proyectos Diseñadora Digital Freelance", "(Julio 2023 - Presente)"],
    ["Diseño de identidad visual completo para Amano Pastas", "[Emprendimiento Gastronómico de Elaboración Artesanal] (logotipo, tipografías, paleta de colores, estética general para redes sociales, creación de mockups y visualización de producto para presentación).\nSeptiembre 2026 - Actualidad"],
    ["Diseño de identidad visual completo para Lulita Nails", "[Estudio de Nail Design] (logotipo, paleta cromática, tipografías, impresión de tarjetas, papelería).\nJulio 2025 - Octubre 2026"],
    ["Diseño UX - UI", "(Diseño de Página Web) para Refi Comunidad [https://reficomunidad.ar/]"],
    ["Proyecto Integral de Identidad y Papelería", "[ByM Consorcios - Administración] (completar)"]
  ],
  herramientas: [["ps","Avanzado"],["max","Avanzado"],["figma","Intermedio"],["pr","Intermedio"],["a","Intermedio"],["max2","Intermedio"],["pt","Básico"],["blender","Básico"],["ae","Básico"],["id","Básico"]],
  soft: "Visión integral y estratégica de proyectos.\nCuriosidad y versatilidad creativa.\nActitud colaborativa y empática.\nAutogestión y adaptabilidad al trabajo remoto.",
  hard: "Diseño Gráfico (Adobe Illustrator, Photoshop).\nUX/UI (Figma y sistemas de diseño web).\nModelado, animación y renderizado 3D.\nManejo fluido de redes, organización de archivos, carpetas compartidas. Google Workspace (Drive, Docs, Sheets, Forms)."
};

// Cada proyecto: portada (grilla), banner, textos y galería. El orden es el de la grilla.
const PROYECTOS = [
  { titulo: "Portfolio", portada: "img/p1.png", banner: "img/hero3d.png", intro: bio,
    galeria: ["img/g1.png","img/g2.png"],
    procesoTitulo: "3D PROCESS",
    proceso: "El proceso de creación comenzó con la digitalización del model sheet dibujado a mano para modelar la base en 3ds Max. Posteriormente, se realizó el texturizado en Adobe Substance 3D Painter. La animación corporal y facial se hizo en 3ds Max, utilizando el modificador Morpher para controlar y detallar cada expresión de los personajes\n\nThe creation process began by digitizing the hand-drawn model sheet to model the base in 3ds Max. Subsequently, texturing was performed in Adobe Substance 3D Painter. Body and facial animation were executed in 3ds Max, using the Morpher modifier to control and refine each of the characters' expressions.",
    detalle: ["img/sheet.png","img/modelado.png"], cierre: bio },
  ...[2,3,4,5,6].map(n => ({ titulo: "Proyecto " + n, portada: `img/p${n}.png`, banner: `img/p${n}.png`, intro: "Descripción del proyecto.", galeria: [], procesoTitulo: "Proceso", proceso: "Contá acá cómo lo hiciste.", detalle: [], cierre: "" }))
];

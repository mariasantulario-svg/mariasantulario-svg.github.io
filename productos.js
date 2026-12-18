// =====================================================================
// CATALOGO DE LA LANDING - FP Teaching Lab
// Este archivo es el CONTENIDO de la landing. El diseño vive en index.html.
// Para añadir o quitar recursos se edita SOLO este archivo.
// Esquema de cada entrada:
//   titulo  : texto de la tarjeta
//   tipo    : 'pago' (Gumroad) o 'gratis' (Notion o GitHub, nunca Gumroad)
//   enlace  : URL completa
//   area    : 'PAU' | 'Sanidad' | 'Administración y Gestión' | 'Comercio y Marketing' |
//             'Electricidad y Electrónica' | 'Fabricación Mecánica' |
//             'Madera, Mueble y Corcho' | 'Transversal' | 'ESO' | '1º ESO Atención Educativa'
//   nivel   : 'Básica' | 'GM' | 'GS' | null (para toda la familia; PAU y Transversal siempre null)
//   novedad : true sale en la tira What's New (máximo 3 a la vez)
// =====================================================================

window.productos = [
    // === PAU / BACHILLERATO ===
    { titulo: 'Pack 4 Simulacros PAU Valencia 2026', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/jsbdvl', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'PAU Madrid 2026 · 6 Simulacros + Pack Profesor', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/paumadrid26', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'PAU Catalunya 2025-2026 · Pack 4 simulacres', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/paucat', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'PAU Murcia 2026 · Pack 7 exámenes (UMU)', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/paumurcia', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'The Geopolitics Bundle · PAU Valencia', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/goygry', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'Faces, Flags & Surveillance · PAU Valencia', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/facesandflags', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'The Fate of Ophelia · PAU', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/gyhpi', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'Playing Small · Simulacro PAU Valencia + Extra Scaffolding', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/euybam', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'Super Pau Test', tipo: 'gratis', enlace: 'https://mariasantulario-svg.github.io/SuperPau/', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'Simulacro PAU Inglés CV · Aura Farming', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/Aura-Farming-3ce94019816980f2a6cfeded34e46c02', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'Current Affairs PAU Pack · Vol. 1 · PAU Valencia', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/Current-Affairs-PAU-Pack-Vol-1-3dd9401981698150a5d0d6a976ad7a01', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'Corrector interactivo de writings · Skill para Claude', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/Corrector-interactivo-de-writings-con-Claude-Gu-a-para-profesores-33d94019816981fcbc54d3ece1008273', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'Tenses Review Pack · A2+/B1 · Moodle ready', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/zfjskg', area: 'PAU', nivel: null, novedad: false },

    // === SANIDAD ===
    { titulo: 'Patient Records & Clinical Documentation · Healthcare English', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/uczpd', area: 'Sanidad', nivel: 'GS', novedad: false },
    { titulo: 'Medical Conditions and Patient History', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/3189401981698085b337e0b4ec14b5f0', area: 'Sanidad', nivel: 'GS', novedad: false }, // nivel GS confirmado 11 ago 2026
    { titulo: 'Healthcare Vocabulary App', tipo: 'gratis', enlace: 'https://healthcare-documentation-and.onrender.com/', area: 'Sanidad', nivel: null, novedad: false }, // app alojada en Render (verificada 11 ago 2026)

    // === ADMINISTRACIÓN Y GESTIÓN ===
    { titulo: 'English Workbook · Company Internship', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/32e940198169806eb05df2abaed04201', area: 'Administración y Gestión', nivel: 'Básica', novedad: false },
    { titulo: 'Geopolitical Disruption and International Trade', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/32d940198169809692eaf6fcd14e7623', area: 'Administración y Gestión', nivel: 'GS', novedad: false },

    // === COMERCIO Y MARKETING ===
    { titulo: 'The Shop Internship · FP Básica Comercio', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/shop-internship', area: 'Comercio y Marketing', nivel: 'Básica', novedad: false },
    { titulo: 'Handling Difficult Customers', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/30494019816980e69a26e36feddb1dd1', area: 'Comercio y Marketing', nivel: 'Básica', novedad: false },

    // === ELECTRICIDAD Y ELECTRÓNICA ===
    { titulo: 'English Activities Workbook · Electrical Internship', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/333940198169814eb895ca7b662ba8b5', area: 'Electricidad y Electrónica', nivel: null, novedad: false },
    { titulo: 'When the Lights Go Out', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/30394019816980cb97ffe24f63081dbf', area: 'Electricidad y Electrónica', nivel: 'GM', novedad: false },
    { titulo: 'Electricity & Electronics · Emergency Procedures', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/31d9401981698042b518e387bc0cd874', area: 'Electricidad y Electrónica', nivel: 'GM', novedad: false },
    { titulo: "Could Frankenstein's Lab Pass an Electrical Inspection? · Halloween", tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/frankenstein-electricity', area: 'Electricidad y Electrónica', nivel: 'GM', novedad: false },
    { titulo: "Could Frankenstein's Lab Pass an Electrical Inspection? · Halloween", tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/frankenstein-electricity', area: 'Electricidad y Electrónica', nivel: 'GS', novedad: false }, // mismo producto, versión GS
    { titulo: 'English for Electricians · FP Básica · Term 1', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/english-for-electricians', area: 'Electricidad y Electrónica', nivel: 'Básica', novedad: false },

    // === FABRICACIÓN MECÁNICA (Soldadura y Calderería) ===
    { titulo: 'The Apprenticeship Company Project · ABP Pack', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/cinlnl', area: 'Fabricación Mecánica', nivel: 'GS', novedad: false },
    { titulo: 'Manual vs. Electric Welding in Railway Systems', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/300940198169811f994afe306d7edd05', area: 'Fabricación Mecánica', nivel: 'GM', novedad: false },

    // === MADERA, MUEBLE Y CORCHO (Carpintería y Mueble) ===
    { titulo: 'Christmas Tree Harvesting', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/2cd940198169809ea5e8c8d08cfe2352', area: 'Madera, Mueble y Corcho', nivel: 'GM', novedad: false },
    { titulo: 'Electrical and Power Tools', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/315940198169800a9db7f0fb9a0ac0e7', area: 'Madera, Mueble y Corcho', nivel: 'GM', novedad: false },

    // === TRANSVERSAL ===
    { titulo: 'The Astro-HR Interview · Speaking activity B1 · HTML + fichas', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/astro-hr-interview', area: 'Transversal', nivel: null, novedad: false },
    { titulo: 'A Lesson on Labour Rights · Industrial History', tipo: 'gratis', enlace: 'https://fpteachinglab.notion.site/31c9401981698080b148d6a77c6bcb93', area: 'Transversal', nivel: null, novedad: false },

    // === ESO ===
    { titulo: 'Villains on the Payroll · Inglés 4º ESO B1 · Halloween', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/mnxtaf', area: 'ESO', nivel: null, novedad: false },
    { titulo: 'Aura Farming Classroom Pack · 4º ESO', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/erktjd', area: 'ESO', nivel: null, novedad: false },
    { titulo: 'Relative Clauses Review Pack · A2+/B1 · Moodle ready', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/nybmwr', area: 'ESO', nivel: null, novedad: false },
    { titulo: 'The Empty Chair · Narrative Writing Pack · Inglés 4º ESO B1', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/obgddp', area: 'ESO', nivel: null, novedad: false },

     // === 1º ESO ATENCIÓN EDUCATIVA ===
    { titulo: 'Juegos de cartas · Sesión completa de Atención Educativa', tipo: 'gratis', enlace: 'https://mariasantulario-svg.github.io/Atencion_Educativa_1ESO_sesion_juegos_de_cartas.docx', area: '1º ESO Atención Educativa', nivel: null, novedad: false },

    // === PAU: novedad más reciente (va al final del archivo para salir la primera en What's New) ===
    { titulo: 'Earning Below Your Rent · Simulacre PAU Catalunya + Extra Scaffolding', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/yowoqg', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'Earning Below Your Rent · Simulacro PAU Comunitat Valenciana + Extra Scaffolding', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/yvvtpc', area: 'PAU', nivel: null, novedad: false },
    { titulo: 'The Christmas Party Files · Speaking para FP · A2+/B1', tipo: 'gratis', enlace: 'https://mariasantulario-svg.github.io/the-christmas-party-files.html', area: 'Transversal', nivel: null, novedad: true },
    { titulo: 'Love Yourself · Relative Clauses con una canción · Inglés 4º ESO B1', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/mkutbx', area: 'ESO', nivel: null, novedad: true },

    // === ELECTRICIDAD: novedad más reciente ===
    { titulo: 'English for Electricians · FP Básica · Term 2', tipo: 'pago', enlace: 'https://mariasantuario.gumroad.com/l/english-for-electricians-term2', area: 'Electricidad y Electrónica', nivel: 'Básica', novedad: true },
  ];

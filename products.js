/* ============================================================
   PROYECTOS — ESTE ES EL ÚNICO FICHERO A EDITAR
   ------------------------------------------------------------
   ¿CÓMO AÑADIR UN PROYECTO?
     1. Copia cualquier bloque { ... }, pégalo al final de PRODUCTS
        y cambia los valores. ¡Eso es todo! La tarjeta y el filtro de
        categoría se generan solos.
   ¿CREAR UNA CATEGORÍA NUEVA?
     Añade { id: 'mi-id', label: 'Etiqueta' } a CATEGORIES y usa
     ese id en el campo category del producto. El botón de filtro
     aparece automáticamente.

   CAMPOS DE CADA PRODUCTO:
     id       : número único (usa el siguiente libre)
     name     : nombre visible
     category : id de una categoría de CATEGORIES ('coche','moto','hogar','accesorio'...)
     img      : ruta de la foto (carpeta TRABAJO/)
     video    : (opcional) vídeo .mp4 que se reproduce al pasar el ratón.
                Déjalo '' o bórralo si no hay vídeo.
     tag      : (opcional) p. ej. 'Nuevo', 'Único', 'Edición limitada'. '' = sin etiqueta.
     stl      : (opcional) ruta a un .stl → botón de descarga 3D.
     model    : (opcional) ruta a un .glb/.gltf → visor 3D giratorio
                en el lightbox (requiere convertir el STL a GLB, p. ej.
                con el visor de PrusaSlicer/Bambu o https://anyconv.com).
   ============================================================ */

const CATEGORIES = [
    { id: 'todo', label: 'Todo' },
    { id: 'coche', label: 'Coche' },
    { id: 'moto', label: 'Moto' },
    { id: 'accesorio', label: 'Accesorios' },
    { id: 'hogar', label: 'Hogar & Decor' },
    { id: 'maqueta', label: 'Maquetas' },
    { id: 'escaneo', label: 'Escaneo 3D' }
];

const PRODUCTS = [
    {
        id: 3,
        name: 'Set de anillos estructura',
        category: 'accesorio',
        img: 'TRABAJO/anillos3.png',
        video: '',
        tag: 'Único'
    },
    {
        id: 4,
        name: 'Gafas impresas en 3D — modelo I',
        category: 'accesorio',
        img: 'TRABAJO/IMG_3313.jpg',
        video: 'TRABAJO/gafissss.mp4',
        tag: 'Edición limitada'
    },
    {
        id: 5,
        name: 'Gafas impresas en 3D — modelo II',
        category: 'accesorio',
        img: 'TRABAJO/IMG_3314.jpg',
        video: 'TRABAJO/videaozzzzzooaaa.mp4',
        tag: 'Edición limitada'
    },
    {
        id: 6,
        name: 'Pieza orgánica texturizada',
        category: 'hogar',
        img: 'TRABAJO/botiness.png',
        video: 'TRABAJO/boutssss.mp4',
        tag: 'Nuevo'
    },
    {
        id: 7,
        name: 'Forma escultónica abstracta',
        category: 'hogar',
        img: 'TRABAJO/bueeeno.png',
        video: '',
        tag: ''
    },
    {
        id: 8,
        name: 'Escultura de interior — textura viva',
        category: 'hogar',
        img: 'TRABAJO/syyy.jpg',
        video: '',
        tag: ''
    },
    {
        id: 9,
        name: 'Lámpara / difusor impreso',
        category: 'hogar',
        img: 'TRABAJO/img_1043.png',
        video: 'TRABAJO/394a8973dc63419da5f850fda3c88eba.mp4',
        tag: 'Nuevo'
    },
    {
        id: 10,
        name: 'Botas artesanales impresas',
        category: 'accesorio',
        img: 'TRABAJO/boquita1.jpg',
        video: 'TRABAJO/boquitaaa.mp4',
        tag: 'Único'
    },
    {
        id: 11,
        name: 'Macro pieza biomecánica',
        category: 'hogar',
        img: 'TRABAJO/IMG_2824.jpg',
        video: '',
        tag: ''
    },
    {
        id: 12,
        name: 'Detalle técnico impreso',
        category: 'coche',
        img: 'TRABAJO/IMG_3070.jpg',
        video: '',
        tag: ''
    },
    {
        id: 13,
        name: 'Componente decorativo biomecánico',
        category: 'hogar',
        img: 'TRABAJO/IMG_3071.jpg',
        video: '',
        tag: ''
    },
    {
        id: 14,
        name: 'Pieza interior minimal',
        category: 'hogar',
        img: 'TRABAJO/IMG_2399.jpg',
        video: 'TRABAJO/9bff50a63c4846d1a5b3a9ded4d77b7f.mp4',
        tag: ''
    },
    {
        id: 15,
        name: 'Jarrete orgánico impreso',
        category: 'hogar',
        img: 'TRABAJO/IMG_2581.jpg',
        video: '',
        tag: ''
    },
    {
        id: 16,
        name: 'Hierba / planta artificial impresa',
        category: 'hogar',
        img: 'TRABAJO/hierbitaaa00086400.jpg',
        video: '',
        tag: ''
    },
    {
        id: 17,
        name: 'Flor decorative en 3D',
        category: 'hogar',
        img: 'TRABAJO/flowerpowersaaaa00086400.jpg',
        video: 'TRABAJO/c3595e1b4dd94235ac7e012fba8aa4d8.mp4',
        tag: ''
    },

    // ---- Proyectos reales (TRABAJO) ----
    // Nota: los STL muy pesados (>10 MB, p. ej. maquetas de 70+ MB) no se
    // enlazan para no penalizar la descarga; quedan disponibles en TRABAJO.
    {
        id: 18,
        name: 'Aleron Moto Impresión 3D',
        category: 'moto',
        img: '',
        video: '',
        tag: ''
    },
    {
        id: 19,
        name: 'Figuras Belén',
        category: 'hogar',
        img: 'TRABAJO/Belen Figuras/WhatsApp Image 2026-08-03 at 19.12.58.jpeg',
        video: '',
        tag: ''
    },
    {
        id: 20,
        name: 'Business Card B&W',
        category: 'accesorio',
        img: 'TRABAJO/Black And White Simple Personal Business Card (1)/1.png',
        video: '',
        tag: ''
    },
    {
        id: 21,
        name: 'Maqueta BMW E36',
        category: 'maqueta',
        img: 'TRABAJO/BMW E36 Maqueta/777395683_1375715991356210_5927858722769882911_n (1).jpg',
        video: '',
        tag: '',
        stl: 'TRABAJO/BMW E36 Maqueta/BMW+E36/e36.stl'
    },
    {
        id: 22,
        name: 'BMW Piezas Varias',
        category: 'coche',
        img: 'TRABAJO/BMW Piezas Varias/BMW E36 door card screw cap - 7390817 (1)/images/door_panel_plug.png',
        video: '',
        tag: '',
        stl: 'TRABAJO/BMW Piezas Varias/handle.stl'
    },
    {
        id: 23,
        name: 'BMW E36 Toma de Aire',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/BMWE36 Toma de Aire/ALL+IN+ONE_stls (1)/obj_2_Zusammenbau_B_B.stl'
    },
    {
        id: 24,
        name: 'Logo Cupra',
        category: 'accesorio',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Cupra Logo/Logo+Cupra+v1_stls/obj_1_Corpo1.stl'
    },
    {
        id: 25,
        name: 'Soporte Falcon Hood',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Falcon Hood/falcon-hood-holder20260325-1-e5ib7v/locombio/falcon-hood-holder/FALCON HOODS_HOLDER-V02_HOT_SHOE.stl'
    },
    {
        id: 26,
        name: 'Maqueta Ford',
        category: 'maqueta',
        img: '',
        video: '',
        tag: ''
    },
    {
        id: 27,
        name: 'Pod Triple 52mm',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Gauge Ponds3/3GaugePonds.stl'
    },
    {
        id: 28,
        name: 'Escaneo Ópera',
        category: 'escaneo',
        img: 'TRABAJO/Imagenes Escaneo Opera/iloveimg-converted (9)/IMG_7296.jpg',
        video: '',
        tag: ''
    },
    {
        id: 29,
        name: 'Knauss Defensa',
        category: 'maqueta',
        img: 'TRABAJO/Knauss Defensa/iloveimg-converted (12)/IMG_7416.jpg',
        video: '',
        tag: ''
    },
    {
        id: 30,
        name: 'Llaves Coche',
        category: 'coche',
        img: '',
        video: '',
        tag: ''
    },
    {
        id: 31,
        name: 'Manecillas Mercedes W208',
        category: 'coche',
        img: 'TRABAJO/Mercedes W208 Manecillas/W208 CLK Inner Door Pull Handle Left & Right Mercedes-Benz - 6620670/images/7f622d26-f438-40f8-8140-8db963e70e55.jpg',
        video: '',
        tag: ''
    },
    {
        id: 32,
        name: 'Maqueta Mitsubishi Montero',
        category: 'maqueta',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Mitsubishi Montero Maqueta/mitsubishipazbursh.stl'
    },
    {
        id: 33,
        name: 'Modelos Varios',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Modelos Varios/piezascoche.stl'
    },
    {
        id: 34,
        name: 'Ventanas de Puerta',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Papa Piezas Puerta/ventnapapa.stl'
    },
    {
        id: 35,
        name: 'Rejillas Antinieblas MK1 FR',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Rejillas Antinieblas Mk1 FR/Rejilla2.stl'
    },
    {
        id: 36,
        name: 'Rejillas Seat 1M',
        category: 'coche',
        img: '',
        video: '',
        tag: ''
    },
    {
        id: 37,
        name: 'Tapas Taloneras Seat 6K2',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Seat 6k2 Tapas Taloneras/tapas-talonera-seat-ibiza20250711-1-hssjkn/Pericoelchico/tapas-talonera-seat-ibiza/Tapas Seat Leon (3).stl'
    },
    {
        id: 38,
        name: 'Rejilla Central Seat Ibiza 6L',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Seat Ibiza 6L Rejilla Central/Cupra+6L+pressure+gauge+holder+for+turbo/cupra.stl'
    },
    {
        id: 39,
        name: 'Maqueta Seat FR',
        category: 'maqueta',
        img: 'TRABAJO/Seat FR Maqueta/WhatsApp Image 2026-11-18 at 14.21.03 (1).jpeg',
        video: '',
        tag: ''
    },
    {
        id: 40,
        name: 'Maqueta Seat León',
        category: 'maqueta',
        img: 'TRABAJO/Seat Leon Maqueta/WhatsApp Image 2026-10-11 at 09.30.59 (2).jpeg',
        video: '',
        tag: ''
    },
    {
        id: 41,
        name: 'Rejillas Seat León MK1',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Seat Leon Mk1 Rejillas/Kratka dolni top sport.stl'
    },
    {
        id: 42,
        name: 'Tapas Taloneras Seat León MK1',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Seat Leon Mk1 Taloneras/kit-completo-4-tapas-taloneras-seat-leon-1m-mk1-cup20250215-1-umxz4h/3dcarcustom/kit-completo-4-tapas-taloneras-seat-leon-1m-mk1-cupra-y-fr-heel-covers-s/SEAT LEON 1M CONDUCTOR TRASERO FR CUPRA.stl'
    },
    {
        id: 43,
        name: 'Maqueta Seat MK1',
        category: 'maqueta',
        img: '',
        video: '',
        tag: ''
    },
    {
        id: 44,
        name: 'Soporte Cámara',
        category: 'accesorio',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Soporte Cámara/SoporteCamara4.stl'
    },
    {
        id: 45,
        name: 'Toma de Aire KTM',
        category: 'moto',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Toma Aire KTM/noeneiundode.stl'
    },
    {
        id: 46,
        name: 'Rejilla Volvo',
        category: 'coche',
        img: '',
        video: '',
        tag: ''
    },
    {
        id: 47,
        name: 'Tomas de Aire VW Golf',
        category: 'coche',
        img: 'TRABAJO/VW Golf Tomas de Aire/AirIntake_V2/AirIntake_V2/images/1.PNG',
        video: '',
        tag: '',
        stl: 'TRABAJO/VW Golf Tomas de Aire/AirIntake_V2/AirIntake_V2/files/1__AirVents_.stl'
    },
    {
        id: 48,
        name: 'Visera VW Polo 6N2',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Vw Polo 6N2 Visera/ViseraPoloParteGrande.stl'
    },
    {
        id: 49,
        name: 'Rejillas Altavoces VW T4',
        category: 'coche',
        img: '',
        video: '',
        tag: '',
        stl: 'TRABAJO/Vw T4 Rejillas Altavoces/vw-t4-casing-speaker-grille-cover-grille20250221-1-q4mcav/joaomendonca86/vw-t4-casing-speaker-grille-cover-grille/Speaker Grille 1.STL'
    }
];
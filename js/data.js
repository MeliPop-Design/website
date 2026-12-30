/* ==========================================================================
   Melipop Design Lab — Structured Portfolio, Research, Shop & Studio Data
   Edit this file to update project dates, descriptions, credits, or add
   real photography (set `image: "assets/your-photo.jpg"` on any item).
   ========================================================================== */

window.MELIPOP_DATA = {
  brand: {
    name: 'Melipop Design Lab',
    discipline: 'Spatial and Product Design',
    tagline: 'Play. Make. Transform.',
    quote: 'Where complexity is the fun idea, and simplicity the fun challenge.',
    summary:
      'Melipop is a spatial and product design practice working across scales, from products and interiors to architecture and large-scale systems. The website presents projects, research and teaching, products for sale, and the trajectory behind the studio without dividing them into separate professional identities.',
  },

  scales: [
    { id: 'S', label: 'Products', shortDesc: 'Games, toys, books, objects & prototypes' },
    { id: 'M', label: 'Interiors', shortDesc: 'Children’s rooms, residences & playgrounds' },
    { id: 'L', label: 'Architecture', shortDesc: 'Houses & residential complexes' },
    { id: 'XL', label: 'Integrated Design', shortDesc: 'Integrated design & large-scale architecture' },
  ],

  /* ------------------------------------------------------------------------
     MAIN BANNER BACKGROUND CAROUSEL (linked to S / M / L / XL scale bar)
     ------------------------------------------------------------------------ */
  heroCarousel: [
    {
      scale: 'S',
      image: 'assets/images/woodpecker-stool.jpg',
      alt: 'Woodpecker parametric plywood stool with living hinge detail',
      caption: 'Woodpecker — Parametric Furniture',
      category: 'S · Product Design · Digital Fabrication',
      projectId: 'woodpecker-chair',
    },
    {
      scale: 'M',
      image: 'assets/images/savignyplatz-federico-render.jpg',
      alt: 'Apartment in Savigny Platz I custom oak cabinetry, steel-blue study wall, and loft staircase render',
      caption: 'Apartment in Savigny Platz I',
      category: 'M · Interior Design · Space Optimization',
      projectId: 'apartment-savigny-platz-1',
    },
    {
      scale: 'L',
      image: 'assets/images/fruto-vivas-deck.png',
      alt: 'Casa Bali — Fruto Vivas Residence twilight timber deck, pergola, and reflecting pool',
      caption: 'Casa Bali — Fruto Vivas Residence Restoration',
      category: 'L · Residential Restoration · Architecture',
      projectId: 'house-restoration-fruto-vivas',
    },
    {
      scale: 'XL',
      image: 'assets/images/formosa-section-hd.jpg',
      motif: 'stadium',
      alt: 'Formosa Hub — Coastal Hyperloop Mobility Hub & Submerged Dome',
      caption: 'Formosa Hub — Hyperloop Mobility Hub',
      category: 'XL · Integrated Design & Architecture',
      projectId: 'formosa-hub',
    },
  ],

  /* ------------------------------------------------------------------------
     PROJECTS BY SCALE (20 projects from PDF pages 3–4)
     Every project has Story, Process, Outcome, and Credits.
     ------------------------------------------------------------------------ */
  projects: [
    // ================= S · PRODUCTS — Games, toys and books =================
    {
      id: 'diy-laser-cut-chessboard',
      title: 'DIY Laser-Cut Chessboard',
      scale: 'S',
      subcategory: 'Games, toys and books',
      featured: false,
      year: '2026',
      location: 'Berlin, Germany',
      role: 'Product Designer & Digital Fabrication',
      studio: 'Melipop',
      collaborators: 'Melicia Planchart',
      client: 'Melipop',
      image: 'assets/images/chessboard-1.jpg',
      images: [
        'assets/images/chessboard-1.jpg',
        'assets/images/chessboard-2.jpg',
        'assets/images/chessboard-3.png',
        'assets/images/chessboard-4.png',
      ],
      motif: 'chess',
      story:
        'A disassemblable, flat-pack 46 × 46 cm chessboard fabricated in 3 mm MDF through laser cutting and engraving—using a symmetrical zigzag seam directly along the square grid so the two halves lock cleanly together without glue or hardware.',
      process:
        'Designed a simple zigzag interlock along rank 5 where the four light squares fit flush between the four laser-hatched dark squares (Half A: 460 × 280 mm, Half B: 460 × 230 mm), nesting the entire board within a 960 × 320 mm cutting layout with engraved algebraic coordinates (A–H, 1–8) on all four sides.',
      outcome:
        'Lightweight, portable DIY chessboard prototype combining tournament-sized 5 × 5 cm squares, tactile engraved hatching, and effortless flat-pack storage.',
      highlights: [
        '46 × 46 cm board with 5 × 5 cm squares in laser-cut and laser-scored 3 mm MDF',
        'Symmetrical zigzag interlock along rank 5 connecting two glue-free halves (460 × 280 mm & 460 × 230 mm)',
        'Compact 960 × 320 mm nesting layout with engraved A–H / 1–8 coordinates and hatched dark squares',
      ],
    },
    {
      id: 'palanca-plank',
      title: 'WORKING TITLE',
      scale: 'S',
      subcategory: 'Games, toys and books',
      status: 'Release in 2027',
      nextDropBadge: 'Next Drop',
      featured: false,
      year: 'Release in 2027',
      location: 'Berlin / Caracas',
      role: 'Co-creator, Game & Graphic Designer',
      studio: 'Feli & Meli',
      collaborators: 'Feliciano Palacios & Melicia Planchart',
      client: 'Feli & Meli',
      image: 'assets/images/palanca-1.jpg',
      images: [
        {
          src: 'assets/images/palanca-1.jpg',
          tag: 'Game Edition',
          label: 'Tabletop card game edition (Working Title) — packaging box, category decks, scoring guide & rules booklet',
        },
        {
          src: 'assets/images/palanca-2.jpg',
          tag: 'Art Direction',
          label: 'Graphic system & alternative visual direction — card taxonomy, scoring matrix & heritage iconography',
        },
      ],
      motif: 'balance',
      story:
        'A fast-paced card-drafting game for 2–5 players celebrating Venezuelan culture, nature, places, iconic personalities, gastronomy, and sports across three 15–30 minute rounds—anchored by a signature double-play bonus card mechanic that lets players play two cards at once and pass the advantage along.',
      process:
        'Iterative game-mechanics balancing, cultural curation, custom iconography (National Parks, UNESCO Heritage, Olympic milestones), packaging architecture, and visual identity studies developed jointly under Feli & Meli.',
      outcome:
        'Playtested card game system and visual edition concepts currently in refinement for upcoming release in 2027 in the Melipop Shop.',
      highlights: [
        '2–5 players · 15–30 minutes · 3 rounds with simultaneous card reveal and hand passing',
        'Signature double-play bonus card mechanic enabling dual-card plays and strategic hand exchanges',
        'Curated categories celebrating Nature, Places, Culture, Gastronomy, Sports, and iconic figures · Release in 2027',
      ],
    },
    {
      id: 'zooloriko',
      title: 'Zooloriko',
      scale: 'S',
      subcategory: 'Games, toys and books',
      status: 'Prototype & Editions',
      nextDropBadge: 'Next Drop',
      featured: false,
      year: '2023–2025',
      location: 'Berlin, Germany / Venezuela',
      role: 'Creator, Product Designer & Digital Fabrication',
      studio: 'Melipop',
      collaborators: 'Melipop',
      client: 'Melipop',
      image: 'assets/images/zooloriko-packaging.jpg',
      images: [
        {
          src: 'assets/images/zooloriko-packaging.jpg',
          tag: 'Melipop Packaging',
          label: 'Melipop × Zooloriko flat-pack collector editions — recycled greyboard sleeves with Melipop brand bands for Jaguar & Tucán',
        },
        {
          src: 'assets/images/zooloriko/ardilla-photo.jpg',
          tag: 'Next Drop · Ardilla',
          label: 'Zooloriko Ardilla° (Drop #03) — recycled greyboard box, flat-pack die-cut sheets, engraved story card & assembled 3D sculpture',
        },
        {
          src: 'assets/images/zooloriko-1.jpg',
          tag: 'Edition · Jaguar',
          label: 'Zooloriko Jaguar — 3D layered greyboard sculpture with laser-engraved rosettes and Venezuelan wildlife story card',
        },
        {
          src: 'assets/images/zooloriko-2.jpg',
          tag: 'Edition · Tucán',
          label: 'Zooloriko Tucán — stacked laser-cut contoured toucan figure with engraved wildlife collector card',
        },
        {
          src: 'assets/images/zooloriko-3.jpg',
          tag: 'Flat-Pack Sheet',
          label: 'Complete laser-cut & engraved Jaguar kit sheet — numbered left/right contour slices (1–15) and story card ready for assembly',
        },
        {
          src: 'assets/images/zooloriko-4.jpg',
          tag: 'Process · Fabrication',
          label: 'Studio digital fabrication — CAD nesting workflow paired with desktop diode laser cutting and engraving',
          portrait: true,
        },
        {
          src: 'assets/images/zooloriko-5.jpg',
          tag: 'Process · Slices',
          label: 'Tucán kit detail — numbered contoured cardboard slices with laser-shaded beak and plumage markings',
        },
      ],
      motif: 'zoo',
      story:
        'An original Melipop flat-pack toy and wildlife storytelling collection celebrating Venezuelan and Amazonian fauna—spanning built collector editions (Jaguar & Tucán) and five upcoming Amazonas drops (Guacamaya, Sapito Minero, Ardilla, Perico & Escorpión). Each kit transforms 1.5 mm laser-cut and die-cut greyboard sheets into a tactile 3D contoured sculpture with an engraved species story card.',
      process:
        '3D organic animal modeling translated into numbered sagittal contour slices (1–13 / 1R–13R) with alignment guides, parametric sheet nesting, combined laser cutting and surface pattern engraving, and recycled greyboard flat-pack packaging design.',
      outcome:
        'A growing 7-species collectible flat-pack animal series uniting accessible digital fabrication, playful assembly, and Venezuelan biodiversity storytelling in the Melipop Shop.',
      highlights: [
        '7-species Venezuelan fauna collection: Jaguar & Tucán (built editions) + 5 Amazonas Next Drops (Guacamaya, Sapito Minero, Ardilla, Perico & Escorpión)',
        '1.5 mm die-cut & laser-engraved greyboard kits with numbered sagittal layers and alignment guides',
        'Includes an engraved educational story card and fun facts celebrating each species and its ecosystem',
      ],
      links: [
        {
          label: 'Explore Next Drops in Shop →',
          url: '#shop',
        },
      ],
    },

    // ================= S · PRODUCTS — Object design and prototypes ==========
    {
      id: 'chromatic-mobile-black-red',
      title: 'Chromatic Mobile — Black & Red',
      scale: 'S',
      subcategory: 'Object design and prototypes',
      status: 'Completed & Built',
      featured: false,
      year: '2026',
      location: 'Berlin, Germany',
      role: 'Object Designer, Digital Fabrication & Hand-Finishing',
      studio: 'Melipop',
      collaborators: 'Melicia Planchart',
      client: 'Melipop',
      image: 'assets/images/mobile-chromatic-1.jpg',
      images: [
        {
          src: 'assets/images/mobile-chromatic-1.jpg',
          tag: 'Built · Object',
          label: 'Bi-chromatic rotation — five laser-cut curved blades revealing matte black and vermilion-red faces above the red counterweight sphere',
          portrait: true,
        },
        {
          src: 'assets/images/mobile-chromatic-2.jpg',
          tag: 'Built · Silhouette',
          label: 'Full suspended silhouette — five fanned curved blades casting layered shadows across the Berlin Altbau plaster wall',
          portrait: true,
        },
        {
          src: 'assets/images/mobile-chromatic-process-1.jpg',
          tag: 'Process · Laser Cut',
          label: 'Digital fabrication — five numbered curved blades freshly laser-cut with precision pivot holes on the desktop laser bed',
          portrait: true,
        },
        {
          src: 'assets/images/mobile-chromatic-process-2.jpg',
          tag: 'Process · Paint',
          label: 'Bi-chromatic hand-finishing — rolling vibrant vermilion-red paint onto the reverse faces of the curved blades',
          portrait: true,
        },
        {
          src: 'assets/images/mobile-chromatic-process-3.jpg',
          tag: 'Process · Detail',
          label: 'Glossy red counterweight sphere halves finished to anchor the suspended kinetic balance',
        },
      ],
      motif: 'balance',
      story:
        'Inspired by Alexander Calder’s kinetic mobiles and their poetry of equilibrium, shadow, and bold colour, this lightweight hanging sculpture reinterprets the tradition through accessible desktop laser-cut fabrication—composed of five curved wooden blades painted matte charcoal-black on one face and vibrant vermilion-red on the reverse, anchored by a suspended red counterweight sphere.',
      process:
        'Designed and calibrated the five crescent-shaped blades for equilibrium, laser-cut them with precision pivot holes on a desktop laser cutter, tested rotational balance with metal jump rings, and hand-finished each blade with contrasting black and rolled red coatings alongside the glossy red sphere.',
      outcome:
        'A poetic, gently rotating ceiling mobile that shifts continuously between stark dark silhouettes and flashes of vivid red while casting layered organic shadows across the room.',
      highlights: [
        'Five laser-cut curved wooden blades calibrated for free-spinning kinetic equilibrium via metal jump rings',
        'Bi-chromatic two-sided finish: matte charcoal-black on one side and hand-rolled vermilion red on the reverse',
        'Suspended glossy red counterweight sphere anchoring the vertical composition and architectural shadows',
      ],
    },
    {
      id: 'woodpecker-chair',
      title: 'Woodpecker — Parametric Furniture',
      scale: 'S',
      subcategory: 'Object design and prototypes',
      featured: true,
      year: 'c. 2018–2021',
      location: 'Germany / Venezuela',
      role: 'Design, Concept Development, Parametric Modeling & Fabrication',
      studio: 'Melipop · TH-OWL',
      collaborators: 'Melicia Planchart',
      client: 'Open-Source Design Research & Prototype',
      image: 'assets/images/woodpecker-stool.jpg',
      images: [
        'assets/images/woodpecker-stool.jpg',
        'assets/images/woodpecker-2.jpg',
        'assets/images/woodpecker-3.jpg',
      ],
      motif: 'chair',
      story:
        'Developed during the M.Eng. in Computational Design, Woodpecker is an open furniture system that turns a flat sheet of plywood into a stable stool through bending, tension, and the springing character of a living hinge.',
      process:
        'Designed with parametric design and materiality logics, combining computational form finding, kerf-bending living-hinge studies, and CNC digital fabrication from flat-pack plywood.',
      outcome:
        'Compact, adaptable, and easy-to-assemble stool built for playful everyday use, fully customizable through parametric design and structured to scale into a larger open-source furniture family.',
      highlights: [
        'Flat-sheet plywood transformed into a self-tensioned stool via a living hinge',
        'Parametric form-finding and digital fabrication workflow',
        'Published open-source design research paper and full showcase presentation',
      ],
      links: [
        {
          label: 'Read Research Paper (ResearchGate) ↗',
          url: 'https://www.researchgate.net/publication/396473066_DEVELOPMENT_OF_DESIGN_CRITERIA_FOR_AN_OPEN_SOURCE_DESIGN_In_the_Context_of_The_Makers_Movement_Digital_Fabrication_and_Living_Labs',
        },
        {
          label: 'View Showcase Slides ↗',
          url: 'https://www.canva.com/design/DAGzT_pyhK4/1VpWdTjrc98ZB_1ETHv5GA/view?utm_content=DAGzT_pyhK4&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h16d7550f4d',
        },
      ],
    },
    {
      id: 'chacao-drum-container',
      title: 'Drum Recycling Container ("Contenedor Tipo-Tambor")',
      scale: 'S',
      subcategory: 'Object design and prototypes',
      featured: false,
      year: 'c. 2015',
      location: 'Chacao, Caracas, Venezuela',
      role: 'Design Team Lead & Project Manager',
      studio: 'ProDiseño · Municipality of Chacao',
      collaborators: 'Moisés P. Ramírez, Mario De Fina, Gabriela Mora, Vanessa Pan, José "Cheo" Carvajal & Jaime Cruz',
      client: 'Municipality of Chacao',
      image: 'assets/images/chacao-drum-plaza.jpg',
      images: [
        {
          src: 'assets/images/chacao-drum-plaza.jpg',
          tag: 'Urban Plaza · Eco Punto',
          label: 'Linear 5-stream Eco Punto recycling station installed in a public plaza in Chacao, Caracas — color-coded rolling drums & information totem',
        },
        {
          src: 'assets/images/chacao-drum-park.jpg',
          tag: 'Public Park · Radial Hub',
          label: 'Radial Eco Punto configuration in a neighborhood park — compact 360° access for pedestrians paired with central wayfinding totem',
        },
        {
          src: 'assets/images/chacao-drum-product.jpg',
          tag: 'Product · Graphic Identity',
          label: 'Contenedor Tipo-Tambor industrial design — rotating drum on tubular steel cradle with circular economy graphics (Reciclar · Diseñar · Producir · Distribuir · Reutilizar)',
        },
        {
          src: 'assets/images/chacao-drum-system.jpg',
          tag: 'System · Color Coding',
          label: '5-stream material color system (Aluminium, Tetrapak, Paper/Cardboard, Glass, Plastic) paired with 1:1 human-scale linear station elevation',
        },
        {
          src: 'assets/images/chacao-drum-configs.jpg',
          tag: 'Modular Configurations',
          label: 'Adaptable urban footprints — 5-drum radial island for open parks and 3-drum linear station for compact sidewalks',
        },
        {
          src: 'assets/images/chacao-drum-ergonomics.jpg',
          tag: 'Ergonomics · Mechanics',
          label: 'Dimensions (100 × 45 cm), construction components, integrated plastic bottle crusher, and ergonomic 3-step rolling collection (Quitar → Rodar → Vaciar)',
        },
        {
          src: 'assets/images/chacao-drum-prototypes.jpg',
          tag: 'Models & 1:1 Prototype',
          label: 'Iterative scale models testing rolling trolleys & multi-drum racks alongside the full-scale 1:1 green drum prototype',
        },
      ],
      motif: 'vessels',
      story:
        'Human-centered social innovation consultancy for the Municipality of Chacao, creating a durable urban drum recycling container ("Contenedor Tipo-Tambor") designed directly around community waste-sorting habits.',
      process:
        'Field observation, participatory community prototyping, graphic signage integration, and iterative redesign across a three-part civic sustainability initiative with ProDiseño.',
      outcome:
        'Implemented municipal recycling product uniting ergonomics, clear visual sorting cues, and urban durability.',
      highlights: [
        'Human-centered civic product developed with ProDiseño and Municipality of Chacao',
        'Part of a three-part community recycling and social innovation program',
        'Integrated industrial design, graphic wayfinding, and field-tested prototyping',
      ],
    },
    {
      id: 'chacao-recycled-backpack',
      title: 'Recycled City-Banner Backpack',
      scale: 'S',
      subcategory: 'Object design and prototypes',
      featured: false,
      year: 'c. 2015',
      location: 'Chacao, Caracas, Venezuela',
      role: 'Design Team Lead, Product Designer & Project Manager',
      studio: 'ProDiseño · Municipality of Chacao',
      collaborators: 'Chacao Community',
      client: 'Municipality of Chacao',
      image: 'assets/images/chacao-backpack-lookbook.jpg',
      images: [
        {
          src: 'assets/images/chacao-backpack-lookbook.jpg',
          tag: 'Lookbook · Upcycled',
          label: 'Recycled City-Banner Backpacks worn in everyday urban use — each piece unique from repurposed municipal vinyl tarpaulins',
        },
        {
          src: 'assets/images/chacao-backpack-kit.jpg',
          tag: 'DIY · No-Sew Kit',
          label: 'No-sew fabrication kit — pre-cut municipal vinyl banner strips, rivet gun, rivets, tape & simple hand tools for local assembly',
        },
        {
          src: 'assets/images/chacao-backpack-model-1.jpg',
          tag: 'Prototype · Sport',
          label: 'Expandable roll-top green & white banner backpack with cross-riveted straps',
        },
        {
          src: 'assets/images/chacao-backpack-model-2.jpg',
          tag: 'Prototype · Everyday',
          label: 'Compact folded daypack configuration crafted from green municipal vinyl banners',
        },
        {
          src: 'assets/images/chacao-backpack-model-3.jpg',
          tag: 'Prototype · Detail',
          label: 'Close-up strap & closure geometry riveted without sewing machines',
        },
      ],
      motif: 'vessels',
      story:
        'A foldable, expandable backpack crafted from repurposed city advertising banner tarpaulin—designed as a low-cost reusable alternative to single-use plastic bags that keeps advertising waste out of landfills.',
      process:
        'Engineered a no-sew, low-tech assembly using rivets and tape so the backpack can be produced locally without sewing machines or specialized skills, paired with community workshops and digital reward concepts.',
      outcome:
        'Scalable circular-design product extending the lifespan of municipal vinyl banners while engaging residents directly in the making process.',
      highlights: [
        'Repurposed municipal tarpaulin banners assembled without sewing (rivets & tape)',
        'Foldable, expandable, low-cost alternative to single-use plastic bags',
        'Designed for local community production and circular material reuse',
      ],
    },
    {
      id: 'chacao-recycled-bag',
      title: 'Recycled Supermarket Bag',
      scale: 'S',
      subcategory: 'Object design and prototypes',
      featured: false,
      year: 'c. 2015',
      location: 'Chacao, Caracas, Venezuela',
      role: 'Design Team Lead, Product Designer & Project Manager',
      studio: 'ProDiseño · Municipality of Chacao',
      collaborators: 'Local School Volunteers',
      client: 'Municipality of Chacao',
      image: 'assets/images/chacao-bag-1.png',
      images: [
        'assets/images/chacao-bag-1.png',
        'assets/images/chacao-bag-2.png',
        'assets/images/chacao-bag-3.png',
      ],
      motif: 'vessels',
      story:
        'Circular product and social-awareness initiative transforming discarded municipal and advertising banners into die-cut reusable supermarket bags in a context where single-use plastic remained the norm.',
      process:
        'Developed a clean die-cut manufacturing pattern for rapid low-cost production, organizing local school volunteers to clean and prepare recovered banners.',
      outcome:
        'Affordable reusable shopping bags that reduced landfill waste while bringing younger generations into hands-on conversations about plastic reuse.',
      highlights: [
        'Die-cut reusable supermarket bags produced from discarded city banners',
        'School volunteer engagement for material cleaning and sustainability education',
        'Low-cost circular alternative promoting plastic waste awareness',
      ],
    },

    // ================= M · INTERIORS ========================================
    {
      id: 'apartment-savigny-platz-1',
      title: 'Apartment in Savigny Platz I',
      scale: 'M',
      subcategory: 'Interiors · Space Optimization',
      status: 'Design Completed · Upcoming Construction',
      featured: true,
      year: '2026',
      location: 'Berlin, Germany',
      role: 'Interior Design, Custom-Made Furniture & Lighting Concept',
      studio: 'Melipop, +Espacio',
      collaborators: '+Espacio',
      client: 'Private Residence · Savignyplatz (Kinderzimmer Federico)',
      image: 'assets/images/savignyplatz-federico-render.jpg',
      images: [
        {
          src: 'assets/images/savignyplatz-federico-render.jpg',
          tag: 'Design Project',
          label: 'Proposed 3D interior visualization — steel-blue study wall, oak-framed cabinetry, backlit shelves & loft stairs',
        },
        {
          src: 'assets/images/savignyplatz-federico-elevation-loft.jpg',
          tag: 'Elevation 01',
          label: 'Interior elevation — custom oak mezzanine loft railing, cozy lounge nook, poufs & layered lighting',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-federico-elevation-bed.jpg',
          tag: 'Elevation 02',
          label: 'Interior elevation — slatted oak bed wall, built-in wardrobe, Lumira pendant & petrol-blue window study zone',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-federico-loft.jpg',
          tag: 'Design Project',
          label: 'Early spatial concept — mezzanine loft bed, indoor swing & music/sports storage study',
        },
        {
          src: 'assets/images/savignyplatz-federico-plan-lower.jpg',
          tag: 'Plan · Lower Level',
          label: 'Ground-level floor & lighting plan — lounge nook, study desk, NOX wall & table lamps and Cambrea floor lamp',
        },
        {
          src: 'assets/images/savignyplatz-federico-plan-upper.jpg',
          tag: 'Plan · Mezzanine',
          label: 'Upper mezzanine level & lighting plan — elevated bed zone, Lumira linen pendant & Arilda wall sconces',
        },
        {
          src: 'assets/images/savignyplatz-federico-before-1.jpg',
          tag: 'Before',
          label: 'Existing room before renovation — original layout with two white bunk beds',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-federico-before-2.jpg',
          tag: 'Before',
          label: 'Existing room before renovation — play area, foosball table & stucco ceiling',
          portrait: true,
        },
      ],
      beforeAfter: {
        mode: 'proposal',
        badge: 'In Planning · Not Yet Built',
        title: 'Before & Design Proposal',
        note: 'Existing room survey paired with the approved interior, custom furniture, colour palette, and lighting design concept. Construction is scheduled as the next phase.',
        before: {
          src: 'assets/images/savignyplatz-federico-before-1.jpg',
          label: 'Before · Existing Room',
          portrait: true,
        },
        after: {
          src: 'assets/images/savignyplatz-federico-render.jpg',
          label: 'Project · 3D Proposal',
          portrait: false,
        },
      },
      motif: 'rooms',
      story:
        'Space optimization for Kinderzimmer Federico in a classic Berlin Altbau apartment at Savignyplatz—transforming a high-ceilinged room currently crowded by two bulky beds into an airy, multi-zone environment for sleep, study, storage, and active play.',
      process:
        'Starting from on-site documentation of the existing room, developed detailed floor plans (Grundriss), interior elevations (Ansichten), a warm-oak, denim-blue, ochre, and terracotta colour & textile palette, a layered lighting plan, and 3D interior visualizations. Currently in pre-construction phase.',
      outcome:
        'A cohesive bespoke mezzanine loft and study wall concept uniting elevated sleeping quarters, a cozy reading/lounge nook below, custom oak-framed white cabinetry with backlit study shelving, and curated lighting (Lumira linen pendant, Dexity NOX & Sklum Arilda/Cambrea fixtures).',
      highlights: [
        'Status: Full interior, bespoke furniture & lighting concept completed (not yet built)',
        'Custom oak-framed white cabinetry, backlit floating shelves & dedicated study desk',
        'Elevated oak mezzanine loft with cozy lounge nook, slatted bed wall & full-height wardrobe',
        'Coordinated warm-white, light oak, denim/steel blue, ochre & terracotta palette with layered lighting',
      ],
    },
    {
      id: 'apartment-savigny-platz-2',
      title: 'Apartment in Savigny Platz II',
      scale: 'M',
      subcategory: 'Interiors · Space Optimization',
      status: 'Completed & Built',
      featured: true,
      year: '2026',
      location: 'Berlin, Germany',
      role: 'Interior Design, Custom-Made Furniture & Lighting Concept',
      studio: 'Melipop, +Espacio',
      collaborators: '+Espacio',
      client: 'Private Residence · Savignyplatz (Kinderzimmer Carlotta)',
      image: 'assets/images/savignyplatz-carlotta-cover.jpg',
      images: [
        {
          src: 'assets/images/savignyplatz-carlotta-elevation-vanity.jpg',
          tag: 'Elevation 01',
          label: 'Interior elevation — acoustic wood-slat vanity wall, integrated mirror, loft bed & brass lighting',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-elevation-railing.jpg',
          tag: 'Elevation 02',
          label: 'Interior elevation — bespoke rounded-corner oak loft railing (Geländerdesign) over the Berlin door & wardrobes',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-elevation-ladder.jpg',
          tag: 'Elevation 03',
          label: 'Interior elevation — dusty-rose (Altrosa) accent wall, oak loft ladder & full-height mirrored wardrobe',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-elevation-window.jpg',
          tag: 'Elevation 04',
          label: 'Interior elevation — Savignyplatz window wall, taupe-mauve curtains, Japandi pendant & climbing wall',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-plan-lower.jpg',
          tag: 'Plan · Lower Level',
          label: 'Ground-level floor & lighting plan — desk, wardrobe, brass Bicorp, Fleka & Divone lamps and Seifert chair',
        },
        {
          src: 'assets/images/savignyplatz-carlotta-plan-upper.jpg',
          tag: 'Plan · Mezzanine',
          label: 'Upper mezzanine level & lighting plan — elevated bed zone, brass Bicorp sconces & 40 cm Japandi pendant',
        },
        {
          src: 'assets/images/savignyplatz-carlotta-after-study.jpg?v=2',
          tag: 'Built · After',
          label: 'Completed room — study desk, recessed slatted shelving, brass lighting, mauve-taupe curtains & Japandi pendant',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-after-loft.jpg?v=2',
          tag: 'Built · After',
          label: 'Completed room — custom oak mezzanine loft with rounded railing, acoustic wood-slat vanity niche & mirror',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-after-evening.jpg?v=2',
          tag: 'Built · After',
          label: 'Completed room — double-height timber loft volume and warm evening lighting atmosphere',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-after-entry.jpg?v=2',
          tag: 'Built · After',
          label: 'Completed room — entrance perspective under the exposed timber loft beams looking toward Savignyplatz',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-after-wardrobe.jpg?v=2',
          tag: 'Built · After',
          label: 'Completed room — dusty-rose (Altrosa) wall, custom wooden loft ladder & full-height mirrored wardrobe',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-after-mezzanine-wide.jpg?v=2',
          tag: 'Built · Mezzanine',
          label: 'Completed mezzanine level — pine sleeping deck, wrap-around acoustic wood slats, brass Bicorp sconces & rounded birch railing',
        },
        {
          src: 'assets/images/savignyplatz-carlotta-after-mezzanine-nook.jpg?v=2',
          tag: 'Built · Mezzanine',
          label: 'Completed mezzanine level — warm brass reading light, acoustic slat headboard & concealed birch cable panel',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-after-mezzanine-detail.jpg?v=2',
          tag: 'Built · Mezzanine',
          label: 'Completed mezzanine craftsmanship — acoustic oak slats, white book ledges, built-in power cube & rounded railing detail',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-before-1.jpg',
          tag: 'Before',
          label: 'Existing room before renovation — doorway perspective looking toward the Savignyplatz window',
          portrait: true,
        },
        {
          src: 'assets/images/savignyplatz-carlotta-before-2.jpg',
          tag: 'Before',
          label: 'Existing room before renovation — original low bed wall next to the window',
          portrait: true,
        },
      ],
      beforeAfter: {
        mode: 'slider',
        badge: 'Completed & Built',
        title: 'Before & After Transformation',
        note: 'Drag the slider to compare the room from the exact same doorway before renovation and after construction—followed by the transformation into the custom oak mezzanine and vanity niche.',
        before: {
          src: 'assets/images/savignyplatz-carlotta-before-1.jpg',
          label: 'Before · Existing Room',
        },
        after: {
          src: 'assets/images/savignyplatz-carlotta-after-entry.jpg?v=2',
          label: 'After · Built Result',
        },
        secondaryBefore: {
          src: 'assets/images/savignyplatz-carlotta-before-2.jpg',
          label: 'Before · Old Bed Wall',
        },
        secondaryAfter: {
          src: 'assets/images/savignyplatz-carlotta-after-loft.jpg?v=2',
          label: 'After · Built Loft & Vanity Niche',
        },
      },
      motif: 'rooms',
      story:
        'Completed space optimization for Kinderzimmer Carlotta in a Berlin Altbau apartment overlooking Savignyplatz—elevating the sleeping zone onto a custom timber mezzanine to free up the full floor footprint for study, dressing, storage, and calm daily living.',
      process:
        'Developed full architectural floor plans (Grundriss), four rendered interior elevations (Ansichten), bespoke rounded railing detailing (Geländerdesign), a Warmweiß, Cremebeige, light oak, Altrosa, Taupe & Mattgold palette, layered lighting specifications, and coordinated on-site execution through completion.',
      outcome:
        'A warm, luminous built room uniting an elevated birch/oak loft bed with signature rounded railing, full-height built-in and mirrored wardrobes tucked beneath the timber beams, an acoustic wood-slat vanity niche with mirror and rolling storage, recessed wall shelving, mauve-taupe curtains, and glowing brass fixtures (Fleka, Bicorp, Divone & natural-fiber Japandi pendant).',
      highlights: [
        'Completed & built: custom timber mezzanine loft with bespoke rounded-corner railing (Geländerdesign)',
        'Acoustic oak-slat vanity niche with integrated mirror, baskets & pink-cushioned rolling drawer unit',
        'Full-height built-in wardrobes (including mirrored doors) and oak loft ladder against an Altrosa accent wall',
        'Layered matte-gold & natural-fiber lighting (Japandi pendant, Fleka swing-arm, Bicorp sconces & Divone desk lamp)',
      ],
    },
    {
      id: 'kita-hiddeser-berg',
      title: 'KITA Hiddeser Berg — Classroom Renovation',
      scale: 'M',
      subcategory: 'Interiors · Wall Concepts',
      featured: true,
      year: '2018',
      location: 'Hiddeser Berg, Germany',
      role: 'Volunteer Project Manager — Concept, Graphic Design & Implementation',
      studio: 'Melipop',
      collaborators: 'KITA Hiddeser Berg Community',
      client: 'KITA Hiddeser Berg (Public Kindergarten)',
      image: 'assets/images/kita-3.png',
      images: [
        {
          src: 'assets/images/kita-3.png',
          tag: 'After',
          label: 'After — renovated classroom with organic lime-green hill wall graphic, lantern lighting & organized learning zones',
        },
        {
          src: 'assets/images/kita-4.png',
          tag: 'After',
          label: 'After — wide view of the transformed back wall, orange entrance door & custom wavy green mural',
        },
        {
          src: 'assets/images/kita-2.png',
          tag: 'After',
          label: 'After — detail of the continuous green landscape graphic wrapping toward the garden windows',
        },
        {
          src: 'assets/images/kita-hiddeser-berg.png',
          tag: 'Before',
          label: 'Before — original flat yellow wall and red-framed chalkboard prior to the classroom renovation',
        },
      ],
      motif: 'playground',
      story:
        'Interior design proposals and hands-on classroom renovation for a public kindergarten in Germany, creating functional, warm, and child-friendly spaces for learning, care, and daily activities.',
      process:
        'Led spatial concept development, bespoke green organic wave wall graphics, colour coordination, and on-site implementation organization with volunteer teams.',
      outcome:
        'Transformed classroom interior documented Before and After, bringing calm visual rhythm, acoustic warmth, and playful identity to the children’s daily environment.',
      highlights: [
        'Public kindergarten classroom spatial and graphic wall concept',
        'Custom wavy green wall illustration transforming the learning zone',
        'End-to-end volunteer project management and on-site execution',
      ],
    },
    {
      id: 'compact-kitchen-renovation',
      title: 'Compact Kitchen Renovation',
      scale: 'M',
      subcategory: 'Interiors · Small Spaces',
      status: 'Completed & Built',
      featured: false,
      year: '2024–2025',
      location: 'Berlin, Germany',
      role: 'Interior Designer & Custom Cabinetry Designer',
      studio: 'Melipop',
      collaborators: 'Melicia Planchart',
      client: 'Private Residence',
      image: 'assets/images/compact-kitchen-2.png',
      images: [
        {
          src: 'assets/images/compact-kitchen-2.png',
          tag: 'Built · Photo',
          label: 'Completed compact kitchen — black granite breakfast peninsula, white custom cabinetry & deep blue backsplash',
          portrait: true,
        },
        {
          src: 'assets/images/compact-kitchen-photo-open.jpg',
          tag: 'Built · Photo',
          label: 'Open-plan connection — black granite peninsula linking the compact kitchen with the dining and living area',
        },
        {
          src: 'assets/images/compact-kitchen-photo-galley.jpg',
          tag: 'Built · Photo',
          label: 'Galley workspace — built-in oven, gas cooktop, custom white cabinetry with integrated aluminum pulls & laundry niche',
          portrait: true,
        },
        {
          src: 'assets/images/compact-kitchen-photo-corridor.jpg',
          tag: 'Built · Photo',
          label: 'Galley corridor — parallel custom storage walls, peninsula drawers, refrigerator & compact laundry zone',
          portrait: true,
        },
        {
          src: 'assets/images/compact-kitchen-photo-bar.jpg',
          tag: 'Built · Photo',
          label: 'Frontal view — breakfast bar peninsula with stools, range hood, microwave & upper cabinetry',
          portrait: true,
        },
        {
          src: 'assets/images/compact-kitchen-plan.png',
          tag: 'Plan',
          label: 'Dimensioned floor plan (Planta) — compact galley layout, breakfast peninsula & integrated laundry niche',
        },
        {
          src: 'assets/images/compact-kitchen-elevation-1.png',
          tag: 'Elevation 01',
          label: 'Frontal elevation (Alzado frontal) — cooking wall, custom cabinets with continuous aluminum pulls & laundry stack',
        },
        {
          src: 'assets/images/compact-kitchen-elevation-2.png',
          tag: 'Elevation 02',
          label: 'Frontal elevation (Alzado frontal) — opposite storage wall, refrigerator & granite breakfast peninsula',
        },
        {
          src: 'assets/images/compact-kitchen-render.png',
          tag: '3D Render',
          label: '3D perspective study — custom millwork, deep blue backsplash & breakfast peninsula',
        },
      ],
      motif: 'blocks',
      story:
        'Small-space kitchen renovation maximizing storage capacity, workspace ergonomics, and social dining within a compact residential footprint.',
      process:
        '3D perspective visualization, custom-made cabinet detailing, and dimensioned architectural floor plan and frontal elevations (planta y alzados frontales) coordinating millwork, continuous aluminum pulls, granite countertops, appliances, laundry stack, and peninsula bar seating.',
      outcome:
        'Completed compact kitchen with bespoke cabinetry, deep blue glass backsplash, integrated laundry niche, and a black granite breakfast peninsula opening directly toward the living area.',
      highlights: [
        'Custom-made cabinetry with continuous aluminum pulls tailored to tight spatial tolerances',
        'Dimensioned floor plan, frontal elevations, and 3D perspective studies',
        'Integrated black granite breakfast peninsula and concealed stacked laundry zone',
      ],
    },
    {
      id: 'kitchen-corner-renovation',
      title: 'Kitchen Corner Renovation — Boiler Niche',
      scale: 'M',
      subcategory: 'Interiors · Small Spaces',
      status: 'Completed & Built',
      featured: false,
      year: '2026',
      location: 'Berlin, Germany',
      role: 'Interior & Spatial Designer',
      studio: 'Melipop',
      collaborators: 'Melicia Planchart',
      client: 'Private Residence',
      image: 'assets/images/kitchen-corner-after.jpg',
      images: [
        {
          src: 'assets/images/kitchen-corner-after.jpg',
          tag: 'Built · After',
          label: 'Completed kitchen corner — custom-notched white shelving, woven seagrass & striped baskets, greenery & warm oak coffee station',
          portrait: true,
        },
        {
          src: 'assets/images/kitchen-corner-after-window.jpg',
          tag: 'Built · After',
          label: 'Lived-in daylight perspective beside the Berlin apartment window — warm timber backsplash & reorganized corner niche',
          portrait: true,
        },
        {
          src: 'assets/images/kitchen-corner-concept.jpg',
          tag: 'Concept',
          label: 'Design concept — open white shelving calibrated around the exposed copper pipes with woven baskets and greenery',
          portrait: true,
        },
        {
          src: 'assets/images/kitchen-corner-process-2.jpg',
          tag: 'Process',
          label: 'Installation — freshly painted wall with three custom-notched white shelves fitted seamlessly around the four copper pipes',
          portrait: true,
        },
        {
          src: 'assets/images/kitchen-corner-before-wide.jpg',
          tag: 'Before',
          label: 'Before renovation — unpainted boiler footprint, exposed copper piping and dangling cable above the oak countertop',
          portrait: true,
        },
      ],
      beforeAfter: {
        mode: 'slider',
        badge: 'Completed & Built',
        title: 'Before & After Transformation',
        note: 'Drag the slider to compare the unpainted boiler corner with exposed copper pipes before renovation against the finished open-shelving nook.',
        before: {
          src: 'assets/images/kitchen-corner-before-wide.jpg',
          label: 'Before · Exposed Boiler Wall',
        },
        after: {
          src: 'assets/images/kitchen-corner-after.jpg',
          label: 'After · Styled Corner Nook',
        },
        secondaryBefore: {
          src: 'assets/images/kitchen-corner-before-detail.jpg',
          label: 'Before · Unpainted Wall & Copper Pipes',
        },
        secondaryAfter: {
          src: 'assets/images/kitchen-corner-concept.jpg',
          label: 'After · Design Concept Proposal',
        },
      },
      motif: 'niche',
      story:
        'A small-scale interior intervention in a Berlin apartment addressing an awkward kitchen corner left unpainted and filled with exposed copper heating pipes after removing an old gas water heater—turning an eyesore into a calm, warm, and functional coffee and storage nook.',
      process:
        'Started by translating the constraint of the four vertical copper pipes into an intentional architectural feature: repainted the raw wall white, developed a visual styling concept, custom-notched three white shelves to wrap cleanly around the pipes flush with the adjacent upper cabinet, and organized daily essentials into tactile woven seagrass and striped baskets.',
      outcome:
        'A welcoming, tidy kitchen corner uniting custom-fitted open shelving, warm woven textures, an upper plant softening the horizontal ceiling pipes, and a clutter-free oak countertop coffee station.',
      highlights: [
        'Low-budget, high-impact micro-renovation resolving unpainted walls and exposed copper pipes after boiler removal',
        'Three custom-notched white shelves aligned with the existing upper kitchen cabinet and wrapped cleanly around the vertical pipes',
        'Woven natural-fiber and striped baskets concealing small appliances and everyday clutter while warming up the copper and oak palette',
      ],
    },
    {
      id: 'magia-jumps-playground',
      title: 'Magia Jumps Recreational Park',
      scale: 'M',
      subcategory: 'Interiors · Entertainment Venue',
      status: 'Completed & Built',
      featured: false,
      year: 'c. 2016',
      location: 'Venezuela',
      role: 'Architect & Design Concept Development',
      studio: 'Melipop',
      collaborators: 'Máxima Duda',
      client: 'Magia Jumps',
      image: 'assets/images/magia-jumps-interior.jpg',
      images: [
        {
          src: 'assets/images/magia-jumps-interior.jpg',
          tag: 'Built · Interior & Lighting',
          label: 'Completed recreational park interior — custom geometric suspended LED ceiling grid, panoramic wall murals, safety play floor & parents’ bar counter',
        },
        {
          src: 'assets/images/magia-jumps-storefront.jpg',
          tag: 'Built · Mall Storefronts',
          label: 'Mall entrance façades — illuminated play-button glass doors, brand character signage & circus-train window vinyl graphics',
        },
        {
          src: 'assets/images/magia-jumps-murals.jpg',
          tag: 'Wall Graphics · Identity',
          label: 'Bespoke large-scale wall graphic murals — vibrant magenta, lime, turquoise & yellow illustrated world wrapping the entire play arena',
        },
        {
          src: 'assets/images/magia-jumps-plan.jpg',
          tag: 'Plan · 940 m² Layout',
          label: 'Architectural floor plan & area schedule — 428 m² active play zone, party rooms, parents’ lounge, food kiosks & Magia Toys shop (Stages 1 & 2)',
        },
        {
          src: 'assets/images/magia-jumps-sections.jpg',
          tag: 'Sections & Elevation',
          label: 'Longitudinal architectural sections with suspended lighting grid & storefront glass/vinyl façade elevation',
        },
        {
          src: 'assets/images/magia-jumps-before.jpg',
          tag: 'Before · Raw Shell',
          label: 'Existing raw shopping-mall concrete shell prior to spatial intervention, custom lighting and graphic build-out',
        },
      ],
      motif: 'playground',
      story:
        'Full store concept and interior architecture for the Magia Jumps recreational park, translating movement, playful colour, and discovery into an energetic, family-friendly entertainment venue.',
      process:
        'Led spatial concept development, bespoke lighting, large-scale wall graphic design, engineering project coordination, and on-site construction supervision.',
      outcome:
        'Built indoor recreational park uniting vibrant spatial graphics, custom lighting, and active play zones.',
      highlights: [
        'Complete store concept, spatial layout, and entertainment venue architecture',
        'Integrated lighting design, custom wall graphics, and brand identity',
        'Full construction supervision and multidisciplinary engineering coordination',
      ],
    },
    {
      id: 'apartment-renovation-450',
      title: 'Apartment Renovation (450 sqm)',
      scale: 'M',
      subcategory: 'Interiors · Residential',
      status: 'Completed & Built',
      featured: false,
      year: 'c. 2016–2018',
      location: 'Caracas, Venezuela',
      role: 'Interior Design, Supervision, Material Selection & Custom Furniture',
      studio: 'Melipop',
      collaborators: 'Melicia Planchart',
      client: 'Private Residence',
      image: 'assets/images/apt450-1.png',
      images: [
        {
          src: 'assets/images/apt450-1.png',
          tag: 'Built',
          label: 'Built dining alcove — curved planter ledge, marble flooring, frosted glass transom & brass pendant lighting',
        },
        {
          src: 'assets/images/apt450-2.png',
          tag: 'Project Image',
          label: '3D architectural visualization — curved dining partition, transom window, low planter counter & timber door detailing',
        },
      ],
      motif: 'rooms',
      story:
        'Comprehensive 450 m² residential apartment renovation unifying open social dining and living spaces with bespoke millwork, curated materials, and custom-designed furniture.',
      process:
        'Full architectural floor-plan reconfiguration, 3D interior visualization, material and lighting specification, custom furniture detailing, and on-site supervision.',
      outcome:
        'Completed 450 sqm residence balancing warm natural finishes, tailored storage, and contemporary spatial flow.',
      highlights: [
        '450 m² full-scope interior architecture and spatial reconfiguration',
        'Custom-designed furniture pieces and curated material palette',
        'End-to-end 3D visualization, architectural plans, and construction supervision',
      ],
    },
    {
      id: 'perception-workshop-ucv',
      title: 'Perception Workshop — Public Space Intervention',
      scale: 'M',
      subcategory: 'Interiors · Public Space & Workshop',
      featured: false,
      year: '2012',
      location: 'FAU-UCV, Caracas, Venezuela',
      role: 'Prof. Tutor, Design Concept Development & Supervision',
      studio: 'FAU-UCV',
      collaborators: 'Melicia Planchart, Miguel Bracelli & Francisco Paul',
      client: 'FAU-UCV Academic Workshop',
      image: 'assets/images/perception-1.png',
      images: [
        'assets/images/perception-1.png',
        'assets/images/perception-2.png',
        'assets/images/perception-3.png',
        'assets/images/perception-4.png',
      ],
      motif: 'playground',
      story:
        'Participatory public space intervention and spatial perception workshop at FAU-UCV investigating how lightweight ephemeral installations alter human movement, perspective, and collective interaction.',
      process:
        'Co-led studio concept development, 1:1 physical prototyping, and live campus installation supervision with students and co-tutors Miguel Bracelli and Francisco Paul.',
      outcome:
        'Built full-scale public space intervention transforming everyday university circulation into an active perceptual landscape.',
      highlights: [
        'Full-scale participatory public space intervention at FAU-UCV (2012)',
        'Co-led with Miguel Bracelli and Francisco Paul',
        'Explored spatial perception, lightweight assembly, and public engagement',
      ],
    },
    {
      id: 'melipop-childrens-rooms',
      title: 'Melipop Wall Concepts Catalog',
      scale: 'M',
      subcategory: 'Interiors · Wall Concepts',
      featured: true,
      year: '2024–2026',
      location: 'Berlin, Germany',
      role: 'Lead Spatial, Colour & Graphic Designer',
      studio: 'Melipop',
      collaborators: 'Melipop',
      client: 'Interior Catalog & Private Clients',
      image: 'assets/images/wall-concepts.png',
      images: [
        'assets/images/wall-concepts.png',
        'assets/images/wall-concepts-2.png',
        'assets/images/wall-concepts-3.png',
      ],
      motif: 'blocks',
      story:
        'A curated interior wall-concepts catalog for children’s bedrooms, teenage bedrooms, master bedrooms, living rooms, and home offices—designed with softness, play, gentle colours, and custom geometric wall illustrations.',
      process:
        'Developed cohesive colour palettes (including Paarl #a95225, Moss Green #5F724C, Comet #9e9298, Taupe #a37c77, slate, teal, and ochre) paired with custom architectural wall compositions tailored to each room’s rhythm.',
      outcome:
        'Four signature interior collections ready for bespoke residential application across bedrooms, workspaces, and shared living spaces.',
      highlights: [
        'Children Bedrooms: #Geometry-Garden, #Warm-Meadow, #Calm-Currents',
        'Teenage Bedrooms: #Modern-Peaks, #Flowing-Horizons, #Sunset-Waves',
        'Master Bedrooms: #Diagonal-Energy, #Sunbeam-Stripes',
        'Living Rooms & Home Office: #Bright-Balance-Zone, #Warm-Arc-Workspace, #Bauhaus-Composition, #Soft-Fracture',
      ],
    },

    // ================= L · ARCHITECTURE =====================================
    {
      id: 'house-restoration-fruto-vivas',
      title: 'Casa Bali — Fruto Vivas Residence Restoration',
      scale: 'L',
      subcategory: 'Residential Restoration · Lighting & Furniture',
      featured: true,
      year: '2024–2025',
      location: 'Venezuela',
      role: 'Interior & Spatial Designer, Lighting Designer & Furniture Consultant',
      studio: 'Melipop',
      collaborators: 'Tomás Mena · Original Architecture by Fruto Vivas',
      client: 'Private Residence',
      image: 'assets/images/fruto-vivas-deck.png',
      images: [
        'assets/images/fruto-vivas-deck.png',
        'assets/images/fruto-vivas-dining.png',
        'assets/images/fruto-vivas-3.png',
        'assets/images/fruto-vivas-4.png',
      ],
      motif: 'tropical',
      story:
        'Restoration of an iconic mid-century tropical residence originally designed by award-winning architect Fruto Vivas—transforming previously dark spaces and unlandscaped grounds through recovery of original architectural elements, kitchen and bathroom renovations, wood restoration, and landscape design.',
      process:
        'Developed comprehensive interior, exterior, and landscape lighting concepts alongside luminaire specification and contemporary furniture curation, balancing the residence’s iconic stone-and-timber character with warm modern accents.',
      outcome:
        'Revitalized mid-century tropical landmark uniting sculptural Italian lighting, restored natural timber, reflecting-pool deck ambiance, and curated statement furniture across indoor and courtyard living spaces.',
      highlights: [
        'Luminaires specified: Foscarini Rituals 3er Set, Foscarini Gregg Outdoor, Foscarini Jamaica, Foscarini Big Bang White R7s, and Prandina wall lamps',
        'Furniture curated: Riva 1920 Kauri Bree e Onda dining table and Platone by Filippo Protasoni',
        'Full interior, exterior pergola deck, courtyard bar/lounge, and garden stepping-stone lighting design',
      ],
    },
    {
      id: 'house-renovation-spandau',
      title: 'Casa K&B — House Renovation Spandau',
      scale: 'L',
      subcategory: 'Architecture · Renovation & Spatial Concept',
      status: 'Concept & Planning · 2025–2026',
      featured: true,
      year: '2025–2026',
      location: 'Berlin-Spandau, Germany',
      role: 'Architect, Interior Designer, Spatial Concept & Furniture Consultant',
      studio: 'Melipop',
      collaborators: 'Claudia Moccia',
      client: 'Private Residence',
      image: 'assets/images/casa-kb-section-hd.jpg?v=2',
      images: [
        {
          src: 'assets/images/casa-kb-section-hd.jpg?v=2',
          tag: '3-Level Section Cutaway',
          label: 'Full architectural section cutaway across all three levels — basement lounge & wine storage, ground dining & slatted pergola terrace, top master suite & bath',
        },
        {
          src: 'assets/images/casa-kb-basement-1-hd.jpg?v=2',
          tag: 'Basement · Wellness & Lounge',
          label: 'Lower-level cutaway — cedar sauna with warm LED glow, walk-in shower, home gym, media lounge, laundry room & slatted oak walk-in storage',
        },
        {
          src: 'assets/images/casa-kb-basement-2-hd.jpg?v=2',
          tag: 'Basement · Opposite Angle',
          label: 'Opposite axonometric perspective showing custom oak wine & display shelving, stairwell, mustard lounge, mirrored gym & marble laundry counter',
        },
        {
          src: 'assets/images/casa-kb-ground-hd.jpg?v=3',
          tag: 'Ground Floor · 3D Cutaway',
          label: 'Redesigned Ground Floor (Erdgeschoss) — widened entry, reversed central oak staircase, home office/study with unobstructed folding doors, renewed U-kitchen, marble dining room, wood-burning Kamin lounge & furnished pergola terrace',
        },
        {
          src: 'assets/images/casa-kb-upper-hd.jpg?v=2',
          tag: 'Upper Floor · 3D Cutaway',
          label: 'Redesigned Upper Floor (Obergeschoss) — master suite, walk-in dressing corridor (Ankleide), expanded bathroom with walk-in shower over the closed 1967 stair void, second upper bathroom & glass-railed balconies',
        },
        {
          src: 'assets/images/casa-kb-section-stairs-plan.jpg',
          tag: 'Section · Staircase Solution',
          label: 'Architectural section (Schnitt – Entwurf) — demolishing the overly steep 51.5° 1967 stair (red) and reversing it into an ergonomic 41.8° central staircase (blue)',
        },
        {
          src: 'assets/images/casa-kb-front-proposal.jpg',
          tag: 'Proposal · Street Façade',
          label: 'Redesigned West street façade — crisp white stucco, warm horizontal cedar-slat cladding, anthracite frames, garage & modern entry lighting',
          portrait: true,
        },
        {
          src: 'assets/images/casa-kb-garden-proposal.jpg',
          tag: 'Proposal · Garden Façade',
          label: 'Redesigned East garden façade — frameless glass balcony railings, anthracite louvered pergola terrace & terraced garden steps',
          portrait: true,
        },
        {
          src: 'assets/images/casa-kb-front-before.jpg',
          tag: 'Before · 1967 Street Façade',
          label: 'Existing 1967 West street façade before renovation — original yellow brick, terracotta fascia trim & enclosed entrance vestibule',
        },
        {
          src: 'assets/images/casa-kb-garden-before.jpg',
          tag: 'Before · 1967 Garden Façade',
          label: 'Existing 1967 East garden façade before renovation — original brick exterior, dated balcony railings & old patio awning',
          portrait: true,
        },
      ],
      beforeAfter: {
        mode: 'slider',
        badge: '1967 Existing → 2026 Proposal',
        title: 'Façade Transformation — Before & Proposal',
        note: 'Drag the slider to compare the existing 1967 street façade against the 2026 renovation proposal—followed by the garden façade and new louvered pergola terrace.',
        before: {
          src: 'assets/images/casa-kb-front-before.jpg',
          label: 'Before · 1967 Street Façade',
        },
        after: {
          src: 'assets/images/casa-kb-front-proposal.jpg',
          label: 'Project · 2026 Proposal',
        },
        secondaryBefore: {
          src: 'assets/images/casa-kb-garden-before.jpg',
          label: 'Before · 1967 Garden Façade',
        },
        secondaryAfter: {
          src: 'assets/images/casa-kb-garden-proposal.jpg',
          label: 'After · 2026 Garden & Pergola Proposal',
        },
      },
      motif: 'courtyard',
      story:
        'Comprehensive multi-level renovation of a 1967 single-family residence (Casa K&B) in Berlin-Spandau. The existing house suffered from a critical vertical circulation problem: two redundant, awkward staircases—a cramped wooden stair blocking the entrance vestibule (EG Diele) and an overly steep 51.5° central staircase rising in the wrong direction—fragmented every floor and wasted valuable living space.',
      process:
        'Working from measured 1967 existing drawings (Bestandspläne) in collaboration with Claudia Moccia, we resolved the vertical core first: demolishing the redundant wooden entrance stair and closing its ceiling void, then replacing and reversing the steep 51.5° central staircase into an ergonomic 41.8° ascent with an enlarged slab opening. Every floor was then reorganized through dimensioned demolition/new-build drawings (Abbruch / Entwurf), 3D architectural section cutaways, and furnished axonometric models.',
      outcome:
        'A luminous, fluid three-level family home unlocked by one decisive circulation move: a widened entrance foyer, renewed kitchen, reactivated fireplace, and 5.39 × 5.94 m garden terrace on the ground floor; a brand-new walk-in shower and expanded bathroom built directly over the closed stair void alongside a coherent upper hallway on the top floor; and a full wellness, media lounge, laundry, and renewable-energy technical level (sauna, gym, heat pump & PV battery storage) in the basement.',
      highlights: [
        'Staircase resolution: demolished redundant 1967 entrance stair and reversed the steep 51.5° central stair into an ergonomic 41.8° vertical core',
        'Upper floor unlock: closing the old entry stair slab opening created a new walk-in shower and expanded bathroom (OG BZ1) plus a continuous hallway',
        'Ground floor flow: widened structural entry opening, renewed kitchen, renovated guest bath, reactivated fireplace, and new 5.39 × 5.94 m pergola terrace',
        'Lower level transformation: cedar sauna, walk-in shower, home gym, media lounge, laundry room, wine/walk-in storage, and heat-pump / PV technical core',
      ],
    },
    {
      id: 'residential-complex-los-chorros',
      title: 'Los Chorros — Dwelling',
      scale: 'L',
      subcategory: 'Architecture',
      featured: false,
      year: '2015',
      location: 'Los Chorros, Caracas, Venezuela',
      role: 'Architect Designer — Freelance Architect',
      studio: 'Melipop',
      collaborators: 'Luis Lozada',
      client: 'Private Development',
      image: 'assets/images/los-chorros-render-hd.jpg',
      images: [
        {
          src: 'assets/images/los-chorros-render-hd.jpg',
          tag: 'Render · Exterior',
          label: 'Brick-and-concrete residential volumes stepping along the sloped Los Chorros site',
        },
        {
          src: 'assets/images/los-chorros-tipo-a-p1.jpg?v=6',
          tag: 'Apt. Type A · Level 1',
          label: 'Duplex Apartment Type A (Planta 1) — main entrance, study, living/dining social zone, kitchen, patio & balcony (mirrored Type A1 subtly tinted)',
        },
        {
          src: 'assets/images/los-chorros-tipo-a-p2.jpg?v=6',
          tag: 'Apt. Type A · Level 2',
          label: 'Duplex Apartment Type A (Planta 2) — master suite, secondary bedrooms, patios & balconies (mirrored Type A1 subtly tinted)',
        },
        {
          src: 'assets/images/los-chorros-tipo-a-roof.jpg?v=6',
          tag: 'Apt. Type A · Roof',
          label: 'Apartment Type A private rooftop terraces (Planta Techo — mirrored Type A1 subtly tinted)',
        },
        {
          src: 'assets/images/los-chorros-tipo-b-pb.jpg?v=6',
          tag: 'Apt. Type B · Ground',
          label: 'Garden-level Apartment Type B (Planta Baja) — parking bay, direct access & ground unit layout',
        },
        {
          src: 'assets/images/los-chorros-section-cc.jpg?v=2',
          tag: "Section CC'",
          label: 'Longitudinal section showing the interlocking duplex stair geometry and stepped hillside base',
        },
        {
          src: 'assets/images/los-chorros-planta-baja.jpg',
          tag: 'Site Plan · Ground (+1.50)',
          label: 'Ground-level site masterplan (Planta Baja nivel +1.50) — four angled residential blocks, hillside contours & street access',
        },
        {
          src: 'assets/images/los-chorros-planta-sotano.jpg',
          tag: 'Site Plan · Basement (-1.45)',
          label: 'Basement level plan (Planta Sótano nivel -1.45) — continuous underground parking bays & four stepped vertical circulation cores',
        },
        {
          src: 'assets/images/los-chorros-sections-elevation.jpg',
          tag: "Sections AA' / BB' & Elevation",
          label: "Transverse sections AA' and BB' paired horizontally alongside the lateral brick-and-concrete elevation (Esc. 1/100)",
        },
      ],
      motif: 'complex',
      story:
        'Multi-unit brick and concrete apartment complex on a sloped urban plot in Los Chorros, organized around distinct interlocking unit typologies (Duplex Apartment Type A / A1 with private roof terraces and Garden-Level Apartment Type B) framing shared hillside gardens.',
      process:
        'Concept design, design development, and architectural documentation—separating unit typologies across stepped levels to maximize cross-ventilation, daylight, privacy, and efficient underground parking.',
      outcome:
        'Comprehensive multi-family architectural scheme tailored to hillside living in Caracas.',
      highlights: [
        'Distinct residential typologies: Duplex Apartment Type A / A1 (Levels 1–2 + private roof terraces) and Ground-Level Apartment Type B',
        'Brick-and-concrete tectonic language adapted to sloped Los Chorros terrain',
        'Interlocking circulation cores and stepped volumes framing shared garden terraces',
      ],
    },

    // ================= XL · INTEGRATED DESIGN & ARCHITECTURE ================
    {
      id: 'abm-high-rise',
      title: 'ABM High Rise Building',
      scale: 'XL',
      subcategory: 'Integrated Design & Architecture',
      featured: false,
      year: '2019',
      location: 'Detmold, Germany',
      role: 'Design & Script Development',
      studio: 'Academic Project · M.Eng. Integrated Design (TH-OWL)',
      collaborators: 'Individual Project',
      client: 'Academic Research Studio',
      image: 'assets/images/abm-1.png',
      images: [
        {
          src: 'assets/images/abm-1.png',
          tag: 'Render · Urban Context',
          label: '18,000 m² aerodynamic high-rise tower set within dense urban massing — sculpted teal diagrid envelope',
        },
        {
          src: 'assets/images/abm-2.png',
          tag: 'Render · Envelope',
          label: 'Street-level canyon view highlighting wind-carved façade channels and structural diagrid skin',
        },
        {
          src: 'assets/images/abm-diagram-form.jpg',
          tag: 'Diagram · ABM',
          label: 'Agent-Based Modeling (ABM) form-finding — wind pathmakers carving continuous downdraught-mitigating flutes',
        },
        {
          src: 'assets/images/abm-cfd-plate.jpg',
          tag: 'CFD · Wind Tunnel',
          label: 'Comparative CFD wind-tunnel pressure simulations (Pa) — Prism vs. Cylinder vs. ABM-optimized envelope',
        },
      ],
      links: [
        {
          label: 'Read ABM Preprint on ResearchGate ↗',
          url: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research',
        },
      ],
      motif: 'tower',
      story:
        '18,000 m² high-rise tower exploring Agent-Based Modeling (ABM) where wind acts as a generative environmental agent informing the sculpted building envelope.',
      process:
        'Developed custom ABM prism tests and iterative CFD wind simulations to evaluate aerodynamic pressure zones and translate environmental vector fields into architectural form.',
      outcome:
        'Aerodynamically responsive high-rise proposal uniting algorithmic simulation with structural articulation.',
      highlights: [
        '18,000 m² tower shaped through Agent-Based Modeling (ABM)',
        'Wind vector fields and CFD simulations driving envelope geometry',
        'Custom scripting and architectural prism rationalization studies',
      ],
    },
    {
      id: 'formosa-hub',
      title: 'Formosa Hub — Hyperloop Mobility Hub',
      scale: 'XL',
      subcategory: 'Integrated Design & Architecture',
      featured: true,
      year: '2020',
      location: 'Portugal Coast',
      role: 'Design & Script Development',
      studio: 'Academic Project · M.Eng. Integrated Design (TH-OWL)',
      collaborators: 'Amanda Jardim, Melicia Planchart & Melissa Santodomingo',
      client: 'Academic Research Studio',
      image: 'assets/images/formosa-section-hd.jpg',
      images: [
        {
          src: 'assets/images/formosa-section-hd.jpg',
          tag: 'Section · Submerged Dome',
          label: 'Coastal section-perspective — radial steel-truss roof ring, glazed concourses, arriving Hyperloop capsules & submerged hemispherical acrylic dome',
        },
        {
          src: 'assets/images/formosa-axon-hd.jpg',
          tag: 'Exploded Axonometric',
          label: 'Exploded structural and programmatic layers — circular floor rings, curved acrylic dome shells, transit tubes & sculpted coastal lagoon plinth',
        },
        {
          src: 'assets/images/formosa-masterplan-hd.jpg',
          tag: 'Coastal Masterplan',
          label: 'Aerial site masterplan on the Ria Formosa tidal estuary (Faro, Portugal) — interlocking sunken lagoon domes & submarine Hyperloop corridors',
        },
        {
          src: 'assets/images/formosa-underwater-hd.jpg',
          tag: 'Underwater Atrium',
          label: 'Submerged acrylic vault interior — elevated translucent Hyperloop transit tubes, gliding capsules, viewing pod & pedestrian skybridge',
        },
        {
          src: 'assets/images/formosa-interior-hd.jpg',
          tag: 'Interior Concourse',
          label: 'Main passenger concourse — sculptural tilted concrete core, panoramic turquoise glazing, radial roof fins & view into the sunken aquarium',
        },
        {
          src: 'assets/images/formosa-diagram-hd.jpg',
          tag: 'Diagram · Form Finding',
          label: 'Computational design strategy — Space Syntax & Graph Theory (locus → topos → graph) and spatial bubble configuration iterations',
        },
      ],
      motif: 'stadium',
      story:
        'Coastal Hyperloop Mobility Hub on the Portuguese coast integrating high-speed transit, submerged acrylic/glass domes, tidal energy turbines, a marine research centre, and public aquarium.',
      process:
        'Applied Space Syntax and Graph Theory topology relations (locus, topos, graph) to organize complex multi-level pedestrian flows, transit nodes, and coastal ecological interfaces.',
      outcome:
        'Speculative coastal infrastructure prototype pairing computational spatial topology with renewable tidal energy and public civic space.',
      highlights: [
        'Space Syntax and Graph Theory topology driving spatial organization',
        'Submerged acrylic/glass domes, tidal energy turbines, research centre, and aquarium',
        'Coastal section and exploded axonometric systems integration',
      ],
    },
    {
      id: 'nethra-sculpture',
      title: 'Nethra — Ephemeral Interactive Sculpture',
      scale: 'XL',
      subcategory: 'Integrated Design · Spatial Installation',
      featured: false,
      year: 'c. 2020',
      location: 'Berlin, Germany (Reichstag Lawn)',
      role: 'Design & Script Development',
      studio: 'Computational Design · TH-OWL',
      collaborators: 'Melicia Planchart',
      client: 'Conceptual / Public Installation',
      image: 'assets/images/nethra-1.jpg',
      images: [
        'assets/images/nethra-1.jpg',
        'assets/images/nethra-2.jpg',
        'assets/images/nethra-3.jpg',
      ],
      motif: 'prism',
      story:
        'Ephemeral interactive architectural sculpture conceived for Berlin’s Reichstag lawn, uniting a parametric principal structural network with responsive pneumatic tubes and nodes.',
      process:
        'Developed custom geometry form-finding scripts analyzing structural overlap between the rigid primary grid and inflatable pneumatic network across multi-angle elevations.',
      outcome:
        'Lightweight interactive pavilion concept demonstrating computational form-finding and dual-network structural logic.',
      highlights: [
        'Geometry form-finding uniting principal structure with pneumatic tubes & nodes',
        'Dual-network structural overlap and elevation studies',
        'Site-specific ephemeral civic installation set on Berlin’s Reichstag lawn',
      ],
    },
    {
      id: 'glasstec-live-glt-prototype',
      title: 'Solar Sculpture — glasstec live GLT',
      scale: 'XL',
      subcategory: 'Integrated Design · Exhibition Prototype',
      featured: false,
      year: '2022',
      location: 'Düsseldorf, Germany',
      role: 'Computational Design Lead & Product Owner',
      studio: 'Developed while employed at AVANCIS GmbH',
      collaborators: '',
      client: 'glasstec 2022 · GTL Glass Technology Live Exhibition',
      image: 'assets/images/solar-sculpture-card.jpg',
      images: [
        {
          src: 'assets/images/solar-sculpture-1.png',
          tag: 'Built · Human Scale',
          label: 'Full-scale Solar Sculpture at glasstec 2022 — exhibition visitor highlighting the monumental height and green-to-indigo iridescent SKALA solar glass gradient',
          portrait: true,
        },
        {
          src: 'assets/images/solar-sculpture-3.png',
          tag: 'Built · Exhibition Hall',
          label: 'Full-height exhibition view with visitors — five faceted vertical BIPV solar glass ribbons shimmering across the GTL Glass Technology Live hall',
          portrait: true,
        },
        {
          src: 'assets/images/solar-sculpture-2.png',
          tag: 'Built · Iridescence',
          label: 'Oblique angle revealing the full-height color shift from luminous turquoise and emerald to violet and cobalt blue',
          portrait: true,
        },
        {
          src: 'assets/images/solar-sculpture-4.png',
          tag: 'Structure · Rear Frame',
          label: 'Rear structural perspective showing the full-height freestanding galvanized steel truss frame and concealed solar module wiring',
          portrait: true,
        },
      ],
      motif: 'prism',
      story:
        'Full-scale architectural BIPV demonstrator pavilion showcased at glasstec 2022 (GTL Glass Technology Live Exhibition) in Düsseldorf, highlighting sculptural possibilities of solar glass.',
      process:
        'Led computational design, parametric geometry detailing, panelization logic, tolerances coordination, and fabrication documentation as Product Owner.',
      outcome:
        'Built and exhibited live architectural Solar Sculpture at glasstec 2022.',
      highlights: [
        'Exhibited at glasstec 2022 — GTL Glass Technology Live, Düsseldorf',
        'Full-scale sculptural BIPV demonstrator combining glass and solar modules',
        'End-to-end parametric detailing and fabrication coordination',
      ],
    },
    {
      id: 'tiuna-el-fuerte',
      title: 'Tiuna El Fuerte — Cultural Building',
      scale: 'XL',
      subcategory: 'Integrated Design · Civic & Cultural',
      featured: false,
      year: '2005–ongoing',
      location: 'Caracas, Venezuela',
      role: 'Architect Designer',
      studio: 'Developed while employed at LAB.PRO.FAB',
      collaborators: 'Lead Architect: Alejandro Haiek · Tiuna el Fuerte Foundation',
      client: 'Intersticial Park · Tiuna el Fuerte Foundation',
      image: 'assets/images/tiuna-1.png',
      images: [
        'assets/images/tiuna-1.png',
        'assets/images/tiuna-2.png',
        'assets/images/tiuna-3.png',
        'assets/images/tiuna-4.png',
      ],
      motif: 'truss',
      story:
        'Civic cultural park and modular container architecture for the Tiuna el Fuerte Foundation in Caracas—transforming an urban interstitial site into an open platform for youth culture, murals, music, and community programming.',
      process:
        'Concept and spatial explorations uniting modular structural planning, adaptive reuse of shipping containers, participatory social/ecological mapping, and vibrant tectonic detailing.',
      outcome:
        'Internationally recognized community cultural infrastructure developed at LAB.PRO.FAB under Lead Architect Alejandro Haiek.',
      highlights: [
        'Intersticial Park cultural complex with adaptive container architecture',
        'Concept & spatial explorations at LAB.PRO.FAB (Lead Architect: Alejandro Haiek)',
        'Integrated social, cultural, and ecological civic programming',
      ],
    },
    {
      id: 'las-isletas-sports-facilities',
      title: 'Sport Complex Las Isletas',
      scale: 'L',
      subcategory: 'Architecture · Sports & Recreation',
      featured: false,
      year: '2012',
      location: 'Las Isletas, Venezuela',
      role: 'Architect, Designer, Project Coordination & Engineering Integration',
      studio: 'Developed while employed at GLOCALSTUDIO (Caracas/Budapest)',
      collaborators: 'Arch. Bela & Dietrich Kunckel',
      client: 'Las Isletas Sports Complex',
      image: 'assets/images/isletas-sport-baseball.jpg',
      images: [
        {
          src: 'assets/images/isletas-sport-baseball.jpg',
          tag: 'Render · Baseball Stadium',
          label: 'Las Isletas Baseball Stadium — undulating white tensile wave-shell canopy spanning the terraced concrete grandstands',
        },
        {
          src: 'assets/images/isletas-sport-1.jpg',
          tag: 'Render · Basketball Dome',
          label: 'Las Isletas Basketball Court — sculpted aerodynamic shell dome with exposed curved steel ribs shading the open-air court',
        },
        {
          src: 'assets/images/isletas-sport-grandstand.jpg',
          tag: 'Render · Grandstand & Ribs',
          label: 'Interior grandstand perspective highlighting the rhythmic structural shell ribs, shaded seating tiers & court interface',
        },
        {
          src: 'assets/images/isletas-sport-coast.jpg',
          tag: 'Aerial · Coastal Site',
          label: 'Caribbean coastal site overview — linking the CAPET educational building and the Las Isletas multi-sport campus above the shoreline',
        },
        {
          src: 'assets/images/isletas-sport-models.jpg',
          tag: '3D Shell Typologies',
          label: 'Sculptural roof family across the sports complex — swimming pool complex, basketball dome, football stadium elevation & baseball shell',
        },
        {
          src: 'assets/images/isletas-sport-structure.jpg',
          tag: 'Structure & CAD Plan',
          label: 'Baseball stadium structural plan paired with tensile membrane sketches and hand-held physical shell & rib prototype studies',
        },
        {
          src: 'assets/images/isletas-sport-plans.jpg',
          tag: 'Site Plans & Bioclimatic',
          label: 'Masterplan layouts (football, swimming pools, basketball & baseball) paired with coastal wind, shade & salt-resistant climatic diagrams',
        },
      ],
      motif: 'stadium',
      story:
        '12,000 m² multi-discipline sports complex in Las Isletas uniting basketball, baseball, football stadiums, and swimming pools around shaded public promenades.',
      process:
        'Architectural design, physical model studies, site masterplanning, long-span roof geometry, and multidisciplinary engineering coordination.',
      outcome:
        'Comprehensive architectural design and engineering integration for a major regional sports campus.',
      highlights: [
        '12,000 m² sports complex featuring basketball, baseball, football, and swimming facilities',
        'Developed at GLOCALSTUDIO (Caracas/Budapest) with Arch. Bela & Dietrich Kunckel',
        'Site masterplan, structural roof studies, and engineering coordination',
      ],
    },
    {
      id: 'isletas-capex',
      title: 'Isletas Capex — Educational Building',
      scale: 'XL',
      subcategory: 'Integrated Design · Educational',
      featured: false,
      year: '2011',
      location: 'CAPET Las Isletas, Venezuela',
      role: 'Architect, Designer, Project Coordination & Engineering Integration',
      studio: 'Developed while employed at GLOCALSTUDIO (Caracas/Budapest)',
      collaborators: 'Arch. Bela & Dietrich Kunckel',
      client: 'Petrochemical Training Center (CAPET)',
      image: 'assets/images/isletas-capex-1.png',
      images: [
        {
          src: 'assets/images/isletas-capex-1.png',
          tag: 'Physical Model · Overview',
          label: 'Architectural scale model — perforated curved educational volume, shaded colonnade plaza & oval sunken courtyard patios',
        },
        {
          src: 'assets/images/isletas-capex-2.png',
          tag: 'Render · Coastal Arrival',
          label: 'Exterior perspective — monolithic precast concrete lattice façade, coastal terraced stairways, flowering Flamboyán trees & xeriscape garden',
        },
        {
          src: 'assets/images/isletas-capex-courtyard.jpg',
          tag: 'Render · Shaded Courtyard',
          label: 'Interior perforated-concrete courtyard patio shaded by a sculptural Flamboyán tree and overhanging colonnade slab',
        },
        {
          src: 'assets/images/isletas-capex-model-2.jpg',
          tag: 'Physical Model · Auditorium',
          label: 'Scale model detail showing the faceted auditorium volume, stepped public terrace & circular sunken timber-floored patio',
        },
      ],
      motif: 'truss',
      story:
        '12,000 m² technical training and capacitation building designed for a petrochemical institution in Las Isletas, balancing shaded tropical circulation with expressive cantilevered volumes.',
      process:
        'Architectural concept design, iterative physical scale models, climatic envelope studies, and full engineering coordination across Caracas and Budapest teams.',
      outcome:
        'Cohesive educational landmark organizing classrooms, laboratories, and shaded public courtyards.',
      highlights: [
        '12,000 m² institutional capacitation building in CAPET Las Isletas',
        'Physical architectural model studies and climatic shading integration',
        'Project coordination and multidisciplinary engineering integration',
      ],
    },
    {
      id: 'five-star-hotel',
      title: 'Hotel ZRPV — Architecture Competition',
      scale: 'L',
      subcategory: 'Architecture · Hospitality',
      featured: false,
      year: '2009',
      location: 'Venezuela',
      role: 'Architect & Designer',
      studio: 'Developed while employed at GLOCALSTUDIO (Caracas/Budapest)',
      collaborators: 'Arch. Bela & Dietrich Kunckel',
      client: 'Hotel & Convention Center ZRPV Competition',
      image: 'assets/images/hotel-zrpv-2-hd.jpg',
      images: [
        {
          src: 'assets/images/hotel-zrpv-2-hd.jpg',
          tag: 'Render · Courtyard',
          label: 'Sweeping curved balconies, polychromatic facade accents & landscaped public courtyard terrace',
        },
        {
          src: 'assets/images/hotel-zrpv-3-hd.jpg',
          tag: 'Render · Silhouette',
          label: 'Sculpted 20-storey hospitality tower with continuous cantilevered horizontal sun-shading eaves',
          portrait: true,
        },
        {
          src: 'assets/images/hotel-zrpv-facade-hd.jpg',
          tag: 'Façade & Massing',
          label: 'Street-level tower perspective paired with sculpted warm-light façade elevation studies',
        },
        {
          src: 'assets/images/hotel-zrpv-program-hd.jpg',
          tag: 'Program & Systems',
          label: '24-level vertical program stacking (Sótano 4 to Level 20) & 6 architectural system diagrams (aleros, balcones, vacíos, MEP, escape, elevators)',
        },
        {
          src: 'assets/images/hotel-zrpv-plan-olimpo.jpg',
          tag: 'Plan · Olimpo (+864.00)',
          label: 'Olimpo level floor plan — lobby, restaurant & terrace, banquet hall (Salón de Banquetes) & service zones',
        },
        {
          src: 'assets/images/hotel-zrpv-plan-plaza.jpg',
          tag: 'Plan · Plaza (+868.50)',
          label: 'Plaza level floor plan — landscaped public plaza, café, hotel administration & retail arcades',
        },
        {
          src: 'assets/images/hotel-zrpv-plan-galeria.jpg',
          tag: 'Plan · Galería (+872.50)',
          label: 'Galería level floor plan — commercial gallery, conference room, management & night club / bar',
        },
      ],
      motif: 'tower',
      story:
        '40,000 m² Hotel and Convention Center competition entry combining sculpted high-rise hospitality towers, landscaped public courtyards, and expansive convention halls.',
      process:
        'Program stacking, façade studies, courtyard spatial sequencing, and competition presentation drawings developed at GLOCALSTUDIO.',
      outcome:
        'Large-scale hospitality and convention center architectural competition proposal.',
      highlights: [
        '40,000 m² Hotel & Convention Center competition scheme (2009)',
        'Sculpted tower silhouette paired with shaded public courtyard terraces',
        'Developed with GLOCALSTUDIO (Caracas/Budapest)',
      ],
    },
  ],

  /* ------------------------------------------------------------------------
     TECHNICAL PROFILE PROJECTS (Rendered on technical.html — Powered by Melicia Planchart)
     Computational Design, BIPV Façade Engineering & BIM Automation
     ------------------------------------------------------------------------ */
  technicalProjects: [
    {
      id: 'dhl-lej-parkhaus',
      techCategory: 'bipv',
      title: 'DHL Parkhouse, Campus LEJ — BIPV Façade',
      scale: 'XL',
      subcategory: 'BIPV Façade Engineering',
      year: '2023–2024',
      location: 'Leipzig, Germany',
      role: 'Architect, Computational Design & Team Lead',
      studio: 'Developed while employed at AVANCIS GmbH',
      collaborators: 'Architektur Von Domaros (original concept)',
      client: 'DHL',
      image: 'assets/images/dhl-1.png',
      images: [
        'assets/images/dhl-1.png',
        'assets/images/dhl-2.png',
        'assets/images/dhl-3.png',
        'assets/images/dhl-4.png',
      ],
      story:
        'Large-scale Building-Integrated Photovoltaics (BIPV) façade system for the DHL Campus LEJ parking structure in Leipzig, translating a sculpted architectural concept into a buildable, high-efficiency solar skin.',
      process:
        'Led technical consultancy, parametric form-finding, and shape rationalization—reducing 109 bespoke panel sizes down to 43 special sizes and standardizing the complex envelope into 10 substructure types with < 10° downward-facing tilt.',
      outcome:
        'Built 2,820 m² BIPV façade integrating 440 SKALA solar modules, demonstrating computational geometry optimization at industrial infrastructure scale.',
      highlights: [
        '2,820 m² façade area with 440 AVANCIS SKALA solar modules',
        'Shape rationalization reduced special panel sizes from 109 down to 43',
        '10 standardized substructure types with < 10° downward-facing tilt',
      ],
    },
    {
      id: 'parametric-democube',
      techCategory: 'bipv',
      title: 'DemoCube — Parametric Façades Demo Building',
      scale: 'XL',
      subcategory: 'BIPV Optimization & Yield Simulation',
      year: '2021–2025',
      location: 'Germany',
      role: 'Designer, Product Owner & Computational Design Team Lead',
      studio: 'Developed while employed at AVANCIS GmbH',
      collaborators: 'Computational Design Team',
      client: 'AVANCIS GmbH · R&D',
      image: 'assets/images/democube-1-hd.jpg',
      images: [
        {
          src: 'assets/images/democube-1-hd.jpg',
          tag: '3D Render · Envelope',
          label: 'DemoCube demonstrator building — modular matte SKALA BIPV facade panels & glazed diagonal-braced atrium',
        },
        {
          src: 'assets/images/democube-2-hd.jpg',
          tag: '5-Layer Methodology',
          label: 'From architectural sketch to parametric mesh, solar irradiation map, substructure grid & integrated BIPV skin',
        },
        {
          src: 'assets/images/democube-3-hd.jpg',
          tag: 'Solar Yield Comparison',
          label: 'Parametric façade pattern comparison — Vertical Alternating (19,414 kWh/yr) vs. Horizontal Bands (28,021 kWh/yr, +44% yield)',
        },
        {
          src: 'assets/images/democube-4-hd.jpg',
          tag: 'Automated Report',
          label: '6-page automated Solar Facade Consultancy energy yield, weather, radiation heatmap & system-loss report',
        },
        {
          src: 'assets/images/democube-5-hd.jpg',
          tag: 'Workflow Roadmap',
          label: 'Automated BIPV paneling distribution pipeline — generative data pool, performance metrics, clustering & selection',
        },
      ],
      story:
        'A fully parametrically designed demonstrator building (DemoCube) and genetic façade-paneling algorithm serving as an architectural testbed for BIPV pattern configuration, solar radiation analysis, and performance comparison across locations and time frames.',
      process:
        'Combined genetic algorithm search and convergence (optimizing standard vs. short SKALA modules, passive elements, installed kWp capacity, and cost ratio) with automated radiation simulations and energetic performance reporting.',
      outcome:
        'Applied computational workflow supporting incoming BIPV projects with automated Total Annual Irradiation, Effective PV Area, Expected Annual Energy Yield, and CO₂ Savings estimates—accompanied by the paper "Parametric Design as a Pattern Configuration Tool for Facades".',
      highlights: [
        'Genetic algorithm optimization: 127 standard + 53 short SKALA modules, 57 m² passive elements, 24.3 kWp installed capacity',
        'Automated solar radiation simulations and energetic performance & CO₂ savings reports',
        'Published research paper: "Parametric Design as a Pattern Configuration Tool for Facades"',
      ],
    },
    {
      id: 'avancis-bim-workflow',
      techCategory: 'bim',
      title: 'BIM Family & Rhino.Inside Automation Workflow',
      scale: 'XL',
      subcategory: 'BIM Automation · Revit & IFC',
      year: '2023–2025',
      location: 'Germany',
      role: 'Product Owner',
      studio: 'Developed while employed at AVANCIS GmbH',
      collaborators: 'Digital Tool Development Team',
      client: 'AVANCIS GmbH',
      image: 'assets/images/bim-1.png',
      images: [
        'assets/images/bim-1.png',
        'assets/images/bim-2.png',
        'assets/images/bim-3.png',
        'assets/images/bim-4.png',
      ],
      story:
        'Digital toolset bridging parametric design and BIM production: a published Revit BIM family for the SKALA solar module paired with a Revit + Rhino.Inside + Grasshopper workflow automating façade panel distribution and IFC interoperability.',
      process:
        'Led parametric strategy, project scope, team follow-up, and Speckle/BIM automation—delivering publish-ready Revit family layouts, downloadable PDF user manuals, and Grasshopper scripts for direct model handling.',
      outcome:
        'Streamlined technical consultancy and client adoption of BIPV systems across Revit and IFC environments.',
      highlights: [
        'Parametric Revit BIM family for SKALA solar modules published online for client download',
        'Revit + Rhino.Inside + Grasshopper automated panel distribution with IFC interoperability',
        'Delivered with complete Revit Family User Manual PDF and Speckle connector workflows',
      ],
    },
    {
      id: 'skala-rules-app',
      techCategory: 'bim',
      title: 'SKALA Rules Design App',
      scale: 'XL',
      subcategory: 'Parametric Web Configurator',
      year: '2024',
      location: 'Germany',
      role: 'Computational Design Lead & Product Owner',
      studio: 'Developed while employed at AVANCIS GmbH',
      collaborators: 'Melicia Planchart & Doğancan Yilmaz',
      client: 'AVANCIS GmbH',
      image: 'assets/images/skala-app-1.png',
      images: [
        'assets/images/skala-app-1.png',
        'assets/images/skala-app-3.png',
      ],
      story:
        'Interactive browser-based parametric configurator supporting early-stage architectural decisions in solar façade projects, connecting concept design directly with manufacturing constraints and technical planning.',
      process:
        'Defined the parametric strategy, UX scope, and real-time engineering parameters—coordinating development so architects can adjust module size, power output, colour, mounting system, and clamp positions live.',
      outcome:
        'Published live web configurator producing real-time previews and downloadable publish-ready technical outputs that accelerate client alignment and project feasibility.',
      highlights: [
        'Real-time adjustment of module dimensions, power output, colour, and mounting clamps',
        'Direct bridge between early architectural concept design and factory constraints',
        'Downloadable publish-ready configuration outputs for client review',
      ],
      links: [
        {
          label: 'Launch SKALA Rules App ↗',
          url: 'https://skala-tool.netlify.app',
        },
      ],
    },
  ],

  /* ------------------------------------------------------------------------
     ARCHIVED PROJECTS (Saved for later — restore into DATA.projects once photos are ready)
     ------------------------------------------------------------------------ */
  archivedProjects: [
    {
      id: 'el-viaje-de-aurelia',
      title: 'El viaje de Aurelia',
      scale: 'S',
      subcategory: 'Games, toys and books',
      featured: false,
      year: 'Archive',
      location: 'Caracas / Berlin',
      role: 'Author & Designer',
      studio: 'Melipop',
      collaborators: 'Melipop',
      client: 'Melipop',
      image: '',
      motif: 'book',
      story:
        'An illustrated narrative and book project crafted under Melipop, bridging visual storytelling, spatial imagination, and childhood curiosity.',
      process:
        'Narrative structure, illustration layout, editorial pacing, and print-format prototyping.',
      outcome:
        'Original Melipop book and story edition.',
    },
    {
      id: 'chacao-dog-waste-strategy',
      title: 'Dog Waste Collection Strategy',
      scale: 'S',
      subcategory: 'Object design and prototypes',
      featured: false,
      year: 'c. 2015',
      location: 'Chacao, Caracas, Venezuela',
      role: 'Design Team Lead, Product Designer & Project Manager',
      studio: 'ProDiseño · Municipality of Chacao',
      collaborators: 'Chacao Community',
      client: 'Municipality of Chacao',
      image: '',
      motif: 'vessels',
      story:
        'Human-centered urban hygiene product and civic awareness strategy developed with ProDiseño to encourage responsible dog waste collection in public parks and sidewalks.',
      process:
        'Field research with pet owners, dispenser and signage prototyping, and community-tested behavioural nudges integrated into municipal street furniture.',
      outcome:
        'Civic collection system and public awareness toolkit designed for Chacao neighbourhoods.',
    },
    {
      id: 'wooden-daybed',
      title: 'Wooden Daybed',
      scale: 'S',
      subcategory: 'Object design and prototypes',
      featured: false,
      year: 'c. 2018–2021',
      location: 'Germany',
      role: 'Furniture Designer',
      studio: 'Melipop',
      collaborators: 'Melicia Planchart',
      client: 'Independent Prototype',
      image: '',
      motif: 'daybed',
      story:
        'A low-slung timber daybed designed around rhythmic slats, calm proportion, and tactile honesty.',
      process:
        'Proportion studies, modular timber assembly drawings, and full-scale fabrication.',
      outcome:
        'Built wooden daybed prototype.',
    },
    {
      id: 'paper-lamps',
      title: 'Paper Lamps',
      scale: 'S',
      subcategory: 'Object design and prototypes',
      featured: false,
      year: 'Archive',
      location: 'Berlin / Caracas',
      role: 'Designer & Maker',
      studio: 'Melipop',
      collaborators: 'Melicia Planchart',
      client: 'Independent Research / Prototype',
      image: '',
      motif: 'lantern',
      story:
        'Lightweight folded and assembled lighting objects investigating how planar sheets transform into luminous three-dimensional volumes.',
      process:
        'Parametric crease-pattern studies, paper-weight tests, light diffusion experiments, and hand-assembled prototypes.',
      outcome:
        'Series of functional lighting prototypes exploring structural origami and warm ambient glow.',
    },
    {
      id: 'house-trinidad-tobago',
      title: 'House in Trinidad and Tobago',
      scale: 'L',
      subcategory: 'Architecture',
      featured: false,
      year: 'Archive',
      location: 'Trinidad and Tobago',
      role: 'Architect',
      studio: 'Melipop',
      collaborators: 'Design by Melicia Planchart',
      client: 'Private Client',
      image: '',
      motif: 'tropical',
      story:
        'A residential architecture project responding to tropical climate, cross-ventilation, and shaded indoor-outdoor living.',
      process:
        'Site and climate analysis, volumetric massing, architectural drawings, and shading envelope studies.',
      outcome:
        'Complete architectural design proposal.',
    },
    {
      id: 'two-houses-los-chorros',
      title: 'Two Houses in Los Chorros',
      scale: 'L',
      subcategory: 'Architecture',
      featured: false,
      year: 'Archive',
      location: 'Los Chorros, Caracas, Venezuela',
      role: 'Architect',
      studio: 'Melipop',
      collaborators: 'Design by Melicia Planchart',
      client: 'Private Clients',
      image: '',
      motif: 'duo',
      story:
        'A pair of residences nestled in the verdant slopes of Los Chorros, negotiating topography, privacy, and framed garden views.',
      process:
        'Topographic section studies, structural grids, material tectonics, and architectural documentation.',
      outcome:
        'Architectural designs tailored to hillside living.',
    },
  ],

  /* ------------------------------------------------------------------------
     RESEARCH AND TEACHING (PDF page 5)
     ------------------------------------------------------------------------ */
  researchAndTeaching: {
    intro:
      'Applied and academic computational design research, studio teaching at FAU UCV, hands-on workshops, and publications bridging architecture, fabrication, and spatial play.',
    computationalResearch: {
      applied: {
        title: '1.1 Applied Research',
        points: [
          'AVANCIS GmbH & DHL Campus LEJ — industrial-scale BIPV façade engineering, shape rationalization, and computational tooling',
          'DemoCube & SKALA Rules Design App — parametric façade configuration, solar radiation simulations, energy yield & CO₂ reporting',
          'BIM Automation — parametric Revit SKALA family, Rhino.Inside + Grasshopper panel distribution, and IFC/Speckle workflows',
        ],
      },
      academic: {
        title: '1.2 Academic Research',
        points: [
          'M.Eng. Integrated Design (Computational Design) at TH-OWL, Germany — Master’s thesis on genetic algorithms for PV façade paneling',
          'ABM High Rise Building — wind-driven Agent-Based Modeling and CFD envelope optimization',
          'Formosa Hub — Space Syntax & Graph Theory spatial topology for a coastal Hyperloop Mobility Hub',
        ],
      },
    },
    designEducation: {
      objectDesign: {
        title: '2.1 Object Design',
        institution: 'FAU UCV (Facultad de Arquitectura y Urbanismo, Universidad Central de Venezuela)',
        summary:
          'Foundational studio exploring material intelligence, ergonomics, prototyping, and craft-driven object making.',
      },
      parametricDesign: {
        title: '2.2 Parametric Design and Digital Fabrication',
        institution: 'FAU UCV',
        points: [
          'FAU UCV course overview, computational methods, and selected studio results',
          'Student work organised inside the course page by scale: S, M, and L',
          'Every student project credited individually',
        ],
        studentWork: [
          {
            scale: 'S',
            title: 'Parametric Surface Vessels',
            student: 'FAU UCV · Parametric Design Studio',
            method: 'Algorithmic patterning & 3D printing / laser cutting',
          },
          {
            scale: 'M',
            title: 'Modular Pavilion Partition',
            student: 'FAU UCV · Parametric Design Studio',
            method: 'CNC waffle assembly & interlocking timber joints',
          },
          {
            scale: 'L',
            title: 'Responsive Shading Envelope',
            student: 'FAU UCV · Parametric Design Studio',
            method: 'Solar-driven parametric façade study',
          },
        ],
      },
    },
    workshops: [
      {
        title: 'Perception Workshop (FAU-UCV, 2012)',
        desc: 'Public space intervention and spatial perception workshop co-led with Miguel Bracelli and Francisco Paul — exploring 1:1 ephemeral installations and collective campus interaction.',
      },
      {
        title: 'Toy Lab',
        desc: 'Hands-on participatory workshop exploring play mechanics, prototyping, and open-ended object making.',
      },
      {
        title: 'Other Workshops',
        desc: 'Computational design, digital fabrication, and spatial play intensives hosted across academic and cultural settings.',
      },
    ],
    researchGateUrl: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research',
    publications: [
      {
        title: "Special Applications of Building-Integrated Photovoltaics (BIPV): Four Projects that Illustrate that Solar Façades Don't Have to Be Flat",
        type: 'Conference Paper',
        year: 'Oct 2023',
        authors: 'Melicia Planchart, Doğancan Yilmaz, Augustin Rohr',
        venue: 'Advanced Building Skins Conference · AVANCIS GmbH',
        desc: 'Non-flat and 3D solar façade implementations, highlighting parametric geometry rationalization and the DHL Parkhouse Leipzig BIPV case study.',
        url: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research',
      },
      {
        title: 'Façade Free Form Optimization for BIPV: Project Study for Climate-Friendly Energy Generation',
        type: 'Conference Paper',
        year: 'Oct 2022',
        authors: 'Melicia Planchart, Stefan Grünsteidl, Augustin Rohr',
        venue: 'Advanced Building Skins · AVANCIS GmbH',
        desc: 'Computational form-finding, shape optimization, and solar-yield workflow for cladding a 2,500 m² parking garage with a free-form photovoltaic façade.',
        url: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research',
      },
      {
        title: 'Algorithm Design Strategy — Automation of Skin Façade Design Implementing BIPV',
        type: 'Master’s Thesis',
        year: 'Jul 2021',
        authors: 'Melicia Planchart',
        venue: 'M.Eng. Integrated Design (Computational Design) · TH-OWL, Germany',
        desc: 'Algorithmic framework and genetic optimization strategy automating skin façade paneling, geometric rationalization, and BIPV performance.',
        url: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research',
      },
      {
        title: 'Optimized Building Envelope Using Wind: Early-Stage Design Phase Using Agent-Based Models',
        type: 'Preprint',
        year: 'Mar 2020',
        authors: 'Melicia Planchart',
        venue: 'Computational Design Research · TH-OWL',
        desc: 'Agent-Based Modeling (ABM) applied to building envelope abstractions where wind agents shape early-stage high-rise geometry to reduce downdraught effects.',
        url: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research',
      },
      {
        title: 'Parametric Design — Pattern Configuration Tool for Façades on a Demo Building',
        type: 'Preprint',
        year: 'Jan 2020',
        authors: 'Melicia Planchart',
        venue: 'Applied Computational Research · DemoCube / BIPV',
        desc: 'Parametric pattern-configuration workflow integrating modular active photovoltaic components aesthetically and functionally across building façades.',
        url: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research',
      },
      {
        title: 'Development of Design Criteria for an Open Source Design: In the Context of The Makers Movement, Digital Fabrication and Living Labs',
        type: 'Preprint',
        year: 'Jan 2020',
        authors: 'Melicia Planchart',
        venue: 'ResearchGate · Featuring the Woodpecker Stool',
        desc: 'Open-source design criteria and parametric user-customization strategies within digital fabrication communities, Maker ecosystems, and Living Labs.',
        url: 'https://www.researchgate.net/publication/396473066_DEVELOPMENT_OF_DESIGN_CRITERIA_FOR_AN_OPEN_SOURCE_DESIGN_In_the_Context_of_The_Makers_Movement_Digital_Fabrication_and_Living_Labs',
      },
      {
        title: 'Pensamiento y obra del Arquitecto Dietrich Kunckel, una visión analítica',
        type: 'Book / Monograph',
        year: 'Nov 2014',
        authors: 'Melicia Planchart',
        venue: 'Universidad Central de Venezuela (FAU UCV)',
        desc: 'Analytical study of the architectural thought, modern heritage, and built work of German-Venezuelan architect Dietrich Kunckel.',
        url: 'https://www.researchgate.net/publication/396863341_Pensamiento_y_obra_del_Arquitecto_Dietrich_Kunckel_una_vision_analitica',
      },
    ],
  },

  /* ------------------------------------------------------------------------
     SERVICES & PRICING (Clean, zero-repetition client overview)
     ------------------------------------------------------------------------ */
  services: {
    intro: 'Spaces, architecture, objects, and workshops—designed to be built.',
    availability: 'Berlin & Worldwide · EN · ES · DE · FR',
    roadmap: [
      {
        num: '01',
        tag: '30 min · Free',
        isFree: true,
        accent: 'yellow',
        title: 'Initial Consultation',
        summary: 'Free 30-minute call to meet, walk through your space or idea, and see how we can work together.',
      },
      {
        num: '02',
        tag: '90 min · €350',
        isFree: false,
        accent: 'pink',
        title: 'Requirements & Design Strategy',
        summary: '90-minute session to clarify requirements, define design strategy, and estimate initial pricing & budget.',
      },
      {
        num: '03',
        tag: 'Tailored',
        isFree: false,
        accent: 'blue',
        title: 'Individual Project Quote',
        summary: 'Bespoke proposal with transparent scope, deliverables, timeline, and fee tailored to your project.',
      },
      {
        num: '04',
        tag: '3+ Reviews',
        isFree: false,
        accent: 'purple',
        title: 'Collaborative Reviews',
        summary: 'Three, or more, collaborative review sessions to refine every detail.',
      },
      {
        num: '05',
        tag: 'Final Handover',
        isFree: false,
        accent: 'yellow',
        title: 'Project Delivery',
        summary: 'Complete final project delivery.',
      },
    ],
    list: [
      {
        id: 'curation',
        scale: 'M',
        accent: 'yellow',
        title: 'Space Curation',
        summary: 'Furniture, objects, lighting, textiles, colour palette & ready-to-buy sourcing list.',
        price: 'Project quote',
        topic: 'Space Curation',
      },
      {
        id: 'renovation',
        scale: 'M / L',
        scales: [
          { label: 'M', accent: 'yellow' },
          { label: 'L', accent: 'blue' },
        ],
        accent: 'yellow',
        title: 'Full Project & Renovation',
        summary: 'Spatial division, layout optimization, plans, elevations & lighting.',
        price: 'Project quote',
        topic: 'Full Project & Renovation',
      },
      {
        id: 'products',
        scale: 'S',
        accent: 'pink',
        title: 'Products, Games & Objects',
        summary: 'From design to fabrication—applying digital tools and digital fabrication (3D modeling, laser cutting, CNC & prototyping).',
        price: 'Custom quote',
        topic: 'Products, Games & Objects',
      },
      {
        id: 'computational',
        scale: 'XL',
        accent: 'purple',
        title: 'Computational Design & BIM',
        summary: 'Complex geometry, large-scale projects & parametric workflows.',
        price: 'On request',
        topic: 'Computational Design & BIM',
      },
      {
        id: 'workshops',
        scale: 'R&T',
        accent: 'blue',
        title: 'Workshops & Talks',
        summary: '1–2 day hands-on parametric & making workshops (from €750) or guest lectures & crits (from €350).',
        price: 'From €350',
        topic: 'Workshops & Talks',
      },
    ],
  },

  /* ------------------------------------------------------------------------
     SHOP (Curated real photographed studio editions)
     ------------------------------------------------------------------------ */
  shop: {
    intro:
      'Small-batch games, flat-pack objects, and upcoming studio editions by Melipop and Feli & Meli.',
    items: [
      {
        id: 'shop-zooloriko-jaguar',
        title: 'Zooloriko — Jaguar',
        brand: 'Melipop',
        category: '3D Flat-Pack Animal Kit',
        status: 'Small-Batch Edition · Inquire',
        image: 'assets/images/zooloriko-jaguar-shop.jpg',
        motif: 'zoo',
        summary: 'Laser-cut and engraved 3D layered greyboard Jaguar kit celebrating Venezuelan rainforest wildlife, packaged in a Melipop flat-pack collector box with its engraved story card.',
        details: 'Crafted in small batches by Melipop in Berlin. Ready to assemble flat-pack sheets with numbered pieces—inquire for current edition availability or stockists.',
      },
      {
        id: 'shop-zooloriko-tucan',
        title: 'Zooloriko — Tucán',
        brand: 'Melipop',
        category: '3D Flat-Pack Animal Kit',
        status: 'Small-Batch Edition · Inquire',
        image: 'assets/images/zooloriko-tucan-shop.jpg',
        motif: 'zoo',
        summary: 'Laser-cut and engraved 3D layered greyboard Toucan kit celebrating Venezuelan tropical birds, packaged in a Melipop flat-pack collector box with its engraved story card.',
        details: 'Crafted in small batches by Melipop in Berlin. Flat-pack numbered layers ready to assemble—inquire for edition availability, gift sets, or stockists.',
      },
      {
        id: 'shop-palanca',
        isNextDrop: true,
        dropLabel: 'Drop · 2027',
        title: 'WORKING TITLE',
        brand: 'Feli & Meli',
        category: 'Tabletop Card Game',
        status: 'Release in 2027 · Waitlist',
        image: 'assets/images/palanca-1.jpg',
        motif: 'balance',
        summary: 'Fast-paced 3-round card-drafting game (2–5 players, 15–30 min) celebrating Venezuelan nature, places, culture, and sports—created jointly by Feliciano Palacios and Melicia Planchart.',
        details: 'Currently in prototyping and playtesting under Feli & Meli. Planned for release in 2027—join the waitlist for the first edition.',
      },
      {
        id: 'shop-chessboard',
        title: 'DIY Laser-Cut Chessboard',
        brand: 'Melipop',
        category: 'Flat-Pack Game · 3 mm MDF',
        status: 'Made to Order / Digital Files',
        image: 'assets/images/chessboard-1.jpg',
        motif: 'chess',
        summary: 'Disassemblable 46 × 46 cm chessboard with 5 × 5 cm laser-engraved squares and a glue-free zigzag interlock seam for effortless flat-pack storage.',
        details: 'Available made to order or as laser-cut digital files (DXF/SVG). Reach out to request a physical board or cutting files.',
      },
    ],
    zoolorikoSeries: [
      {
        id: 'jaguar',
        isNextDrop: false,
        drop: 'Edition #01',
        order: 0,
        name: 'Jaguar',
        subtitle: 'Amazonas & Llanos Feline',
        scientific: 'Panthera onca',
        category: 'tierra',
        habitat: 'Amazonas & Los Llanos, Venezuela',
        badge: 'Apex Swimmer',
        accent: '#3B0A4A',
        palette: ['#3B0A4A', '#A89F91', '#D4A359'],
        roadmapNote: '1.5–1.8 m · Carnivore',
        wildStats: [
          { value: '1.5–1.8 m', label: 'Length' },
          { value: '12–15 yrs', label: 'Lifespan' },
          { value: 'Carnivore', label: 'Strongest bite' },
        ],
        wildNote:
          'An apex hunter that loves water—diving after fish, caimans, river turtles, and capybaras. Despite having the strongest bite force of any feline in the Americas, jaguars are solitary and elusive, preferring to stay hidden from humans.',
        description:
          'Venezuela’s rainforests and flooded Llanos are ruled by the Jaguar (Panthera onca), the largest wild cat in the Americas. Its name comes from the Tupí-Guaraní word "yaguar" ("the one who leaps"), and across Amazonian cultures it is revered as the guardian of the jungle and its rivers.',
        facts: [
          'Unlike most cats, jaguars love swimming and easily cross wide Amazonian rivers in search of prey.',
          'They have the strongest bite relative to body size of any big cat—powerful enough to crack turtle shells.',
          'Every jaguar’s rosette pattern is as unique as a human fingerprint, camouflaging it in dappled jungle light.',
          'About 10% of jaguars are born melanistic (black panthers)—yet their dark rosettes still shimmer faintly in sunlight.',
        ],
        uvEasterEgg: false,
        defaultAngle: 'photo',
        views: {
          photo: 'assets/images/zooloriko-jaguar-shop.jpg',
          side: 'assets/images/zooloriko-1.jpg',
          sheet: 'assets/images/zooloriko-3.jpg',
        },
      },
      {
        id: 'tucan',
        isNextDrop: false,
        drop: 'Edition #02',
        order: 0.5,
        name: 'Tucán',
        subtitle: 'Tropical Rainforest Toucan',
        scientific: 'Ramphastos toco · Aulacorhynchus prasinus',
        category: 'aves',
        habitat: 'Tropical Forests & Amazonas',
        badge: 'Canopy Frugivore',
        accent: '#FF4A1C',
        palette: ['#FF4A1C', '#C9E600', '#3B0A4A'],
        roadmapNote: '55–65 cm · Fruit eater',
        wildStats: [
          { value: '55–65 cm', label: 'Size · ⅓ beak' },
          { value: '15–20 yrs', label: 'Lifespan' },
          { value: 'Fruit eater', label: 'Seed disperser' },
        ],
        wildNote:
          'Feeds mostly on wild tropical fruits—figs, palm berries, and papayas—with occasional insects. Its oversized beak is honeycombed and feather-light, doubling as a natural thermal radiator that cools the bird down in tropical heat.',
        description:
          'From Venezuela’s misty cloud forests to the Amazon canopy, toucans brighten the treetops with their unmistakable silhouette. Their name comes from the indigenous Tupí word "tukana" ("great beak"), and their vibrant bills act as both fruit-picking tools and rainforest beacons.',
        facts: [
          'Despite making up a third of its body length, a toucan’s beak is hollow like a honeycomb and weighs almost nothing.',
          'Toucans regulate their body temperature by pumping warm blood into their beak to release heat into the jungle air.',
          'When sleeping in tree hollows, toucans fold their long beak backward over their spine and tuck their tail up like a blanket.',
          'As master seed dispersers, toucans swallow whole rainforest fruits and scatter seeds across kilometers of canopy.',
        ],
        uvEasterEgg: false,
        defaultAngle: 'photo',
        views: {
          photo: 'assets/images/zooloriko-tucan-shop.jpg',
          side: 'assets/images/zooloriko-2.jpg',
          sheet: 'assets/images/zooloriko-5.jpg',
        },
      },
      {
        id: 'guacamaya',
        isNextDrop: true,
        drop: 'Drop #01',
        order: 1,
        name: 'Guacamaya',
        subtitle: 'Scarlet Macaw · Flag Edition',
        scientific: 'Ara macao',
        category: 'aves',
        habitat: 'Amazonas, Orinoco & Caracas',
        badge: 'Flag Edition',
        accent: '#DC2626',
        palette: ['#DC2626', '#FACC15', '#1D4ED8'],
        roadmapNote: '85–90 cm · Lives 50+ yrs',
        wildStats: [
          { value: '85–90 cm', label: 'Length' },
          { value: '50+ yrs', label: 'Lifespan' },
          { value: 'Fruits & nuts', label: 'Eats river clay' },
        ],
        wildNote:
          'Feeds on Amazonian nuts, seeds, and unripe fruits—and visits riverbank clay licks to neutralize natural plant toxins. Harmless to humans and fiercely loyal to a single partner for life.',
        description:
          'Venezuela is home to majestic macaws, led by the Scarlet Macaw (Ara macao). Its name comes from the Taíno and Orinoco word "wakamayo", and its red, yellow, and blue plumage echoes the Venezuelan flag.',
        facts: [
          'Scarlet macaws can live over 50 years in the tropical rainforests of the Americas.',
          'They help reforest the jungle by scattering seeds as they fly over the canopy.',
          'They bond in lifelong pairs and fly together every sunrise.',
          'Their beak is strong enough to crack the hardest Amazonian nuts and seeds.',
        ],
        uvEasterEgg: false,
        defaultAngle: 'photo',
        views: {
          photo: 'assets/images/zooloriko/guacamaya-photo.jpg',
        },
      },
      {
        id: 'sapito',
        isNextDrop: true,
        drop: 'Drop #02',
        order: 2,
        name: 'Sapito Minero',
        subtitle: 'Guayana Golden Poison Frog',
        scientific: 'Dendrobates leucomelas',
        category: 'tierra',
        habitat: 'Amazonas, Bolívar & Tepuis',
        badge: 'Toxic Jewel',
        accent: '#CA8A04',
        palette: ['#FACC15', '#18181B', '#CA8A04'],
        roadmapNote: '3–4 cm · Toxic skin',
        wildStats: [
          { value: '3–4 cm', label: 'Coin-sized' },
          { value: '10–15 yrs', label: 'Lifespan' },
          { value: 'Toxic skin', label: 'Mild to humans' },
        ],
        wildNote:
          'Produces skin toxins from eating wild ants, mites, and beetles. Its bright yellow coat warns jungle predators—not lethal to humans (unlike the Colombian golden dart frog), though handling one can irritate skin or eyes.',
        description:
          'An iconic amphibian jewel of southern Venezuela inhabiting mossy rocks, bromeliads, and leaf litter—named "Minero" for its intense gold-nugget yellow markings reminiscent of Guayana gold.',
        facts: [
          'Active by day, calling with a gentle cricket-like trill through the humid forest.',
          'Its bright yellow-and-black pattern warns predators of its natural skin toxins.',
          'Parents carry their tadpoles on their backs up to tiny rainwater pools inside bromeliads.',
          'Lives on the Guiana Shield, one of the oldest geological formations on Earth.',
        ],
        uvEasterEgg: false,
        defaultAngle: 'photo',
        views: {
          photo: 'assets/images/zooloriko/sapito-photo.jpg',
        },
      },
      {
        id: 'ardilla',
        isNextDrop: true,
        drop: 'Drop #03',
        order: 3,
        name: 'Ardilla',
        subtitle: 'Red & Amazonian Squirrel',
        scientific: 'Sciurus granatensis · S. igniventris',
        category: 'tierra',
        habitat: 'Forests, Llanos & Amazonas',
        badge: 'Forest Planter',
        accent: '#C85A17',
        palette: ['#C85A17', '#F59E0B', '#7C2D12'],
        roadmapNote: '~25 cm body · Nuts & fruit',
        wildStats: [
          { value: '~25 cm', label: 'Body + 25 cm tail' },
          { value: '6–10 yrs', label: 'Lifespan' },
          { value: 'Nuts & fruit', label: 'Tree planter' },
        ],
        wildNote:
          'Feeds on cacao pods, mangoes, palm nuts, and wild seeds—and forgets a fraction of its buried stashes every season, accidentally planting hundreds of new tropical trees.',
        description:
          'Agile canopy climbers racing across Venezuelan treetops. Across the Llanos and Amazon, their fluffy tail doubles as rudder, parachute, and tropical sunshade.',
        facts: [
          'They bury seeds and fruits—and the ones they forget sprout into new forest trees.',
          'Their front teeth never stop growing and stay sharp by gnawing tropical nuts.',
          'They rotate their rear ankles 180° to race head-first down vertical tree trunks.',
          'Their bushy tail acts as an aerodynamic rudder when leaping between high branches.',
        ],
        uvEasterEgg: false,
        defaultAngle: 'photo',
        views: {
          photo: 'assets/images/zooloriko/ardilla-photo.jpg',
        },
      },
      {
        id: 'perico',
        isNextDrop: true,
        drop: 'Drop #04',
        order: 4,
        name: 'Perico',
        subtitle: 'Brown-Throated Amazon Parakeet',
        scientific: 'Eupsittula pertinax',
        category: 'aves',
        habitat: 'Tropical Forests & Amazonas',
        badge: 'Social Flyer',
        accent: '#16A34A',
        palette: ['#16A34A', '#84CC16', '#14532D'],
        roadmapNote: '24–26 cm · Mango lover',
        wildStats: [
          { value: '24–26 cm', label: 'Compact size' },
          { value: '15–25 yrs', label: 'Lifespan' },
          { value: 'Fruits & seeds', label: 'Mango lover' },
        ],
        wildNote:
          'A cheerful vegetarian eating wild figs, mangoes, flowers, and seeds. Uses its clawed foot like a tiny hand to hold fruit while eating and chats constantly in tight-knit flocks.',
        description:
          'Vibrant flocks of parakeets like the Cara Sucia (Eupsittula pertinax) fill Venezuelan skies with colour and chatter—named affectionately from "periquito" for their cheerful, social spirit.',
        facts: [
          'They soar in joyful flocks at dawn in search of wild fruits and seeds.',
          'They use their zygodactyl feet like tiny hands to hold mangoes and guavas.',
          'They nest nestled inside tree hollows and arboreal termite mounds.',
          'Each bird communicates with unique whistles almost like calling friends by name.',
        ],
        uvEasterEgg: false,
        defaultAngle: 'photo',
        views: {
          photo: 'assets/images/zooloriko/perico-photo.jpg',
        },
      },
      {
        id: 'escorpion',
        isNextDrop: true,
        drop: 'Drop #05',
        order: 5,
        name: 'Escorpión',
        subtitle: 'Amazonian Bark Scorpion',
        scientific: 'Tityus discrepans · Rhopalurus laticauda',
        category: 'tierra',
        habitat: 'Humid Forests & Savannas',
        badge: 'UV Glowing',
        accent: '#B45309',
        palette: ['#B45309', '#F59E0B', '#451A03'],
        roadmapNote: '5–7 cm · Venomous + UV',
        wildStats: [
          { value: '5–7 cm', label: 'Size' },
          { value: '3–8 yrs', label: 'Lifespan' },
          { value: 'Venomous', label: 'Glows in UV' },
        ],
        wildNote:
          'Nocturnal insect hunter that glows electric cyan-green under UV light. Venezuela’s Tityus species carry potent venom that can be dangerous—especially to children—yet they are shy, avoid people, and keep pest insects in balance.',
        description:
          'Over a hundred scorpion species inhabit Venezuela. Also called "alacranes" (from Arabic al-aqrab), these ancient creatures have walked the Earth for over 400 million years as vital tropical insect regulators.',
        facts: [
          'They glow bright cyan-green under ultraviolet (UV) light in the dark!',
          'Scorpions have existed on Earth for more than 400 million years—older than dinosaurs.',
          'They play a crucial ecological role keeping tropical insect populations in balance.',
        ],
        uvEasterEgg: true,
        defaultAngle: 'photo',
        views: {
          photo: 'assets/images/zooloriko/escorpion-photo.jpg',
        },
      },
    ],
  },

  /* ------------------------------------------------------------------------
     STUDIO / ABOUT (PDF page 7)
     ------------------------------------------------------------------------ */
  studio: {
    portrait: 'assets/images/melicia-portrait-color.jpg',
    portraitAlt: 'Melicia Planchart — Architect, Computational Designer, and Founder of Melipop Design Lab',
    profileLead:
      'Melipop is a Berlin-based spatial and product design practice founded by Melicia Planchart — shaping the scenography of everyday spaces and curating the objects that accompany us.',
    profile:
      'Working across Germany and Venezuela, the studio bridges architecture, space curation, interior concepts, product design, digital fabrication, and academic teaching — led by an Architect, M.Eng. Computational Designer, and Lecturer.',
    profileFocus: [
      'Space & Object Curation',
      'Architecture & Interiors',
      'Products & Games',
      'Computational Design & Teaching',
    ],
    trajectory: [
      'Architect, Researcher & Lecturer — FAU UCV, Caracas',
      'Product, Social & Design Innovation — ProDiseño + UCAB',
      'Architect & Project Coordination — Independent, GLOCALSTUDIO & LAB.PRO.FAB',
      'M.Eng. Integrated Design (Computational Design) — TH-OWL, Germany',
      'Computational Design Lead — AVANCIS GmbH',
      'Founder & Design Consultant — Melipop, Berlin',
    ],
    cv: {
      furtherStudies: [
        'Architecture Studies — ENSA Paris-Val de Seine, France',
        'Product Management & Development — IU Akademie, Germany',
        'Entrepreneurship Program — Berlin',
        'Mechanical Engineering Studies',
      ],
      languages: [
        'Berlin · Working across Europe & Latin America',
        'English · Spanish · German · French',
      ],
      capabilities: [
        {
          accent: 'yellow',
          title: 'Design & Curate',
          keywords: ['Architecture', 'Interiors', 'Space Curation', 'Color Schemes', 'Textures', 'Lighting', 'Furniture', 'Products', 'Design Thinking'],
        },
        {
          accent: 'pink',
          title: 'Code & Make',
          keywords: ['Parametric Modeling', 'Rationalization', 'Form-Finding', '3D', 'Grasshopper', 'Digital Fabrication', 'CNC', 'Laser', '3D Print', 'UX', 'Hands-On'],
        },
        {
          accent: 'blue',
          title: 'Lead & Teach',
          keywords: ['Computational Lead', 'Product Development', 'Product Ownership', 'Project Coordination', 'Research', 'Teaching', 'Mentoring', 'Workshops'],
        },
      ],
    },
    creditsStatement:
      'Melipop brings together independent projects, collaborations and selected professional work developed by Melicia Planchart across studios, institutions and multidisciplinary teams. Every project credits the corresponding studio, institution and collaborators and identifies Melicia’s specific role.',
    collaborators: [
      {
        name: '+Espacio',
        badge: 'Project Partner',
        isPartner: true,
        role: '',
        context: "Savignyplatz Children's Rooms",
        scale: 'M',
        projectId: 'apartment-savigny-platz-1',
        type: 'person',
      },
      {
        name: 'Feliciano Palacios',
        badge: 'Project Partner',
        isPartner: true,
        role: 'Co-creator · Feli & Meli',
        context: 'WORKING TITLE · Release in 2027',
        scale: 'S',
        projectId: 'palanca-plank',
        type: 'person',
      },
      {
        name: 'Tomás Mena',
        badge: 'Project Partner',
        isPartner: true,
        role: '',
        context: 'Casa Bali — Fruto Vivas Restoration',
        scale: 'L',
        projectId: 'house-restoration-fruto-vivas',
        type: 'person',
      },
      {
        name: 'Claudia Moccia',
        badge: 'Project Partner',
        isPartner: true,
        role: '',
        context: 'Casa K&B — Spandau Renovation',
        scale: 'L',
        projectId: 'house-renovation-spandau',
        type: 'person',
      },
      {
        name: 'Máxima Duda',
        badge: 'Project Partner',
        isPartner: true,
        role: '',
        context: 'Magia Jumps Recreational Park',
        scale: 'M',
        projectId: 'magia-jumps-playground',
        type: 'person',
      },
      {
        name: 'Luis Lozada',
        badge: 'Project Partner',
        isPartner: true,
        role: '',
        context: 'Los Chorros — Dwelling',
        scale: 'L',
        projectId: 'residential-complex-los-chorros',
        type: 'person',
      },
      { name: 'UCV · FAU', context: 'Teaching, Research & Monograph', href: '#work/research', type: 'org' },
      { name: 'Papers & Publications', context: '7 Works · ResearchGate & Conferences', href: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research', type: 'org' },
      { name: 'Advanced Building Skins', context: 'BIPV Conference Papers (2022–2023)', href: '#work/research', type: 'org' },
      { name: 'TH-OWL', context: 'M.Eng. Integrated Design & Thesis', href: '#work/research', type: 'org' },
      { name: 'AVANCIS', context: 'DHL LEJ Parkhaus · glasstec · BIPV Papers', projectId: 'dhl-lej-parkhaus', type: 'org' },
      { name: 'ProDiseño + UCAB', context: 'Product & Social Innovation', projectId: 'chacao-drum-container', type: 'org' },
      { name: 'GLOCALSTUDIO', context: 'Las Isletas · Hotel ZRPV', projectId: 'las-isletas-sports-facilities', type: 'org' },
      { name: 'LAB.PRO.FAB', context: 'Tiuna el Fuerte', projectId: 'tiuna-el-fuerte', type: 'org' },
    ],
    links: {
      cvUrl: '#studio/cv',
      bookingUrl: '',
      linkedinUrl: 'https://www.linkedin.com/in/melicia-planchart',
      researchGateUrl: 'https://www.researchgate.net/profile/Melicia-Planchart-2/research',
      email: 'planchart.architect@gmail.com',
      location: 'Berlin 10629, Germany',
    },
  },
};

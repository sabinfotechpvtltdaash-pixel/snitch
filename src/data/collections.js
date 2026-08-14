const unsplash = (photoId, width = 1200) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`;

/* =========================================================
   COLLECTIONS
========================================================= */

export const collections = [
  {
    id: "cotton-sarees",
    slug: "cotton-sarees",
    title: "Cotton Sarees",
    eyebrow: "Signature Collection",
    description:
      "Breathable cotton sarees selected for graceful drape, everyday comfort, and enduring Indian style.",
    image: unsplash("photo-1610030469983-98e550d6193c"),
    imageAlt: "Woman wearing an elegant traditional saree",
    tags: ["Breathable Cotton", "Printed", "Everyday Wear"],
    accent: "Terracotta",
  },

  {
    id: "dress-materials",
    slug: "dress-materials",
    title: "Dress Materials",
    eyebrow: "Curated Textiles",
    description:
      "Versatile dress materials made to become distinctive ethnic silhouettes, from everyday kurtas to occasion wear.",
    image: unsplash("photo-1583391733956-6c78276477e2"),
    imageAlt: "Elegant Indian ethnic wear fabric",
    tags: ["Soft Finish", "Versatile", "Ethnic Wear"],
    accent: "Gold",
  },

  {
    id: "ethnic-fabrics",
    slug: "ethnic-fabrics",
    title: "Ethnic Fabrics",
    eyebrow: "For Makers & Retailers",
    description:
      "Thoughtfully chosen fabrics for retailers, designers, and textile makers looking for quality and character.",
    image: unsplash("photo-1601762603339-fd61e28b698a"),
    imageAlt: "Colourful fabric detail",
    tags: ["Textured", "Cotton Base", "Wholesale"],
    accent: "Sage",
  },

  {
    id: "printed-cotton",
    slug: "printed-cotton",
    title: "Printed Cotton",
    eyebrow: "Print Stories",
    description:
      "Expressive printed cotton textiles featuring floral, botanical, geometric, and traditional-inspired patterns.",
    image: unsplash("photo-1502691876148-a84978e59af8"),
    imageAlt: "Printed textile fabric",
    tags: ["Floral", "Botanical", "Block Print"],
    accent: "Indigo",
  },

  {
    id: "everyday-ethnic",
    slug: "everyday-ethnic",
    title: "Everyday Ethnic",
    eyebrow: "Daily Elegance",
    description:
      "Comfortable ethnic textile selections designed for modern everyday wardrobes and versatile retail collections.",
    image: unsplash("photo-1594736797933-d0501ba2fe65"),
    imageAlt: "Woman wearing elegant ethnic clothing",
    tags: ["Comfort", "Lightweight", "Daily Wear"],
    accent: "Mustard",
  },

  {
    id: "premium-textiles",
    slug: "premium-textiles",
    title: "Premium Textiles",
    eyebrow: "Elevated Selection",
    description:
      "A refined selection of fabrics and textile stories for customers seeking distinctive colour, texture, and finish.",
    image: unsplash("photo-1558618666-fcd25c85cd64"),
    imageAlt: "Premium textile material",
    tags: ["Premium", "Texture", "Refined"],
    accent: "Rosewood",
  },
];

/* =========================================================
   PRODUCTS
========================================================= */

export const products = [
  /* ---------------- COTTON SAREES ---------------- */

  {
    id: "CS-001",
    title: "Indigo Block Print Cotton Saree",
    category: "Cotton Sarees",
    categoryId: "cotton-sarees",
    image: unsplash("photo-1610030469983-98e550d6193c"),
    imageAlt: "Indigo traditional textile collection",
    description:
      "A cotton saree-inspired textile story with a rich indigo palette and artisanal print character.",
    tags: ["Cotton", "Indigo", "Printed"],
  },

  {
    id: "CS-002",
    title: "Mustard Floral Cotton Saree",
    category: "Cotton Sarees",
    categoryId: "cotton-sarees",
    image: unsplash("photo-1692992193981-d3d92fabd9cb"),
    
    imageAlt: "Woman in a mustard yellow ethnic outfit",
    description:
      "A warm mustard tone designed to bring colour and ease to everyday ethnic dressing.",
    tags: ["Cotton", "Floral", "Lightweight"],
  },

  {
    id: "CS-003",
    title: "Rosewood Woven Cotton Saree",
    category: "Cotton Sarees",
    categoryId: "cotton-sarees",
    image: unsplash("photo-1594223274512-ad4803739b7c"),
    imageAlt: "Traditional Indian textile look",
    description:
      "A deeper rosewood colour story that balances traditional inspiration with a modern sensibility.",
    tags: ["Cotton", "Woven", "Classic"],
  },

  {
    id: "CS-004",
    title: "Ivory Handloom Cotton Saree",
    category: "Cotton Sarees",
    categoryId: "cotton-sarees",
    image: unsplash("photo-1515372039744-b8f02a3ae446"),
    imageAlt: "Ivory ethnic textile",
    description:
      "An understated ivory cotton direction designed for effortless elegance and versatile styling.",
    tags: ["Cotton", "Ivory", "Handloom"],
  },

  {
    id: "CS-005",
    title: "Sage Botanical Cotton Saree",
    category: "Cotton Sarees",
    categoryId: "cotton-sarees",
    image: unsplash("photo-1534528741775-53994a69daeb"),
    imageAlt: "Sage coloured ethnic fashion",
    description:
      "A soft sage palette with botanical influence for contemporary everyday ethnic dressing.",
    tags: ["Sage", "Botanical", "Cotton"],
  },

  {
    id: "CS-006",
    title: "Maroon Heritage Cotton Saree",
    category: "Cotton Sarees",
    categoryId: "cotton-sarees",
    image: unsplash("photo-1539109136881-3be0616acf4b"),
    imageAlt: "Maroon ethnic fashion",
    description:
      "A rich maroon colour story inspired by traditional Indian textile aesthetics.",
    tags: ["Maroon", "Heritage", "Printed"],
  },

  {
    id: "CS-007",
    title: "Indigo Floral Everyday Saree",
    category: "Cotton Sarees",
    categoryId: "cotton-sarees",
    image: unsplash("photo-1654764745889-92b1a9f3a546"),
    imageAlt: "Blue textile detail",
    description:
      "An easy-to-wear cotton direction combining indigo colour with delicate floral character.",
    tags: ["Indigo", "Floral", "Everyday"],
  },


  {
    id: "CS-008",
    title: "Terracotta Cotton Saree",
    category: "Cotton Sarees",
    categoryId: "cotton-sarees",
    image: unsplash("photo-1558618666-fcd25c85cd64"),
    imageAlt: "Warm earth tone textile",
    description:
      "A warm terracotta palette that adds an earthy contemporary feel to traditional dressing.",
    tags: ["Terracotta", "Cotton", "Earth Tone"],
  },

  /* ---------------- DRESS MATERIALS ---------------- */

  {
    id: "DM-001",
    title: "Ivory Botanical Dress Material",
    category: "Dress Materials",
    categoryId: "dress-materials",
    image: unsplash("photo-1515372039744-b8f02a3ae446"),
    imageAlt: "Light ivory textile outfit",
    description:
      "A light, understated material direction for clean kurtas and refined coordinated sets.",
    tags: ["Soft Finish", "Botanical", "Elegant"],
  },

  {
    id: "DM-002",
    title: "Terracotta Printed Dress Material",
    category: "Dress Materials",
    categoryId: "dress-materials",
    image: unsplash("photo-1539109136881-3be0616acf4b"),
    imageAlt: "Warm toned ethnic fashion fabric",
    description:
      "A vibrant terracotta tone designed for eye-catching ethnicwear and festive colour stories.",
    tags: ["Printed", "Warm Tone", "Ethnic"],
  },

  {
    id: "DM-003",
    title: "Sage Motif Dress Material",
    category: "Dress Materials",
    categoryId: "dress-materials",
    image: unsplash("photo-1534528741775-53994a69daeb"),
    imageAlt: "Woman wearing an elegant neutral outfit",
    description:
      "A calm sage palette with a contemporary feel for relaxed, polished ethnic clothing.",
    tags: ["Sage", "Contemporary", "Versatile"],
  },

  {
    id: "DM-004",
    title: "Indigo Floral Dress Material",
    category: "Dress Materials",
    categoryId: "dress-materials",
    image: unsplash("photo-1502691876148-a84978e59af8"),
    imageAlt: "Indigo patterned textile",
    description:
      "A rich indigo material direction with floral character for versatile ethnic silhouettes.",
    tags: ["Indigo", "Floral", "Printed"],
  },

  {
    id: "DM-005",
    title: "Mustard Botanical Dress Material",
    category: "Dress Materials",
    categoryId: "dress-materials",
    image: unsplash("photo-1605763240000-7e93b172d754"),
    imageAlt: "Mustard ethnic clothing",
    description:
      "A warm mustard colour story suited to cheerful everyday and festive ethnic collections.",
    tags: ["Mustard", "Botanical", "Cotton"],
  },




  {
    id: "DM-006",
    title: "Rosewood Printed Dress Material",
    category: "Dress Materials",
    categoryId: "dress-materials",
    image: unsplash("photo-1594223274512-ad4803739b7c"),
    imageAlt: "Rosewood coloured textile",
    description:
      "A sophisticated rosewood palette designed for elegant ethnic sets and occasion dressing.",
    tags: ["Rosewood", "Printed", "Elegant"],
  },

  /* ---------------- ETHNIC FABRICS ---------------- */

  {
    id: "EF-001",
    title: "Handfeel Cotton Fabric",
    category: "Ethnic Fabrics",
    categoryId: "ethnic-fabrics",
    image: unsplash("photo-1501339847302-ac426a4a7cbb"),
    imageAlt: "Close up of natural fabric texture",
    description:
      "Comfort-first cotton fabric with a soft handfeel, suited to considered everyday garments.",
    tags: ["Cotton", "Soft Touch", "Retail-ready"],
  },

  {
    id: "EF-002",
    title: "Indigo Textured Fabric",
    category: "Ethnic Fabrics",
    categoryId: "ethnic-fabrics",
    image: unsplash("photo-1583845112203-454c75e5f5e6"),
    imageAlt: "Detailed blue textile texture",
    description:
      "A richly textured indigo textile option for collections that need visual depth and character.",
    tags: ["Textured", "Indigo", "Fabric"],
  },

  {
    id: "EF-003",
    title: "Earth-Tone Print Fabric",
    category: "Ethnic Fabrics",
    categoryId: "ethnic-fabrics",
    image: unsplash("photo-1558618666-fcd25c85cd64"),
    imageAlt: "Earth tone fabric pattern",
    description:
      "A warm, earthy print direction for easy-to-style ethnic apparel and textile assortments.",
    tags: ["Printed", "Earth Tone", "Wholesale"],
  },

  {
    id: "EF-004",
    title: "Natural Beige Cotton Fabric",
    category: "Ethnic Fabrics",
    categoryId: "ethnic-fabrics",
    image: unsplash("photo-1528459105426-b9548367069b"),
    imageAlt: "Natural beige textile texture",
    description:
      "A neutral cotton foundation suitable for versatile ethnic garments and private-label collections.",
    tags: ["Beige", "Natural", "Cotton"],
  },

  {
    id: "EF-005",
    title: "Heritage Pattern Fabric",
    category: "Ethnic Fabrics",
    categoryId: "ethnic-fabrics",
    image: unsplash("photo-1502691876148-a84978e59af8"),
    imageAlt: "Patterned textile fabric",
    description:
      "A heritage-inspired pattern direction for retailers seeking distinctive traditional character.",
    tags: ["Heritage", "Pattern", "Textured"],
  },

  {
    id: "EF-006",
    title: "Soft Sage Cotton Fabric",
    category: "Ethnic Fabrics",
    categoryId: "ethnic-fabrics",
    image: unsplash("photo-1534528741775-53994a69daeb"),
    imageAlt: "Soft sage textile",
    description:
      "A contemporary sage colour direction with an understated and versatile textile character.",
    tags: ["Sage", "Soft", "Cotton"],
  },

  /* ---------------- PRINTED COTTON ---------------- */

  {
    id: "PC-001",
    title: "Blue Floral Print Cotton",
    category: "Printed Cotton",
    categoryId: "printed-cotton",
    image: unsplash("photo-1502691876148-a84978e59af8"),
    imageAlt: "Blue floral printed fabric",
    description:
      "A floral cotton print direction designed around calm blue tones and everyday versatility.",
    tags: ["Floral", "Blue", "Printed"],
  },

  {
    id: "PC-002",
    title: "Mustard Botanical Print",
    category: "Printed Cotton",
    categoryId: "printed-cotton",
    image: unsplash("photo-1594736797933-d0501ba2fe65"),
    imageAlt: "Mustard botanical ethnic style",
    description:
      "A warm botanical print direction bringing colour and personality to ethnic collections.",
    tags: ["Mustard", "Botanical", "Cotton"],
  },

  {
    id: "PC-003",
    title: "Earth Floral Cotton Print",
    category: "Printed Cotton",
    categoryId: "printed-cotton",
    image: unsplash("photo-1558618666-fcd25c85cd64"),
    imageAlt: "Earth tone printed textile",
    description:
      "An earthy floral direction created for understated and naturally inspired collections.",
    tags: ["Earth Tone", "Floral", "Cotton"],
  },

  {
    id: "PC-004",
    title: "Indigo Heritage Print",
    category: "Printed Cotton",
    categoryId: "printed-cotton",
    image: unsplash("photo-1583845112203-454c75e5f5e6"),
    imageAlt: "Indigo heritage textile",
    description:
      "A deep indigo print direction influenced by traditional Indian textile aesthetics.",
    tags: ["Indigo", "Heritage", "Print"],
  },

  /* ---------------- PREMIUM TEXTILES ---------------- */

  {
    id: "PT-001",
    title: "Rosewood Premium Textile",
    category: "Premium Textiles",
    categoryId: "premium-textiles",
    image: unsplash("photo-1594223274512-ad4803739b7c"),
    imageAlt: "Rosewood premium textile",
    description:
      "A rich colour and refined textile direction designed for elevated ethnic collections.",
    tags: ["Rosewood", "Premium", "Refined"],
  },

  {
    id: "PT-002",
    title: "Ivory Premium Cotton",
    category: "Premium Textiles",
    categoryId: "premium-textiles",
    image: unsplash("photo-1528459105426-b9548367069b"),
    imageAlt: "Ivory cotton textile",
    description:
      "A clean ivory textile foundation for premium everyday ethnicwear.",
    tags: ["Ivory", "Cotton", "Premium"],
  },

  {
    id: "PT-003",
    title: "Deep Indigo Premium Fabric",
    category: "Premium Textiles",
    categoryId: "premium-textiles",
    image: unsplash("photo-1583845112203-454c75e5f5e6"),
    imageAlt: "Deep indigo premium fabric",
    description:
      "A deep indigo textile direction with strong visual depth and sophisticated character.",
    tags: ["Indigo", "Premium", "Texture"],
  },

  {
    id: "PT-004",
    title: "Terracotta Heritage Textile",
    category: "Premium Textiles",
    categoryId: "premium-textiles",
    image: unsplash("photo-1558618666-fcd25c85cd64"),
    imageAlt: "Terracotta heritage textile",
    description:
      "A warm terracotta textile direction inspired by earthy Indian colour palettes.",
    tags: ["Terracotta", "Heritage", "Premium"],
  },
];

/* =========================================================
   FABRIC FEATURES
========================================================= */

export const fabricFeatures = [
  {
    id: "cotton-comfort",
    label: "Cotton Comfort",
    title: "Natural comfort, made for everyday movement.",
    description:
      "A textile direction centred on lightweight feel, breathability, and easy all-day wear.",
    image: unsplash("photo-1528459105426-b9548367069b", 1400),
  },

  {
    id: "prints-patterns",
    label: "Prints & Patterns",
    title: "Print stories that add character to every drape.",
    description:
      "Explore floral, geometric, and heritage-inspired pattern directions across our textile collections.",
    image: unsplash("photo-1502691876148-a84978e59af8", 1400),
  },

  {
    id: "everyday-drapes",
    label: "Everyday Drapes",
    title: "Easy elegance in colours that live beautifully.",
    description:
      "Material and colour choices designed around versatile, approachable ethnic dressing.",
    image: unsplash("photo-1483985988355-763728e1935b", 1400),
  },

  {
    id: "retail-ready",
    label: "Retail-ready Supply",
    title: "Designed to support your next assortment.",
    description:
      "A clear starting point for retail buyers seeking sarees, dress materials, and ethnic fabrics.",
    image: unsplash("photo-1556742049-0cfed4f6a45d", 1400),
  },

  {
    id: "natural-textures",
    label: "Natural Textures",
    title: "Texture that gives every textile its own character.",
    description:
      "Natural-looking textile surfaces and tactile finishes selected for visually rich collections.",
    image: unsplash("photo-1501339847302-ac426a4a7cbb", 1400),
  },

  {
    id: "colour-stories",
    label: "Colour Stories",
    title: "A considered palette inspired by India.",
    description:
      "From indigo and terracotta to mustard, sage, ivory, and rosewood, our palette is designed to feel timeless.",
    image: unsplash("photo-1558618666-fcd25c85cd64", 1400),
  },
];

/* =========================================================
   LOOKBOOK
========================================================= */

export const lookbookImages = [
  {
    id: "look-01",
    image: unsplash("photo-1610030469983-98e550d6193c", 1400),
    alt: "Traditional saree lookbook image",
    size: "tall",
  },

  {
    id: "look-02",
    image: unsplash("photo-1583391733956-6c78276477e2", 1200),
    alt: "Ethnic fashion lookbook image",
    size: "regular",
  },

  {
    id: "look-03",
    image: unsplash("photo-1601762603339-fd61e28b698a", 1200),
    alt: "Textile and fabric lookbook detail",
    size: "regular",
  },

  {
    id: "look-04",
    image: unsplash("photo-1594736797933-d0501ba2fe65", 1400),
    alt: "Mustard ethnic fashion lookbook image",
    size: "wide",
  },

  {
    id: "look-05",
    image: unsplash("photo-1594223274512-ad4803739b7c", 1200),
    alt: "Rosewood traditional textile",
    size: "regular",
  },

  {
    id: "look-06",
    image: unsplash("photo-1539109136881-3be0616acf4b", 1200),
    alt: "Warm Indian ethnic fashion",
    size: "regular",
  },

  {
    id: "look-07",
    image: unsplash("photo-1534528741775-53994a69daeb", 1400),
    alt: "Contemporary ethnic fashion",
    size: "tall",
  },

  {
    id: "look-08",
    image: unsplash("photo-1583845112203-454c75e5f5e6", 1400),
    alt: "Indigo textile close-up",
    size: "wide",
  },

  {
    id: "look-09",
    image: unsplash("photo-1528459105426-b9548367069b", 1200),
    alt: "Natural cotton fabric detail",
    size: "regular",
  },

  {
    id: "look-10",
    image: unsplash("photo-1502691876148-a84978e59af8", 1200),
    alt: "Printed textile detail",
    size: "regular",
  },
];

/* =========================================================
   CATEGORY FILTERS
========================================================= */

export const collectionFilters = [
  {
    id: "all",
    label: "All Collections",
  },
  {
    id: "cotton-sarees",
    label: "Cotton Sarees",
  },
  {
    id: "dress-materials",
    label: "Dress Materials",
  },
  {
    id: "ethnic-fabrics",
    label: "Ethnic Fabrics",
  },
  {
    id: "printed-cotton",
    label: "Printed Cotton",
  },
  {
    id: "premium-textiles",
    label: "Premium Textiles",
  },
];

/* =========================================================
   COLOUR PALETTE
========================================================= */

export const textileColours = [
  {
    id: "indigo",
    name: "Indigo",
    description: "Deep, timeless blue inspired by traditional Indian textiles.",
  },
  {
    id: "terracotta",
    name: "Terracotta",
    description: "Warm earthy red with a handcrafted character.",
  },
  {
    id: "mustard",
    name: "Mustard",
    description: "A rich golden yellow for expressive ethnic collections.",
  },
  {
    id: "sage",
    name: "Sage",
    description: "A soft natural green with contemporary appeal.",
  },
  {
    id: "ivory",
    name: "Ivory",
    description: "A refined neutral foundation for understated elegance.",
  },
  {
    id: "rosewood",
    name: "Rosewood",
    description: "A deep warm tone for sophisticated textile stories.",
  },
];

/* =========================================================
   PRODUCT STATS
========================================================= */

export const collectionStats = [
  {
    value: "06",
    label: "Core Collections",
  },
  {
    value: "30+",
    label: "Textile Stories",
  },
  {
    value: "B2B",
    label: "Wholesale Focus",
  },
  {
    value: "Mumbai",
    label: "India Based",
  },
];
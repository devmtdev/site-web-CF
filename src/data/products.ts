import type { Product, ProductType } from '@/types/catalog';

interface Seed {
  handle: string;
  title: string;
  description: string;
  type: ProductType;
  tags: string[];
  collections: string[];
  images: string[];
  price: number;
  compareAt: number | null;
}

const seeds: Seed[] = [
  {
    "handle": "pantalon-a-pinces-ceinture",
    "title": "Pantalon à Pinces Ceinturé",
    "description": "Longueur :108cm",
    "type": "pants",
    "tags": [
      "pantalon",
      "pantalon classique"
    ],
    "collections": [
      "pantalons",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/pantalon-a-pinces-ceinture-1.jpg",
      "/images/catalog/pantalon-a-pinces-ceinture-2.jpg",
      "/images/catalog/pantalon-a-pinces-ceinture-3.jpg"
    ],
    "price": 5500,
    "compareAt": null
  },
  {
    "handle": "manteau-torino",
    "title": "Manteau Torino",
    "description": "Longueur :104cm",
    "type": "outerwear",
    "tags": [
      "manteau"
    ],
    "collections": [
      "manteaux",
      "nouveautes",
      "soldes"
    ],
    "images": [
      "/images/catalog/manteau-torino-1.jpg",
      "/images/catalog/manteau-torino-2.jpg",
      "/images/catalog/manteau-torino-3.jpg"
    ],
    "price": 13500,
    "compareAt": 15900
  },
  {
    "handle": "ensemble-cozy-zip",
    "title": "Ensemble Cozy Zip",
    "description": "S/m:36 38 M/l: 40 42 L/xl:42 44 Longueur Le haut :75cm Le pantalon :102cm",
    "type": "set",
    "tags": [
      "ensemble"
    ],
    "collections": [
      "ensembles",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/ensemble-cozy-zip-1.jpg",
      "/images/catalog/ensemble-cozy-zip-2.jpg",
      "/images/catalog/ensemble-cozy-zip-3.jpg"
    ],
    "price": 7900,
    "compareAt": null
  },
  {
    "handle": "veste-2",
    "title": "Veste Lausanne",
    "description": "Longueur :77cm Taille standard :38 40 42 44",
    "type": "top",
    "tags": [
      "pull",
      "veste"
    ],
    "collections": [
      "pulls",
      "vestes",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/veste-2-1.jpg",
      "/images/catalog/veste-2-2.jpg",
      "/images/catalog/veste-2-3.jpg"
    ],
    "price": 6500,
    "compareAt": null
  },
  {
    "handle": "parka-bergen",
    "title": "Parka Bergen",
    "description": "Longueur :59cm",
    "type": "outerwear",
    "tags": [
      "trench"
    ],
    "collections": [
      "trenchs",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/parka-bergen-1.jpg",
      "/images/catalog/parka-bergen-2.jpg"
    ],
    "price": 11500,
    "compareAt": null
  },
  {
    "handle": "manteau-marlene-2",
    "title": "Manteau Marléne",
    "description": "Longueur :125cm",
    "type": "outerwear",
    "tags": [
      "manteau"
    ],
    "collections": [
      "manteaux",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/manteau-marlene-2-1.jpg",
      "/images/catalog/manteau-marlene-2-2.jpg",
      "/images/catalog/manteau-marlene-2-3.jpg"
    ],
    "price": 17500,
    "compareAt": null
  },
  {
    "handle": "jupe-en-jean-evasee",
    "title": "Jupe en jean evasée",
    "description": "Longuer : 106 cm",
    "type": "skirt",
    "tags": [
      "jupe"
    ],
    "collections": [
      "jupes",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/jupe-en-jean-evasee-1.jpg",
      "/images/catalog/jupe-en-jean-evasee-2.jpg",
      "/images/catalog/jupe-en-jean-evasee-3.jpg"
    ],
    "price": 6500,
    "compareAt": null
  },
  {
    "handle": "veste-oslo",
    "title": "Veste Oslo",
    "description": "Taille standard :36 38 40 42 44 Longueur :60cm",
    "type": "top",
    "tags": [
      "pull",
      "veste"
    ],
    "collections": [
      "pulls",
      "vestes",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/veste-oslo-1.jpg",
      "/images/catalog/veste-oslo-2.jpg",
      "/images/catalog/veste-oslo-3.jpg"
    ],
    "price": 6500,
    "compareAt": null
  },
  {
    "handle": "jupe-scuba-en-promo",
    "title": "Jupe scuba en promo",
    "description": "Longuer : 95 cm",
    "type": "skirt",
    "tags": [
      "jupe"
    ],
    "collections": [
      "jupes",
      "nouveautes",
      "soldes"
    ],
    "images": [
      "/images/catalog/jupe-scuba-en-promo-1.jpg",
      "/images/catalog/jupe-scuba-en-promo-2.jpg",
      "/images/catalog/jupe-scuba-en-promo-3.jpg"
    ],
    "price": 3500,
    "compareAt": 5200
  },
  {
    "handle": "pull-argyll",
    "title": "Pull Argyll",
    "description": "Longueur :74cm Taille standard :38 40 42 44",
    "type": "top",
    "tags": [
      "pull"
    ],
    "collections": [
      "pulls",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/pull-argyll-1.jpg",
      "/images/catalog/pull-argyll-2.jpg",
      "/images/catalog/pull-argyll-3.jpg"
    ],
    "price": 5900,
    "compareAt": null
  },
  {
    "handle": "manteau-espresso-big-size",
    "title": "Manteau Espresso big size",
    "description": "Longueur :108cm",
    "type": "outerwear",
    "tags": [
      "manteau"
    ],
    "collections": [
      "manteaux",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/manteau-espresso-big-size-1.jpg",
      "/images/catalog/manteau-espresso-big-size-2.jpg"
    ],
    "price": 14500,
    "compareAt": null
  },
  {
    "handle": "veste-cosy",
    "title": "Veste cosy",
    "description": "Longueur :83cm",
    "type": "outerwear",
    "tags": [
      "trench",
      "veste"
    ],
    "collections": [
      "trenchs",
      "vestes",
      "nouveautes"
    ],
    "images": [
      "/images/catalog/veste-cosy-1.jpg",
      "/images/catalog/veste-cosy-2.jpg"
    ],
    "price": 11800,
    "compareAt": null
  },
  {
    "handle": "manteau-vienna",
    "title": "Manteau Bruxelles",
    "description": "Longueur :115cm",
    "type": "outerwear",
    "tags": [
      "manteau"
    ],
    "collections": [
      "manteaux"
    ],
    "images": [
      "/images/catalog/manteau-vienna-1.jpg",
      "/images/catalog/manteau-vienna-2.jpg",
      "/images/catalog/manteau-vienna-3.jpg"
    ],
    "price": 17500,
    "compareAt": null
  },
  {
    "handle": "pantalon-livia",
    "title": "Pantalon Livia",
    "description": "Longueur :103cm",
    "type": "pants",
    "tags": [
      "pantalon"
    ],
    "collections": [
      "pantalons"
    ],
    "images": [
      "/images/catalog/pantalon-livia-1.jpg",
      "/images/catalog/pantalon-livia-2.jpg",
      "/images/catalog/pantalon-livia-3.jpg"
    ],
    "price": 5900,
    "compareAt": null
  },
  {
    "handle": "pull-espagnol",
    "title": "Pull espagnol",
    "description": "Longuer :60 cm taille standard : 36-38-40-42",
    "type": "top",
    "tags": [
      "pull"
    ],
    "collections": [
      "pulls"
    ],
    "images": [
      "/images/catalog/pull-espagnol-1.jpg",
      "/images/catalog/pull-espagnol-2.jpg",
      "/images/catalog/pull-espagnol-3.jpg"
    ],
    "price": 4500,
    "compareAt": null
  },
  {
    "handle": "manteau-geneve-305",
    "title": "Manteau Stockholm 305",
    "description": "Longueur :117cm",
    "type": "outerwear",
    "tags": [
      "manteau"
    ],
    "collections": [
      "manteaux"
    ],
    "images": [
      "/images/catalog/manteau-geneve-305-1.jpg",
      "/images/catalog/manteau-geneve-305-2.jpg",
      "/images/catalog/manteau-geneve-305-3.jpg"
    ],
    "price": 17500,
    "compareAt": null
  },
  {
    "handle": "jupe-victoria-2",
    "title": "Jupe Victoria",
    "description": "Longueur :105cm Taille standard :38 40 42 44 46",
    "type": "skirt",
    "tags": [
      "jupe"
    ],
    "collections": [
      "jupes"
    ],
    "images": [
      "/images/catalog/jupe-victoria-2-1.jpg",
      "/images/catalog/jupe-victoria-2-2.jpg",
      "/images/catalog/jupe-victoria-2-3.jpg"
    ],
    "price": 6500,
    "compareAt": null
  },
  {
    "handle": "pull-victoria",
    "title": "Pull Victoria",
    "description": "Longueur :60cm Taille standard :36 38 40 42 44",
    "type": "top",
    "tags": [
      "pull"
    ],
    "collections": [
      "pulls"
    ],
    "images": [
      "/images/catalog/pull-victoria-1.jpg",
      "/images/catalog/pull-victoria-2.jpg",
      "/images/catalog/pull-victoria-3.jpg"
    ],
    "price": 4000,
    "compareAt": null
  },
  {
    "handle": "cardigan-lumi",
    "title": "Cardigan Lumi",
    "description": "Longueur ;58cm Taille standard :36 38 40 42",
    "type": "top",
    "tags": [
      "pull"
    ],
    "collections": [
      "pulls"
    ],
    "images": [
      "/images/catalog/cardigan-lumi-1.jpg",
      "/images/catalog/cardigan-lumi-2.jpg",
      "/images/catalog/cardigan-lumi-3.jpg"
    ],
    "price": 5500,
    "compareAt": null
  },
  {
    "handle": "jean-droit-long-1710-premiums",
    "title": "Jean droit long 1710 premiums",
    "description": "Longueur :108cm",
    "type": "pants",
    "tags": [
      "pantalon"
    ],
    "collections": [
      "pantalons"
    ],
    "images": [
      "/images/catalog/jean-droit-long-1710-premiums-1.jpg",
      "/images/catalog/jean-droit-long-1710-premiums-2.jpg",
      "/images/catalog/jean-droit-long-1710-premiums-3.jpg"
    ],
    "price": 5500,
    "compareAt": null
  },
  {
    "handle": "jupe-margaux",
    "title": "Jupe Margaux",
    "description": "Longueur :102cm",
    "type": "skirt",
    "tags": [
      "jupe"
    ],
    "collections": [
      "jupes"
    ],
    "images": [
      "/images/catalog/jupe-margaux-1.jpg",
      "/images/catalog/jupe-margaux-2.jpg",
      "/images/catalog/jupe-margaux-3.jpg"
    ],
    "price": 6900,
    "compareAt": null
  },
  {
    "handle": "pull-col-montant-soft",
    "title": "Pull Vienne",
    "description": "Taille standard (38-40-42-44) la longueur : 65cm",
    "type": "top",
    "tags": [
      "pull"
    ],
    "collections": [
      "pulls"
    ],
    "images": [
      "/images/catalog/pull-col-montant-soft-1.jpg",
      "/images/catalog/pull-col-montant-soft-2.jpg",
      "/images/catalog/pull-col-montant-soft-3.jpg"
    ],
    "price": 4500,
    "compareAt": null
  },
  {
    "handle": "ensemble-nuvia",
    "title": "Ensemble Nuvia",
    "description": "Taille standard :38 40 42 44 46 Longueur : Le haut :83cm Pantalon :108cm",
    "type": "set",
    "tags": [
      "ensemble"
    ],
    "collections": [
      "ensembles"
    ],
    "images": [
      "/images/catalog/ensemble-nuvia-1.jpg",
      "/images/catalog/ensemble-nuvia-2.jpg",
      "/images/catalog/ensemble-nuvia-3.jpg"
    ],
    "price": 8900,
    "compareAt": null
  },
  {
    "handle": "pantalon-zara",
    "title": "Pantalon Zara",
    "description": "Pièce de la collection CF Boutique.",
    "type": "pants",
    "tags": [
      "pantalon",
      "pantalon classique"
    ],
    "collections": [
      "pantalons"
    ],
    "images": [
      "/images/catalog/pantalon-zara-1.jpg",
      "/images/catalog/pantalon-zara-2.jpg",
      "/images/catalog/pantalon-zara-3.jpg"
    ],
    "price": 5000,
    "compareAt": null
  },
  {
    "handle": "robe-meris-a-carreaux",
    "title": "Robe meris a carreaux",
    "description": "Longuer : 130 cm",
    "type": "dress",
    "tags": [
      "robe"
    ],
    "collections": [
      "robes"
    ],
    "images": [
      "/images/catalog/robe-meris-a-carreaux-1.jpg",
      "/images/catalog/robe-meris-a-carreaux-2.jpg",
      "/images/catalog/robe-meris-a-carreaux-3.jpg"
    ],
    "price": 11900,
    "compareAt": null
  },
  {
    "handle": "robe-juliette",
    "title": "Robe Juliette",
    "description": "Taille standard :36 38 40 42 Longueur :125cm",
    "type": "dress",
    "tags": [
      "robe"
    ],
    "collections": [
      "robes"
    ],
    "images": [
      "/images/catalog/robe-juliette-1.jpg",
      "/images/catalog/robe-juliette-2.jpg"
    ],
    "price": 8500,
    "compareAt": null
  },
  {
    "handle": "robe-longue-en-maille",
    "title": "Robe longue en maille",
    "description": "Taille standard (38-40-42-44) la longueur : 136cm",
    "type": "dress",
    "tags": [
      "robe"
    ],
    "collections": [
      "robes"
    ],
    "images": [
      "/images/catalog/robe-longue-en-maille-1.jpg",
      "/images/catalog/robe-longue-en-maille-2.jpg",
      "/images/catalog/robe-longue-en-maille-3.jpg"
    ],
    "price": 8500,
    "compareAt": null
  },
  {
    "handle": "robe-ondine",
    "title": "Robe ondine",
    "description": "Taille standard : (36-38-40-42-44) longueur : 130 cm",
    "type": "dress",
    "tags": [
      "robe"
    ],
    "collections": [
      "robes"
    ],
    "images": [
      "/images/catalog/robe-ondine-1.jpg",
      "/images/catalog/robe-ondine-2.jpg",
      "/images/catalog/robe-ondine-3.jpg"
    ],
    "price": 8500,
    "compareAt": null
  },
  {
    "handle": "robe-chemise-hanfu-copie",
    "title": "Robe chemise hanfu",
    "description": "S/m :(36 38 40) l/Xl:(42 44 46) Longueur :118cm",
    "type": "top",
    "tags": [
      "chemise"
    ],
    "collections": [
      "chemises"
    ],
    "images": [
      "/images/catalog/robe-chemise-hanfu-copie-1.jpg",
      "/images/catalog/robe-chemise-hanfu-copie-2.jpg",
      "/images/catalog/robe-chemise-hanfu-copie-3.jpg"
    ],
    "price": 7500,
    "compareAt": null
  },
  {
    "handle": "trench-vela",
    "title": "Trench Vela",
    "description": "Longueur :115cm",
    "type": "outerwear",
    "tags": [
      "trench"
    ],
    "collections": [
      "trenchs",
      "soldes"
    ],
    "images": [
      "/images/catalog/trench-vela-1.jpg",
      "/images/catalog/trench-vela-2.jpg",
      "/images/catalog/trench-vela-3.jpg"
    ],
    "price": 10900,
    "compareAt": 13900
  },
  {
    "handle": "trench-leather-touch",
    "title": "Trench leather Touch",
    "description": "Longueur :111cm S/m:36 38 M/l: 40 42 L/xl:42 44",
    "type": "outerwear",
    "tags": [
      "trench"
    ],
    "collections": [
      "trenchs"
    ],
    "images": [
      "/images/catalog/trench-leather-touch-1.jpg",
      "/images/catalog/trench-leather-touch-2.jpg",
      "/images/catalog/trench-leather-touch-3.jpg"
    ],
    "price": 12500,
    "compareAt": null
  },
  {
    "handle": "trench-camille",
    "title": "Trench Camille",
    "description": "S/m:36 38 M/l:40 42 Longueur :104cm",
    "type": "outerwear",
    "tags": [
      "trench"
    ],
    "collections": [
      "trenchs",
      "soldes"
    ],
    "images": [
      "/images/catalog/trench-camille-1.jpg",
      "/images/catalog/trench-camille-2.jpg",
      "/images/catalog/trench-camille-3.jpg"
    ],
    "price": 9500,
    "compareAt": 12500
  }
];

const sizes = ['36', '38', '40', '42', '44'];

export const products: Product[] = seeds.map((seed, index) => ({
  id: `cf-${String(index + 1).padStart(3, '0')}`,
  handle: seed.handle,
  title: { fr: seed.title, en: seed.title },
  description: { fr: seed.description, en: seed.description },
  type: seed.type,
  tags: seed.tags,
  collections: seed.collections,
  color: '#cbbba4',
  images: seed.images,
  variants: sizes.map((size, sizeIndex) => {
    const inventory = size === '44' && index % 5 === 0 ? 0 : 4 + ((index + sizeIndex) % 4);
    return {
      id: `${seed.handle}-${size}`,
      sku: `CF-${String(index + 1).padStart(3, '0')}-${size}`,
      size,
      price: seed.price,
      compareAtPrice: seed.compareAt,
      available: inventory > 0,
      inventory,
    };
  }),
  completeTheLook: [],
}));

for (const product of products) {
  product.completeTheLook = products
    .filter((item) => item.handle !== product.handle && item.collections.some((collection) => product.collections.includes(collection)))
    .slice(0, 3)
    .map((item) => item.handle);
}

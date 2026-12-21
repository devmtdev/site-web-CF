import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imageDir = join(root, 'public', 'images', 'catalog');
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36';
const endpoint = 'https://cf-boutique.com/wp-json/wc/store/v1/products';

function fetchJson(url) {
  const raw = execFileSync('curl.exe', ['-sL', '-A', ua, url], { encoding: 'utf8', maxBuffer: 20_000_000 });
  return JSON.parse(raw);
}

function decode(value) {
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&rsquo;|&#8217;/g, '’')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function download(url, file) {
  execFileSync('curl.exe', ['-sL', '-A', ua, '-o', file, url], { stdio: 'ignore' });
}

mkdirSync(imageDir, { recursive: true });

const queries = ['', 'robe', 'trench', 'blazer', 'chemise', 'abaya', 'liquette'];
const bySlug = new Map();
for (const query of queries) {
  const url = query ? `${endpoint}?search=${encodeURIComponent(query)}&per_page=6` : `${endpoint}?per_page=24`;
  for (const product of fetchJson(url)) {
    if (product?.slug && product.images?.length) bySlug.set(product.slug, product);
  }
}

const categoryHandle = {
  Manteau: 'manteaux',
  Trench: 'trenchs',
  Robe: 'robes',
  Pull: 'pulls',
  Veste: 'vestes',
  Pantalon: 'pantalons',
  Jupe: 'jupes',
  Ensemble: 'ensembles',
  Blazer: 'blazers',
  Chemise: 'chemises',
  Cardigan: 'pulls',
  Liquette: 'chemises',
};

const typeOf = {
  manteaux: 'outerwear',
  trenchs: 'outerwear',
  vestes: 'outerwear',
  blazers: 'outerwear',
  robes: 'dress',
  pulls: 'top',
  chemises: 'top',
  pantalons: 'pants',
  jupes: 'skirt',
  ensembles: 'set',
};

const products = [...bySlug.values()].slice(0, 32).map((product, index) => {
  const handles = [
    ...new Set(
      (product.categories ?? [])
        .map((category) => categoryHandle[category.name])
        .filter(Boolean),
    ),
  ];
  if (index < 12) handles.push('nouveautes');
  const price = Number(product.prices.price);
  const regular = Number(product.prices.regular_price);
  if (product.on_sale && regular > price) handles.push('soldes');
  const images = [];
  (product.images ?? []).slice(0, 3).forEach((image, imageIndex) => {
    const file = `${product.slug}-${imageIndex + 1}.jpg`;
    try {
      download(image.src, join(imageDir, file));
      images.push(`/images/catalog/${file}`);
    } catch {
      // Photo indisponible : on passe à la suivante.
    }
  });
  const primary = handles.find((handle) => handle !== 'nouveautes' && handle !== 'soldes') ?? 'manteaux';
  return {
    handle: product.slug,
    title: decode(product.name),
    description: decode(product.short_description) || 'Pièce de la collection CF Boutique.',
    type: typeOf[primary] ?? 'outerwear',
    tags: (product.categories ?? []).map((category) => category.name.toLowerCase()),
    collections: handles,
    images,
    price,
    compareAt: product.on_sale && regular > price ? regular : null,
  };
});

const file = `import type { Product, ProductType } from '@/types/catalog';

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

const seeds: Seed[] = ${JSON.stringify(
  products.filter((product) => product.images.length > 0),
  null,
  2,
)};

const sizes = ['36', '38', '40', '42', '44'];

export const products: Product[] = seeds.map((seed, index) => ({
  id: \`cf-\${String(index + 1).padStart(3, '0')}\`,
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
      id: \`\${seed.handle}-\${size}\`,
      sku: \`CF-\${String(index + 1).padStart(3, '0')}-\${size}\`,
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
`;

writeFileSync(join(root, 'src', 'data', 'products.ts'), file);
console.log(`products ${products.filter((product) => product.images.length > 0).length}`);

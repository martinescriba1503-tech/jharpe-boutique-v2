import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicDir = path.resolve(process.cwd(), 'public');
const dirs = [
  path.join(publicDir, 'gallery'),
  path.join(publicDir, 'images'),
  path.join(publicDir, 'images', 'categories'),
  path.join(publicDir, 'images', 'dresses'),
];

dirs.forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

function escapeXml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Helper to generate SVG string for dress/product item
function createFashionSvg({
  width = 800,
  height = 1000,
  title,
  subtitle = 'JHARPE HAUTE COUTURE',
  tag = 'Elegancia & Exclusividad',
  primaryColor = '#1a1c1a',
  accentColor = '#ffe088',
  bgColor1 = '#2d2823',
  bgColor2 = '#141210',
  type = 'dress',
}) {
  const safeTitle = escapeXml(title);
  const safeSubtitle = escapeXml(subtitle.toUpperCase());
  const safeTag = escapeXml(tag.toUpperCase());

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgColor1}" />
          <stop offset="50%" stop-color="${bgColor2}" />
          <stop offset="100%" stop-color="#0a0908" />
        </linearGradient>
        <radialGradient id="goldGlow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.25" />
          <stop offset="100%" stop-color="${accentColor}" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="goldText" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fff4d0" />
          <stop offset="50%" stop-color="${accentColor}" />
          <stop offset="100%" stop-color="#c59b27" />
        </linearGradient>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-opacity="0.03" stroke-width="1"/>
        </pattern>
      </defs>

      <!-- Background -->
      <rect width="100%" height="100%" fill="url(#bgGrad)" />
      <rect width="100%" height="100%" fill="url(#goldGlow)" />
      <rect width="100%" height="100%" fill="url(#grid)" />

      <!-- Decorative Outer Frame -->
      <rect x="20" y="20" width="${width - 40}" height="${height - 40}" fill="none" stroke="${accentColor}" stroke-opacity="0.2" stroke-width="1.5" />
      <rect x="28" y="28" width="${width - 56}" height="${height - 56}" fill="none" stroke="${accentColor}" stroke-opacity="0.1" stroke-width="0.8" />

      <!-- Center Silhouette Graphic -->
      <g transform="translate(${width / 2}, ${height * 0.42})" text-anchor="middle">
        <!-- Abstract Silhouette Icon -->
        <circle r="140" fill="none" stroke="${accentColor}" stroke-opacity="0.15" stroke-width="1" />
        <circle r="120" fill="none" stroke="${accentColor}" stroke-opacity="0.25" stroke-dasharray="4,6" stroke-width="1.5" />
        
        <!-- Fashion Silhouette Hanger / Dress motif -->
        <path d="M -40 -30 Q 0 -60 40 -30 L 70 30 Q 0 20 -70 30 Z" fill="none" stroke="url(#goldText)" stroke-width="2.5" />
        <path d="M -50 30 L -90 140 Q 0 160 90 140 L 50 30 Z" fill="${accentColor}" fill-opacity="0.08" stroke="url(#goldText)" stroke-width="1.5" />
        <path d="M 0 -60 L 0 -80 C 0 -95 15 -95 15 -85" fill="none" stroke="url(#goldText)" stroke-width="2.5" stroke-linecap="round" />
        
        <!-- Diamond Star -->
        <path d="M 0 -110 L 4 -95 L 19 -95 L 7 -86 L 11 -71 L 0 -80 L -11 -71 L -7 -86 L -19 -95 L -4 -95 Z" fill="${accentColor}" />
      </g>

      <!-- Top Brand Tag -->
      <text x="${width / 2}" y="80" text-anchor="middle" fill="${accentColor}" font-family="serif" font-size="14" letter-spacing="8" font-weight="600">
        J H A R P E
      </text>
      <text x="${width / 2}" y="100" text-anchor="middle" fill="#ffffff" fill-opacity="0.6" font-family="sans-serif" font-size="10" letter-spacing="4">
        ${safeTag}
      </text>

      <!-- Bottom Product Info Overlay -->
      <rect x="40" y="${height - 180}" width="${width - 80}" height="120" rx="8" fill="#141312" fill-opacity="0.85" stroke="${accentColor}" stroke-opacity="0.2" stroke-width="1" />
      
      <text x="${width / 2}" y="${height - 135}" text-anchor="middle" fill="url(#goldText)" font-family="serif" font-size="24" font-weight="500" letter-spacing="1">
        ${safeTitle}
      </text>
      
      <text x="${width / 2}" y="${height - 105}" text-anchor="middle" fill="#d0ceca" font-family="sans-serif" font-size="12" letter-spacing="3" font-weight="300">
        ${safeSubtitle}
      </text>

      <line x1="${width / 2 - 40}" y1="${height - 90}" x2="${width / 2 + 40}" y2="${height - 90}" stroke="${accentColor}" stroke-opacity="0.4" stroke-width="1" />
    </svg>
  `;
}

async function renderJpeg(svgString, outputPath, width, height) {
  const buffer = Buffer.from(svgString);
  await sharp(buffer)
    .resize(width, height)
    .jpeg({ quality: 90 })
    .toFile(outputPath);
  console.log(`✓ Generated: ${path.relative(process.cwd(), outputPath)}`);
}

async function main() {
  console.log('Generating essential image assets for JHARPE...');

  // 1. Final CTA Background (1920x1080)
  const ctaSvg = `
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ctaBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#14110f" />
          <stop offset="100%" stop-color="#080706" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#ctaBg)" />
      <circle cx="960" cy="540" r="400" fill="none" stroke="#ffe088" stroke-opacity="0.1" stroke-width="2" />
      <circle cx="960" cy="540" r="300" fill="none" stroke="#ffe088" stroke-opacity="0.05" stroke-dasharray="6,6" stroke-width="1.5" />
    </svg>
  `;
  await renderJpeg(ctaSvg, path.join(publicDir, 'images', 'cta-bg.jpg'), 1920, 1080);

  // 2. Community Detail (800x800 - Used in SizeGuideSection)
  const commDetailSvg = createFashionSvg({
    width: 800,
    height: 800,
    title: 'Atelier & Confección',
    subtitle: 'ALTA COSTURA Y DETALLES',
    tag: 'Artesanía Premium',
    bgColor1: '#26211d',
    bgColor2: '#110e0c',
  });
  await renderJpeg(commDetailSvg, path.join(publicDir, 'images', 'community-detail.jpg'), 800, 800);

  // 3. Intro Dress (Used in BrandIntro)
  const galaNocturnaSvg = createFashionSvg({
    width: 800,
    height: 1000,
    title: 'Gala Nocturna - Alta Costura',
    subtitle: 'COLECCIÓN CÁPSULA',
    tag: 'JHARPE EXCLUSIVE',
    bgColor1: '#2e251e',
    bgColor2: '#0e0b09',
  });
  await renderJpeg(galaNocturnaSvg, path.join(publicDir, 'images', 'dresses', 'gala-nocturna-1.jpg'), 800, 1000);

  // 4. Category Tiles (Used in BentoCategories)
  const categoriesList = [
    { filename: 'fiesta-gala.jpg', title: 'Fiesta y Gala' },
    { filename: 'curvy-plus.jpg', title: 'Curvy (Talla Plus)' },
    { filename: 'importados.jpg', title: 'Vestidos Importados' },
    { filename: 'enterizos.jpg', title: 'Enterizos' },
    { filename: 'formales.jpg', title: 'Vestidos Formales' },
    { filename: 'cortos.jpg', title: 'Vestidos Cortos' },
    { filename: 'verano.jpg', title: 'Vestidos de Verano' },
    { filename: 'conjuntos.jpg', title: 'Conjuntos' },
    { filename: 'invierno.jpg', title: 'Colección Invierno' },
    { filename: 'accesorios.jpg', title: 'Accesorios & Carteras' },
  ];

  for (const cat of categoriesList) {
    const svg = createFashionSvg({
      width: 800,
      height: 600,
      title: cat.title,
      subtitle: 'EXPLORAR COLECCIÓN',
      tag: 'Categoría Exclusiva',
      bgColor1: '#332b24',
      bgColor2: '#15110d',
    });
    await renderJpeg(svg, path.join(publicDir, 'images', 'categories', cat.filename), 800, 600);
  }

  console.log('\nAll essential image assets verified successfully!');
}

main().catch((err) => {
  console.error('Error generating image assets:', err);
  process.exit(1);
});

/**
 * Generator placeholder foto menu.
 * Jalankan: node scripts/make-placeholders.mjs
 *
 * File yang dihasilkan hanya placeholder. Timpa dengan foto asli
 * (nama file sama, ekstensi bebas) lalu sesuaikan path di
 * app/lib/config.ts.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "menu");
mkdirSync(OUT, { recursive: true });

const drinks = [
  { file: "creamy-aren", bg: "#e7c79f", drink: "#c08a5a", accent: "#7a4524", garnish: "beans" },
  { file: "americano", bg: "#d9cbb5", drink: "#4b2a18", accent: "#1d120b", garnish: "beans" },
  { file: "iced-latte", bg: "#e4d2b6", drink: "#b98558", accent: "#6e4025", garnish: "beans" },
  { file: "pandan-latte", bg: "#d9e2c9", drink: "#a7bd7a", accent: "#2f5b3b", garnish: "leaf" },
  { file: "banana-latte", bg: "#f0dfc0", drink: "#e4c98d", accent: "#8a6a2a", garnish: "banana" },
  { file: "hazelnut-latte", bg: "#dfc8ae", drink: "#b08055", accent: "#5c3b22", garnish: "nuts" },
  { file: "matcha", bg: "#d6e2c8", drink: "#8fac6a", accent: "#33562f", garnish: "leaf" },
  { file: "chocolate", bg: "#dcc7b4", drink: "#6b4128", accent: "#2e1a10", garnish: "choco" },
  { file: "taro", bg: "#e2d6e6", drink: "#b9a0c9", accent: "#55406b", garnish: "dots" },
  { file: "red-velvet", bg: "#ebcfc6", drink: "#c77a6e", accent: "#6b2f2a", garnish: "choco" },
];

function garnish(kind, accent) {
  switch (kind) {
    case "leaf":
      return `
        <g transform="translate(615 690) rotate(18)">
          <path d="M0 0C70-10 120 24 132 92 64 102 14 68 0 0Z" fill="${accent}" opacity=".9"/>
          <path d="M6 8c36 22 72 46 112 74" stroke="#fbf7ee" stroke-width="4" opacity=".5" fill="none"/>
        </g>`;
    case "banana":
      return `
        <g transform="translate(595 660) rotate(-20)">
          <path d="M0 20c26 48 74 62 126 26 10-8 22 4 12 14C76 116 12 92-14 26-18 16-4 8 0 20Z" fill="#f6e7b8" stroke="${accent}" stroke-width="4"/>
        </g>`;
    case "nuts":
      return `
        <g transform="translate(600 680)" fill="${accent}">
          <circle cx="0" cy="0" r="34" opacity=".85"/>
          <circle cx="62" cy="34" r="26" opacity=".7"/>
          <circle cx="18" cy="64" r="20" opacity=".6"/>
        </g>`;
    case "choco":
      return `
        <g transform="translate(600 660) rotate(12)" fill="${accent}">
          <rect width="78" height="78" rx="10" opacity=".9"/>
          <path d="M0 26h78M0 52h78M26 0v78M52 0v78" stroke="#fbf7ee" stroke-width="3" opacity=".35"/>
        </g>`;
    case "dots":
      return `
        <g transform="translate(610 670)" fill="${accent}" opacity=".75">
          <circle cx="18" cy="18" r="14"/><circle cx="68" cy="40" r="9"/>
          <circle cx="34" cy="76" r="8"/><circle cx="92" cy="86" r="16"/>
        </g>`;
    default:
      return `
        <g transform="translate(600 660)" fill="${accent}" opacity=".85">
          <ellipse cx="30" cy="26" rx="26" ry="18" transform="rotate(-28 30 26)"/>
          <path d="M8 26c10 4 24 5 36 1" stroke="#fbf7ee" stroke-width="3" fill="none" opacity=".55"/>
          <ellipse cx="86" cy="64" rx="20" ry="14" transform="rotate(20 86 64)" opacity=".7"/>
        </g>`;
  }
}

function cupScene({ bg, drink, accent, garnish: kind, width = 800, height = 1000, scale = 1 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">
  <defs>
    <linearGradient id="drink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${drink}" stop-opacity=".95"/>
      <stop offset="1" stop-color="${accent}" stop-opacity=".9"/>
    </linearGradient>
    <linearGradient id="plastic" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".5"/>
      <stop offset=".45" stop-color="#ffffff" stop-opacity=".08"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity=".32"/>
    </linearGradient>
    <clipPath id="cupClip">
      <path d="M254 320h292l-30 520c-2 32-22 46-48 46H332c-26 0-46-14-48-46l-30-520Z"/>
    </clipPath>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>

  <rect width="${width}" height="${height}" fill="${bg}"/>
  <circle cx="${width - 60}" cy="120" r="260" fill="${accent}" opacity=".08"/>
  <path d="M0 830c180-120 360-40 480 30s220 80 320 40v100H0Z" fill="${accent}" opacity=".07"/>
  <g opacity=".28" fill="${accent}">
    ${Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 5 }, (_, c) => `<circle cx="${86 + c * 42}" cy="${760 + r * 34}" r="2.2"/>`).join(""),
    ).join("")}
  </g>

  <g transform="translate(${(width - 800) / 2} ${height - 1000 + 20}) scale(${scale})">
    <g opacity=".18" fill="${accent}">
      <path d="M690 250c34-42 82-56 124-40-8 48-42 82-90 82-14 0-26-4-34-10Z"/>
      <path d="M120 600c-40-22-66-52-64-92 44 6 76 26 92 62 8 18 10 32 4 44Z"/>
    </g>

    <ellipse cx="400" cy="910" rx="190" ry="34" fill="${accent}" opacity=".18"/>

    <g>
      <rect x="470" y="120" width="34" height="220" rx="17" fill="${accent}" transform="rotate(9 470 120)"/>
      <rect x="478" y="120" width="10" height="220" rx="5" fill="#fbf7ee" opacity=".35" transform="rotate(9 470 120)"/>
    </g>

    <path d="M254 320h292l-30 520c-2 32-22 46-48 46H332c-26 0-46-14-48-46l-30-520Z" fill="url(#plastic)" stroke="#14110d" stroke-width="5"/>
    <g clip-path="url(#cupClip)">
      <rect x="250" y="380" width="300" height="520" fill="url(#drink)"/>
      <ellipse cx="400" cy="382" rx="150" ry="22" fill="#fbf7ee" opacity=".22"/>
      <g fill="#ffffff" opacity=".26" stroke="#ffffff" stroke-opacity=".35" stroke-width="2">
        <rect x="300" y="430" width="62" height="58" rx="12" transform="rotate(-16 300 430)"/>
        <rect x="430" y="470" width="56" height="56" rx="12" transform="rotate(22 430 470)"/>
        <rect x="360" y="560" width="50" height="50" rx="11" transform="rotate(-8 360 560)"/>
      </g>
      <path d="M268 340c14 200 20 400 28 520" stroke="#ffffff" stroke-opacity=".3" stroke-width="12" fill="none"/>
    </g>

    <g>
      <rect x="222" y="286" width="356" height="52" rx="24" fill="#f4ead9" stroke="#14110d" stroke-width="5"/>
      <rect x="242" y="300" width="316" height="12" rx="6" fill="#ffffff" opacity=".55"/>
      <path d="M236 352h328" stroke="#14110d" stroke-width="4" opacity=".25"/>
    </g>

    <g transform="rotate(-3 400 560)">
      <rect x="270" y="482" width="260" height="176" rx="16" fill="#14110d"/>
      <text x="400" y="519" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="5" fill="#fbf7ee">ES KOPI</text>
      <text x="400" y="583" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="78" font-weight="900" letter-spacing="1" fill="#fbf7ee">KNTL</text>
      <path d="M330 599h140" stroke="#c4763b" stroke-width="3"/>
      <text x="400" y="630" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#fbf7ee">by Mas O</text>
      <circle cx="476" cy="508" r="11" fill="#c4763b"/>
      <path d="M476 497v22M465 508h22" stroke="#14110d" stroke-width="2"/>
    </g>

    ${garnish(kind, accent)}
  </g>

  <rect width="${width}" height="${height}" filter="url(#grain)" opacity=".05" style="mix-blend-mode:multiply"/>
</svg>`;
}

for (const drink of drinks) {
  writeFileSync(join(OUT, `${drink.file}.svg`), cupScene(drink));
}

const hero = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1100" width="900" height="1100" role="img">
  <defs>
    <linearGradient id="heroDrink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c08a5a"/>
      <stop offset="1" stop-color="#7a4524"/>
    </linearGradient>
    <clipPath id="heroClip">
      <path d="M270 330h360l-34 580c-2 36-26 54-56 54H360c-30 0-54-18-56-54l-34-580Z"/>
    </clipPath>
    <filter id="heroGrain">
      <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>
  <rect width="900" height="1100" fill="#e2bd8f"/>
  <g stroke="#2b1a10" stroke-width="2" opacity=".16">
    ${Array.from({ length: 14 }, (_, i) => `<path d="M450 560 L${450 + Math.cos((i / 14) * Math.PI * 2) * 680} ${560 + Math.sin((i / 14) * Math.PI * 2) * 680}"/>`).join("")}
  </g>
  <circle cx="450" cy="560" r="330" fill="#f5efe3" opacity=".5"/>
  <circle cx="450" cy="560" r="250" fill="#c4763b" opacity=".18"/>

  <g transform="translate(0 30)">
    <ellipse cx="450" cy="1000" rx="210" ry="38" fill="#2b1a10" opacity=".2"/>
    <rect x="540" y="120" width="38" height="250" rx="19" fill="#2f5b3b" transform="rotate(10 540 120)"/>
    <rect x="548" y="120" width="10" height="250" rx="5" fill="#fbf7ee" opacity=".35" transform="rotate(10 540 120)"/>

    <path d="M270 330h360l-34 580c-2 36-26 54-56 54H360c-30 0-54-18-56-54l-34-580Z" fill="#ffffff" fill-opacity=".18" stroke="#14110d" stroke-width="6"/>
    <g clip-path="url(#heroClip)">
      <rect x="265" y="400" width="370" height="570" fill="url(#heroDrink)"/>
      <ellipse cx="450" cy="402" rx="180" ry="26" fill="#fbf7ee" opacity=".25"/>
      <g fill="#ffffff" opacity=".25" stroke="#ffffff" stroke-opacity=".4" stroke-width="2">
        <rect x="330" y="460" width="72" height="68" rx="14" transform="rotate(-14 330 460)"/>
        <rect x="500" y="510" width="64" height="64" rx="13" transform="rotate(20 500 510)"/>
        <rect x="400" y="610" width="58" height="58" rx="12" transform="rotate(-6 400 610)"/>
      </g>
    </g>

    <rect x="238" y="294" width="424" height="58" rx="28" fill="#f4ead9" stroke="#14110d" stroke-width="6"/>
    <rect x="260" y="310" width="380" height="13" rx="6" fill="#ffffff" opacity=".6"/>

    <g transform="rotate(-3 450 600)">
      <rect x="300" y="500" width="300" height="204" rx="18" fill="#14110d"/>
      <text x="450" y="541" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="700" letter-spacing="6" fill="#fbf7ee">ES KOPI</text>
      <text x="450" y="617" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="94" font-weight="900" letter-spacing="1" fill="#fbf7ee">KNTL</text>
      <path d="M370 635h160" stroke="#c4763b" stroke-width="3"/>
      <text x="450" y="672" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="700" fill="#fbf7ee">by Mas O</text>
    </g>
  </g>

  <g transform="translate(112 210) rotate(-10)">
    <rect x="0" y="0" width="190" height="46" rx="23" fill="#2f5b3b"/>
    <text x="95" y="30" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" letter-spacing="2" fill="#fbf7ee">SAWOJAJAR</text>
  </g>

  <path d="M690 330c56-58 130-70 186-38-10 66-58 108-134 104-24-2-42-10-52-22Z" fill="#2f5b3b" opacity=".85"/>
  <path d="M708 332c52-30 100-34 148-18" stroke="#dbe5d5" stroke-width="4" fill="none" opacity=".6"/>

  <rect width="900" height="1100" filter="url(#heroGrain)" opacity=".05" style="mix-blend-mode:multiply"/>
</svg>`;

writeFileSync(join(OUT, "hero-cup.svg"), hero);

console.log(`Selesai membuat ${drinks.length + 1} placeholder SVG di public/menu.`);

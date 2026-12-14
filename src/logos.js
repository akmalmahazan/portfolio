// ─────────────────────────────────────────────────────────────
// Logos for tools, platforms and companies, looked up by the same
// name you write in data.js (e.g. 'PostgreSQL', 'Gmail API').
//
// Source: Simple Icons (https://simpleicons.org, CC0). Each logo is a
// single SVG path on a 24×24 grid plus the brand's own colour.
// Brands remain the trademarks of their owners.
//
// Wazuh, Suricata, AbuseIPDB, Nmap, sqlmap, PRTG and SHAP use official logo files in public/logos/.
// SHAP's is the white version from its GitHub repository. No logo is set for NLTK and LIME: neither has an official one.
// Adding a logo that Simple Icons doesn't have:
//   1. Save the official file in public/logos/, e.g. public/logos/lime.png
//   2. Add a line to FILES below:  lime: { src: '/logos/lime.png', ratio: 1 },
// Until then, the site shows a small dashed letter placeholder instead of
// inventing a logo.
// ─────────────────────────────────────────────────────────────
import {
  siBootstrap,
  siC,
  siChartdotjs,
  siCisco,
  siComptia,
  siCplusplus,
  siCss,
  siDart,
  siDocker,
  siFlask,
  siGithub,
  siGmail,
  siGnubash,
  siGo,
  siHtml5,
  siJavascript,
  siJupyter,
  siKalilinux,
  siKotlin,
  siMysql,
  siN8n,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRender,
  siRuby,
  siRust,
  siScikitlearn,
  siSqlite,
  siSwift,
  siTelegram,
  siTypescript,
  siUbuntu,
  siVite,
  siVuedotjs,
} from 'simple-icons'

// LinkedIn, Oracle, AWS and Microsoft asked Simple Icons to remove their logos from newer releases.
// These are the exact paths from Simple Icons v8 (also CC0), kept here.
const linkedin = {
  title: 'LinkedIn',
  hex: '0A66C2',
  path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
}

const oracle = {
  title: 'Oracle',
  hex: 'F80000',
  path: 'M16.412 4.412h-8.82a7.588 7.588 0 0 0-.008 15.176h8.828a7.588 7.588 0 0 0 0-15.176zm-.193 12.502H7.786a4.915 4.915 0 0 1 0-9.828h8.433a4.914 4.914 0 1 1 0 9.828z',
}

const aws = {
  title: 'Amazon Web Services',
  hex: '232F3E',
  path: 'M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z',
}

const windows = {
  title: 'Windows',
  hex: '0078D6',
  path: 'M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801',
}

// Name (as written in data.js, case-insensitive) → logo.
const ICONS = {
  github: siGithub,
  linkedin,
  python: siPython,
  flask: siFlask,
  'scikit-learn': siScikitlearn,
  postgresql: siPostgresql,
  'gmail api': siGmail,
  gmail: siGmail,
  n8n: siN8n,
  telegram: siTelegram,
  'python-telegram-bot': siTelegram,
  'kali linux': siKalilinux,
  ubuntu: siUbuntu,
  sqlite: siSqlite,
  render: siRender,
  comptia: siComptia,
  cisco: siCisco,
  'cisco ios': siCisco,
  mysql: siMysql,
  bootstrap: siBootstrap,
  'chart.js': siChartdotjs,
  windows,
  'windows server': windows,
  'hyper-v': windows, // part of Windows
  oracle,
  aws,
  react: siReact,
  // Languages GitHub may report for your repositories
  php: siPhp,
  javascript: siJavascript,
  typescript: siTypescript,
  html: siHtml5,
  css: siCss,
  shell: siGnubash,
  'jupyter notebook': siJupyter,
  c: siC,
  'c++': siCplusplus,
  go: siGo,
  rust: siRust,
  dockerfile: siDocker,
  vite: siVite,
  vue: siVuedotjs,
  dart: siDart,
  kotlin: siKotlin,
  swift: siSwift,
  ruby: siRuby,
}

// Official logo files in public/logos/ (see the note at the top).
//   ratio:    width ÷ height of the image, so space is reserved before it loads
//   wordmark: true when the logo is the name written out; it then replaces the text
const FILES = {
  shap: { src: '/logos/shap.png', ratio: 300 / 504 },
  wazuh: { src: '/logos/wazuh.webp', ratio: 332 / 72, wordmark: true },
  suricata: { src: '/logos/suricata.webp', ratio: 154 / 128 },
  abuseipdb: { src: '/logos/abuseipdb.webp', ratio: 1 },
  nmap: { src: '/logos/nmap.webp', ratio: 168 / 90 },
  sqlmap: { src: '/logos/sqlmap.webp', ratio: 1 },
  prtg: { src: '/logos/prtg.svg', ratio: 368 / 285 },
}

export function findLogo(name = '') {
  const key = name.trim().toLowerCase()
  if (FILES[key]) return { title: name, ...FILES[key] }
  return ICONS[key] || null
}

// Renders 10 distinct editorial SVG scenes for Sunday 6 December 2026.

const SCENES = {
  hormuz: `
    <svg viewBox="0 0 180 86" width="100%" height="100%">
      <rect width="180" height="86" fill="#ede5d5"/>
      <rect y="56" width="180" height="30" fill="#1d5768"/>
      <path d="M0 62 Q22 57 45 62 T90 62 T135 62 T180 62" fill="none" stroke="#dce6ea" stroke-width="1.3"/>
      <!-- Two burning tankers + silhouettes -->
      <path d="M18 58 L26 48 L72 48 L78 58 Z" fill="#141413"/>
      <rect x="30" y="40" width="12" height="8" fill="#5b5449"/>
      <path d="M44 48 C41 34 52 24 49 12 C58 24 62 34 56 48 Z" fill="#b83324"/>
      <path d="M48 48 C47 39 53 33 52 25 C56 32 58 40 54 48 Z" fill="#f59e0b"/>
      <path d="M92 58 L98 46 L154 46 L160 58 Z" fill="#141413"/>
      <rect x="136" y="38" width="12" height="8" fill="#5b5449"/>
      <path d="M112 46 C108 30 120 20 116 8 C128 20 132 32 124 46 Z" fill="#b83324"/>
      <path d="M116 46 C115 37 122 30 120 22 C125 29 127 38 122 46 Z" fill="#f59e0b"/>
      <!-- Smoke plumes -->
      <circle cx="52" cy="14" r="7" fill="#4b4943" opacity="0.55"/>
      <circle cx="62" cy="10" r="6" fill="#4b4943" opacity="0.4"/>
      <circle cx="122" cy="11" r="8" fill="#4b4943" opacity="0.55"/>
      <circle cx="134" cy="8" r="6" fill="#4b4943" opacity="0.38"/>
    </svg>`,

  gazaDoha: `
    <svg viewBox="0 0 180 86" width="100%" height="100%">
      <rect width="180" height="86" fill="#ede5d5"/>
      <line x1="90" y1="6" x2="90" y2="80" stroke="#c8beab" stroke-width="1"/>
      <!-- Left: Strike crosshair & rubble in Gaza -->
      <path d="M10 74 L24 46 L38 62 L52 40 L68 74 Z" fill="#4b4943"/>
      <circle cx="44" cy="28" r="14" fill="none" stroke="#b83324" stroke-width="1.8"/>
      <line x1="44" y1="10" x2="44" y2="46" stroke="#b83324" stroke-width="1.3"/>
      <line x1="26" y1="28" x2="62" y2="28" stroke="#b83324" stroke-width="1.3"/>
      <!-- Right: Doha round diplomatic table & 6 delegate dots -->
      <ellipse cx="135" cy="52" rx="28" ry="12" fill="#1d5768" stroke="#141413" stroke-width="1.5"/>
      <circle cx="114" cy="37" r="4.5" fill="#b83324"/>
      <circle cx="127" cy="31" r="4.5" fill="#8e671e"/>
      <circle cx="143" cy="31" r="4.5" fill="#2b6e4b"/>
      <circle cx="156" cy="37" r="4.5" fill="#141413"/>
      <circle cx="124" cy="68" r="4.5" fill="#1d5768"/>
      <circle cx="146" cy="68" r="4.5" fill="#8e671e"/>
    </svg>`,

  knesset: `
    <svg viewBox="0 0 180 86" width="100%" height="100%">
      <rect width="180" height="86" fill="#ede5d5"/>
      <!-- Hemicycle balance bars: 27 Yashar vs 27 Likud -->
      <path d="M26 70 A64 58 0 0 1 154 70" fill="none" stroke="#c8beab" stroke-width="10"/>
      <path d="M26 70 A64 58 0 0 1 90 12" fill="none" stroke="#1d5768" stroke-width="10"/>
      <path d="M90 12 A64 58 0 0 1 154 70" fill="none" stroke="#b83324" stroke-width="10"/>
      <rect x="44" y="42" width="38" height="22" rx="3" fill="#1d5768"/>
      <text x="63" y="57" font-family="Liberation Serif, Georgia, serif" font-size="14" font-weight="900" fill="#fff" text-anchor="middle">27</text>
      <rect x="98" y="42" width="38" height="22" rx="3" fill="#b83324"/>
      <text x="117" y="57" font-family="Liberation Serif, Georgia, serif" font-size="14" font-weight="900" fill="#fff" text-anchor="middle">27</text>
      <text x="90" y="57" font-family="Liberation Sans, sans-serif" font-size="11" font-weight="900" fill="#141413" text-anchor="middle">VS</text>
    </svg>`,

  gambia: `
    <svg viewBox="0 0 180 86" width="100%" height="100%">
      <rect width="180" height="86" fill="#ede5d5"/>
      <!-- Three colored Gambian ballot drums + glass marbles -->
      <g transform="translate(36, 30)">
        <rect x="0" y="0" width="26" height="44" rx="3" fill="#2b6e4b" stroke="#141413" stroke-width="1.4"/>
        <ellipse cx="13" cy="0" rx="13" ry="4" fill="#3a8b60" stroke="#141413" stroke-width="1.2"/>
        <circle cx="13" cy="-12" r="5" fill="#f6f1e7" stroke="#141413" stroke-width="1.2"/>
      </g>
      <g transform="translate(77, 30)">
        <rect x="0" y="0" width="26" height="44" rx="3" fill="#8e671e" stroke="#141413" stroke-width="1.4"/>
        <ellipse cx="13" cy="0" rx="13" ry="4" fill="#b5882c" stroke="#141413" stroke-width="1.2"/>
        <circle cx="13" cy="-14" r="5" fill="#dce6ea" stroke="#141413" stroke-width="1.2"/>
        <line x1="13" y1="-8" x2="13" y2="-2" stroke="#141413" stroke-width="1.2" stroke-dasharray="2 2"/>
      </g>
      <g transform="translate(118, 30)">
        <rect x="0" y="0" width="26" height="44" rx="3" fill="#1d5768" stroke="#141413" stroke-width="1.4"/>
        <ellipse cx="13" cy="0" rx="13" ry="4" fill="#2b758a" stroke="#141413" stroke-width="1.2"/>
      </g>
    </svg>`,

  fortHood: `
    <svg viewBox="0 0 150 66" width="100%" height="100%">
      <rect width="150" height="66" fill="#ede5d5"/>
      <rect x="14" y="14" width="122" height="38" rx="3" fill="#141413"/>
      <text x="75" y="31" font-family="Liberation Serif, Georgia, serif" font-size="14" font-weight="900" fill="#f6f1e7" text-anchor="middle">1961 → 2026</text>
      <text x="75" y="45" font-family="Liberation Sans, sans-serif" font-size="8.5" font-weight="800" fill="#b83324" text-anchor="middle" letter-spacing="1">65-YEAR HIATUS ENDS</text>
    </svg>`,

  mercosur: `
    <svg viewBox="0 0 150 66" width="100%" height="100%">
      <rect width="150" height="66" fill="#ede5d5"/>
      <rect x="18" y="34" width="38" height="24" fill="#2b6e4b"/>
      <rect x="94" y="34" width="38" height="24" fill="#1d5768"/>
      <circle cx="37" cy="24" r="7" fill="#141413"/>
      <circle cx="113" cy="24" r="7" fill="#141413"/>
      <path d="M58 26 L75 18 L69 30 L88 24" fill="none" stroke="#b83324" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="10" y1="58" x2="140" y2="58" stroke="#141413" stroke-width="1.5"/>
    </svg>`,

  rekoDiq: `
    <svg viewBox="0 0 150 66" width="100%" height="100%">
      <rect width="150" height="66" fill="#ede5d5"/>
      <path d="M8 58 L46 22 L80 42 L114 16 L142 58 Z" fill="#8e671e"/>
      <path d="M36 58 L62 40 L94 40 L114 58 Z" fill="#141413"/>
      <line x1="50" y1="48" x2="100" y2="48" stroke="#c8beab" stroke-width="1.4"/>
      <circle cx="75" cy="20" r="9" fill="#b83324"/>
      <line x1="70" y1="20" x2="80" y2="20" stroke="#f6f1e7" stroke-width="2.4"/>
    </svg>`,

  quantum: `
    <svg viewBox="0 0 150 66" width="100%" height="100%">
      <rect width="150" height="66" fill="#ede5d5"/>
      <polygon points="75,7 104,20 104,44 75,59 46,44 46,20" fill="#1d5768" stroke="#141413" stroke-width="1.6"/>
      <circle cx="75" cy="30" r="5" fill="#f6f1e7"/>
      <rect x="72" y="33" width="6" height="9" fill="#f6f1e7"/>
      <circle cx="24" cy="18" r="4" fill="#b83324"/>
      <circle cx="24" cy="48" r="4" fill="#141413"/>
      <circle cx="126" cy="18" r="4" fill="#8e671e"/>
      <circle cx="126" cy="48" r="4" fill="#2b6e4b"/>
      <line x1="28" y1="18" x2="46" y2="24" stroke="#141413" stroke-width="1.2"/>
      <line x1="28" y1="48" x2="46" y2="42" stroke="#141413" stroke-width="1.2"/>
      <line x1="122" y1="18" x2="104" y2="24" stroke="#141413" stroke-width="1.2"/>
      <line x1="122" y1="48" x2="104" y2="42" stroke="#141413" stroke-width="1.2"/>
    </svg>`,

  oecdFord: `
    <svg viewBox="0 0 150 66" width="100%" height="100%">
      <rect width="150" height="66" fill="#ede5d5"/>
      <rect x="16" y="38" width="18" height="20" fill="#1d5768"/>
      <rect x="42" y="24" width="18" height="34" fill="#b83324"/>
      <text x="25" y="34" font-family="Liberation Sans, sans-serif" font-size="8.5" font-weight="800" fill="#141413" text-anchor="middle">2.9%</text>
      <text x="51" y="20" font-family="Liberation Sans, sans-serif" font-size="9.5" font-weight="900" fill="#b83324" text-anchor="middle">3.2%</text>
      <circle cx="110" cy="34" r="16" fill="none" stroke="#141413" stroke-width="4" stroke-dasharray="6 4"/>
      <line x1="94" y1="50" x2="126" y2="18" stroke="#b83324" stroke-width="2.5"/>
    </svg>`,

  f1Sport: `
    <svg viewBox="0 0 150 66" width="100%" height="100%">
      <rect width="150" height="66" fill="#ede5d5"/>
      <!-- Sleek F1 car silhouette + checkered flag corner -->
      <path d="M18 44 L44 38 L78 34 L124 40 L132 46 L18 46 Z" fill="#1d5768"/>
      <circle cx="38" cy="46" r="8" fill="#141413"/>
      <circle cx="108" cy="46" r="8" fill="#141413"/>
      <rect x="114" y="10" width="24" height="16" fill="#141413"/>
      <rect x="114" y="10" width="8" height="8" fill="#f6f1e7"/>
      <rect x="130" y="10" width="8" height="8" fill="#f6f1e7"/>
      <rect x="122" y="18" width="8" height="8" fill="#f6f1e7"/>
      <text x="54" y="24" font-family="Liberation Sans, sans-serif" font-size="9" font-weight="900" fill="#b83324" text-anchor="middle">ABU DHABI GP</text>
    </svg>`,
};

for (const [key, svg] of Object.entries(SCENES)) {
  const el = document.querySelector(`[data-scene="${key}"]`);
  if (el) el.innerHTML = svg;
}

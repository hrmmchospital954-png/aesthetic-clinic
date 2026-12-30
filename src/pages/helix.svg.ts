// Project two dotted ribbons onto opposite sides of a horizontal helix.
function point(x: number, strand: number, offset = 0) {
  const phase = x * Math.PI / 244 + strand * Math.PI + offset;
  const depth = Math.cos(phase);
  const axis = 134 + 27 * Math.sin(x / 210 - 1);
  return { y: axis + 87 * Math.sin(phase), depth };
}

const rungs = Array.from({ length: 65 }, (_, i) => {
  const x = 24 + i * 18;
  return { x, top: point(x, 0).y, bottom: point(x, 1).y };
});

// Group dots by depth so the near strand crosses in front of the far one.
const layers = Array.from({ length: 10 }, () => "");
for (let x = 0; x <= 1200; x += 5) {
  for (const strand of [0, 1]) {
    for (let row = -4; row <= 4; row++) {
      const { y, depth } = point(x, strand, row * .033);
      const tone = Math.round((depth + 1) * 4 + 1 - Math.abs(row) / 4);
      layers[tone] += `M${x} ${(y + row * 4.1).toFixed(1)}h.01`;
    }
  }
}

export function GET() {
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" color="#79583e" viewBox="0 0 1200 270" aria-hidden="true" stroke-linecap="round">
      <defs>
        <linearGradient id="helix-fade">
          <stop stop-color="white" stop-opacity="0" />
          <stop offset=".12" stop-color="white" />
          <stop offset=".88" stop-color="white" />
          <stop offset="1" stop-color="white" stop-opacity="0" />
        </linearGradient>
        <mask id="helix-mask"><rect width="1200" height="270" fill="url(#helix-fade)" /></mask>
      </defs>
      <g mask="url(#helix-mask)" stroke="currentColor">
        ${rungs.map(({x, top, bottom}) => `
          <line x1="${x}" x2="${x}" y1="${top}" y2="${bottom}" stroke-width="3" stroke-dasharray=".1 5" opacity=".46" />
        `).join("")}
        ${layers.map((d, i) => `<path d="${d}" stroke-width="${1.7 + i * .31}" opacity="${.34 + i * .073}" />`).join("")}
      </g>
    </svg>`, { headers: { "Content-Type": "image/svg+xml" } });
}

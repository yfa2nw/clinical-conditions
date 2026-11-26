// Markup helpers for the textbook chapters in tools/textbook/<system>/. The builder numbers figures and tables and fills in citations.
export const fig = (key, svg, caption, cls = "") => `<figure class="tb-figure ${cls}" data-fig="${key}">${svg}<figcaption><b class="tb-no">{f:${key}}</b> ${caption}</figcaption></figure>`;
export const table = (key, caption, head, rows) => `<figure class="tb-table" data-table="${key}"><figcaption><b class="tb-no">{t:${key}}</b> <strong>${caption}</strong></figcaption><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th>${first}</th>${rest.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></figure>`;
const KINDS = { mechanism: "Mechanism", practice: "In practice", differ: "" };
export const box = (kind, title, html) => `<aside class="tb-box is-${kind}">${KINDS[kind] ? `<p class="tb-box-kind">${KINDS[kind]}</p>` : ""}<h5>${title}</h5>${html}</aside>`;
export const term = (name, meaning) => `<aside class="tb-term"><b>${name}</b>${meaning}</aside>`;
// The nth diagram on the chapter's page (from 0); `relabel` renames its marker letters so each figure starts at A
export const pageDiagram = (index, { relabel = {} } = {}) => `<!--diagram:${JSON.stringify({ index, relabel })}-->`;

// A flowchart laid out on a grid, for the diagnosis sections. Kinds: start (dark), test (outlined), treat (filled),
// end (amber), note (plain italic text), and the default (a decision or step). A node with `align: "left"` lists its lines.
//   flow("gerd", { cols: [144, 220, 156], nodes: [{ id, c, r, lines, kind, align }], edges: [[from, to, label]] })
// An edge runs straight down a column or across a row; otherwise it leaves the side of its source and turns down into its target.
export function flow(id, { cols, gap = 52, rowGap = 30, nodes, edges, label = "Flowchart" }) {
    const esc = (s) => String(s).replace(/&(?![#\w]+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const height = (n) => (n.kind === "note" ? 14 * n.lines.length : 18 + 15 * n.lines.length);
    const rows = Math.max(...nodes.map((n) => n.r)) + 1;
    const rowH = [...Array(rows)].map((_, r) => Math.max(0, ...nodes.filter((n) => n.r === r).map(height)));
    const rowTop = rowH.map((_, r) => rowH.slice(0, r).reduce((a, h) => a + h + rowGap, 4));
    const colLeft = cols.map((_, c) => cols.slice(0, c).reduce((a, w) => a + w + gap, 4));
    const box = Object.fromEntries(nodes.map((n) => {
        const h = height(n), w = n.span ? cols.slice(n.c, n.c + n.span).reduce((a, x) => a + x + gap, -gap) : cols[n.c];
        const x = colLeft[n.c], y = rowTop[n.r] + (rowH[n.r] - h) / 2;
        return [n.id, { ...n, x, y, w, h, cx: x + w / 2, cy: y + h / 2 }];
    }));
    const draw = (n) => {
        if (n.kind === "note") return `<g class="tb-node is-note">${n.lines.map((l, i) => `<text x="${n.cx}" y="${n.y + 11 + i * 14}" text-anchor="middle">${esc(l)}</text>`).join("")}</g>`;
        const left = n.align === "left";
        const text = n.lines.map((l, i) => `<text class="${i ? "is-sub" : ""}" x="${left ? n.x + 10 : n.cx}" y="${n.y + 21 + i * 15}" text-anchor="${left ? "start" : "middle"}">${esc(l)}</text>`).join("");
        return `<g class="tb-node ${n.kind ? `is-${n.kind}` : ""}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8"/>${text}</g>`;
    };
    const arrow = ([from, to, label]) => {
        const a = box[from] || die(from), b = box[to] || die(to);
        let d, lx, ly, anchor = "start";
        if (Math.abs(a.cx - b.cx) < 1) {
            const down = b.y > a.y;
            d = `M${a.cx} ${down ? a.y + a.h : a.y}V${down ? b.y : b.y + b.h}`;
            lx = a.cx + 8; ly = (down ? a.y + a.h + b.y : a.y + b.y + b.h) / 2 + 4;
        } else if (a.r === b.r) {
            const right = b.x > a.x;
            const y = Math.max(a.y, b.y) + Math.min(a.h, b.h) / 2;
            d = `M${right ? a.x + a.w : a.x} ${y}H${right ? b.x : b.x + b.w}`;
            lx = ((right ? a.x + a.w : a.x) + (right ? b.x : b.x + b.w)) / 2; ly = y - 7; anchor = "middle";
        } else {
            const right = b.cx > a.cx, sx = right ? a.x + a.w : a.x;
            d = `M${sx} ${a.cy}H${b.cx}V${b.y}`;
            lx = (sx + b.cx) / 2; ly = a.cy - 7; anchor = "middle";
        }
        return `<path class="tb-arrow" d="${d}" marker-end="url(#${id}-tip)"/>${label ? `<text class="tb-edge" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(label)}</text>` : ""}`;
    };
    const die = (name) => { throw new Error(`flow ${id}: no node ${name}`); };
    const width = colLeft[cols.length - 1] + cols[cols.length - 1] + 4;
    const total = rowTop[rows - 1] + rowH[rows - 1] + 4;
    return `<svg viewBox="0 0 ${width} ${total}" role="img" aria-label="${esc(label)}"><defs><marker id="${id}-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="tb-tip" d="M0 0L10 5L0 10Z"/></marker></defs>${edges.map(arrow).join("")}${Object.values(box).map(draw).join("")}</svg>`;
}

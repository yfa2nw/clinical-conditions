// Markup helpers for the textbook chapters in tools/textbook/<system>/. The builder numbers figures and tables and fills in citations.
export const fig = (key, svg, caption, cls = "") => `<figure class="tb-figure ${cls}" data-fig="${key}">${svg}<figcaption><b class="tb-no">{f:${key}}</b> ${caption}</figcaption></figure>`;
export const table = (key, caption, head, rows) => `<figure class="tb-table" data-table="${key}"><figcaption><b class="tb-no">{t:${key}}</b> <strong>${caption}</strong></figcaption><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th>${first}</th>${rest.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></figure>`;
const KINDS = { mechanism: "Mechanism", practice: "In practice", differ: "" };
export const box = (kind, title, html) => `<aside class="tb-box is-${kind}">${KINDS[kind] ? `<p class="tb-box-kind">${KINDS[kind]}</p>` : ""}<h5>${title}</h5>${html}</aside>`;
export const term = (name, meaning) => `<aside class="tb-term"><b>${name}</b>${meaning}</aside>`;
// The nth diagram on the chapter's page (from 0); `relabel` renames its marker letters so each figure starts at A
export const pageDiagram = (index, { relabel = {} } = {}) => `<!--diagram:${JSON.stringify({ index, relabel })}-->`;

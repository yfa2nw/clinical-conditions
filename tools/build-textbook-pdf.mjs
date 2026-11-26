// Builds an organ system's textbook PDF from the chapters in tools/textbook/<system>/, in sidebar order.
// Run from the project root only when the site owner asks: node tools/build-textbook-pdf.mjs [gi]
// A chapter is tools/textbook/<system>/<page id>.mjs; its diagrams and references come from its page.
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { printPdf } from "./print-pdf.mjs";

const SYSTEMS = {
    gi: { name: "Gastrointestinal", accent: "#0f766e", soft: "#e8f4f1", cover: { deep: "#041d1a", glow: "rgba(20, 184, 166, 0.55)", glow2: "rgba(245, 158, 11, 0.28)", art: "#9ff0de", hot: "#f5a524" } },
};
const SYSTEM = process.argv[2] || "gi";
if (!SYSTEMS[SYSTEM]) throw new Error(`Unknown organ system: ${SYSTEM}`);
const { name: NAME, accent: ACCENT, soft: SOFT, cover: COVER } = SYSTEMS[SYSTEM];
const OUTPUT = `${SYSTEM}/${SYSTEM}-textbook.pdf`;
const load = (file) => import(pathToFileURL(file).href);
const intro = await load(`tools/textbook/${SYSTEM}/intro.mjs`);
const die = (message) => { throw new Error(message); };
const plain = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/* ---------- Parts and chapters, in sidebar order ---------- */
const clinical = readFileSync(`${SYSTEM}/index.html`, "utf8");
const physiology = readFileSync(`${SYSTEM}/physiology.html`, "utf8");
const groupsOf = (source) => source.slice(0, source.indexOf("<article")).split('<p class="group-label"').slice(1)
    .map((chunk) => ({ name: chunk.match(/>([^<]+)</)[1].replaceAll("&amp;", "&"), ids: [...chunk.matchAll(/data-condition="([^"]+)"/g)].map((m) => m[1]), source }));
const physiologyIds = groupsOf(physiology).flatMap((group) => group.ids);
const isPharm = (id) => id.startsWith(`${SYSTEM}-pharm`);
const planned = [
    { name: "Physiology", ids: physiologyIds.filter((id) => !isPharm(id)), source: physiology },
    ...groupsOf(clinical),
    { name: "Pharmacology", ids: physiologyIds.filter(isPharm), source: physiology },
];
const plannedCount = planned.reduce((sum, part) => sum + part.ids.length, 0);
const articleOf = (source, id) => {
    const at = source.search(new RegExp(`<article class="condition-content[^>]*id="${id}"`));
    if (at < 0) die(`No page ${id}`);
    const next = source.indexOf('<article class="condition-content', at + 10);
    return source.slice(at, next < 0 ? undefined : next);
};
const parts = [];
let chapterNumber = 0;
for (const part of planned) {
    const list = [];
    for (const id of part.ids) {
        const file = `tools/textbook/${SYSTEM}/${id}.mjs`;
        if (!existsSync(file)) continue;
        chapterNumber += 1;
        list.push({ id, number: chapterNumber, part: part.name, partNumber: parts.length + 1, page: articleOf(part.source, id), ...(await load(file)) });
    }
    if (list.length) parts.push({ name: part.name, number: parts.length + 1, chapters: list });
}
const chapters = parts.flatMap((part) => part.chapters);
if (!chapters.length) die("No chapters");
const pilot = chapters.length < plannedCount;

/* ---------- Diagrams, with the site's own styles in the light theme ---------- */
function topLevelRules(css) {
    const rules = [], source = css.replace(/\/\*[\s\S]*?\*\//g, "");
    let depth = 0, start = 0;
    for (let i = 0; i < source.length; i += 1) {
        if (source[i] === "{") depth += 1;
        if (source[i] === "}") {
            depth -= 1;
            if (depth === 0) { rules.push(source.slice(start, i + 1).trim()); start = i + 1; }
        }
    }
    return rules;
}
function diagramStyles(svgs) {
    const classes = new Set(svgs.flatMap((svg) => [...svg.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/))));
    const uses = (selector) => [...selector.matchAll(/\.([\w-]+)/g)].some((m) => classes.has(m[1]));
    return ["shared/style.css", `${SYSTEM}/style.css`].flatMap((file) => topLevelRules(readFileSync(file, "utf8"))).flatMap((rule) => {
        const brace = rule.indexOf("{"), selector = rule.slice(0, brace).trim();
        if (selector.startsWith("@")) return [];
        if (selector === ":root") return [rule];
        const kept = selector.split(",").map((s) => s.trim()).filter((s) => uses(s) && !s.includes(":hover"));
        return kept.length ? [`${kept.join(", ")} ${rule.slice(brace)}`] : [];
    }).join("\n");
}
const pageSvgs = (page) => page.replace(/<dialog[\s\S]*?<\/dialog>/g, "").replace(/<figure class="lesion-map[\s\S]*?<\/figure>/g, "").match(/<svg\b[\s\S]*?<\/svg>/g) || [];

/* ---------- References, numbered through the book in order of first citation ---------- */
const references = [];
const refKey = (html) => html.match(/(PMC\d+|NBK\d+)/)?.[1] || html.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)?.[1] || plain(html);
const pageRefs = (page) => new Map([...(page.match(/<section class="references"[\s\S]*?<\/section>/)?.[0] || "").matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => [refKey(m[1]), m[1]]));
function cite(chapter, keys, refs) {
    const numbers = keys.map((key) => {
        const source = chapter.sources[key] || die(`${chapter.id}: no source ${key}`);
        const html = refs.get(source) || (source.includes(" ") ? source : die(`${chapter.id}: ${source} is not on the page`));
        const id = refKey(html);
        if (!references.some((r) => r.id === id)) references.push({ id, html });
        return references.findIndex((r) => r.id === id) + 1;
    });
    return `<sup class="cite">${[...new Set(numbers)].sort((a, b) => a - b).map((n) => `<a href="#ref-${n}">${n}</a>`).join(",")}</sup>`;
}

/* ---------- Chapters ---------- */
const usedSvgs = [];
function buildChapter(chapter) {
    const refs = pageRefs(chapter.page), svgs = pageSvgs(chapter.page);
    const keys = { f: [...chapter.body.matchAll(/data-fig="([^"]+)"/g)].map((m) => m[1]), t: [...chapter.body.matchAll(/data-table="([^"]+)"/g)].map((m) => m[1]) };
    const mentioned = new Set();
    const place = (kind, key) => keys[kind].indexOf(key) + 1 || die(`${chapter.id}: no {${kind}:${key}}`);
    const fill = (html) => html
        .replace(/<!--diagram:(.*?)-->/g, (m, json) => {
            const { index, relabel } = JSON.parse(json);
            return (svgs[index] || die(`${chapter.id}: no diagram ${index}`))
                .replace(/(<g class="site-marker">[\s\S]*?<text[^>]*>)([A-Z0-9]+)(<\/text>)/g, (all, a, label, b) => `${a}${relabel[label] || label}${b}`);
        })
        .replace(/<b class="tb-no">\{([ft]):(\w+)\}<\/b>/g, (m, kind, key) => `<b class="tb-no">${kind === "f" ? "Figure" : "Table"} ${chapter.number}.${place(kind, key)}</b>`)
        .replace(/data-(fig|table)="(\w+)"/g, (m, kind, key) => `id="${chapter.id}-${kind}-${key}"`)
        .replace(/\{([ft]):(\w+)\}/g, (m, kind, key) => {
            mentioned.add(kind + key);
            return `<a class="xref" href="#${chapter.id}-${kind === "f" ? "fig" : "table"}-${key}">${kind === "f" ? "Figure" : "Table"}&nbsp;${chapter.number}.${place(kind, key)}</a>`;
        })
        .replace(/\[\[([\w,]+)\]\]/g, (m, list) => cite(chapter, list.split(","), refs));
    const opening = fill(chapter.opening);
    chapter.sections = [];
    const body = fill(chapter.body).replace(/<h3 id="([\w-]+)">([\s\S]*?)<\/h3>/g, (m, id, heading) => {
        const section = { id: `${chapter.id}-${id}`, number: `${chapter.number}.${chapter.sections.length + 1}`, heading };
        chapter.sections.push(section);
        section.key = id;
        return `<h3 id="${section.id}"><span>${section.number}</span>${heading}</h3>`;
    });
    usedSvgs.push(...(body.match(/<svg[\s\S]*?<\/svg>/g) || []));
    // An equation links to the section that uses it, so its symbol (or the word in `mention`) must appear there
    const parts = body.split(/<h3 id="/).slice(1);
    for (const e of chapter.equations || []) {
        const text = parts.find((part) => part.startsWith(`${chapter.id}-${e.at}"`)) || die(`${chapter.id}: equation ${e.name} links to no section ${e.at}`);
        const word = e.mention || e.math[0];
        if (!plain(text.replace(/<svg[\s\S]*?<\/svg>/g, "")).includes(word)) die(`${chapter.id}: equation ${e.name} links to section ${e.at}, which never mentions ${word}`);
    }
    for (const key of [...keys.f.map((k) => `f${k}`), ...keys.t.map((k) => `t${k}`)]) if (!mentioned.has(key)) console.warn(`  ${chapter.id}: ${key} is never mentioned in the text`);
    for (const key of Object.keys(chapter.sources)) if (!new RegExp(`\\[\\[[\\w,]*\\b${key}\\b`).test(chapter.opening + chapter.body)) console.warn(`  ${chapter.id}: source ${key} is never cited`);
    chapter.counts = `${keys.f.length} figures, ${keys.t.length} tables, ${plain((chapter.opening + chapter.body).replace(/<svg[\s\S]*?<\/svg>|<!--[\s\S]*?-->|\[\[.*?\]\]/g, "").replace(/</g, " <")).split(" ").length} words`;
    return `<article class="chapter" id="ch-${chapter.id}" style="page: ch${chapter.number}">
<header class="chapter-head"><p class="chapter-part">Part ${chapter.partNumber} · ${chapter.part}</p><p class="chapter-number">${chapter.number}</p><h2>${chapter.title}</h2><p class="chapter-blurb">${chapter.blurb}</p></header>
<div class="chapter-open"><section class="objectives"><h4>Objectives</h4><ol>${chapter.objectives.map((o) => `<li>${o}</li>`).join("")}</ol></section><section class="outline"><h4>In this chapter</h4><ol>${chapter.sections.map((s) => `<li><a href="#${s.id}"><span>${s.number}</span>${s.heading}</a></li>`).join("")}</ol></section></div>
<div class="opening">${opening}</div>${body}
<div class="closing"><section class="summary"><h4>Summary</h4><ul>${chapter.summary.map((s) => `<li>${s}</li>`).join("")}</ul></section>
<section class="connections"><h4>Connections</h4><dl>${chapter.connections.map(([name, text]) => {
    const other = chapters.find((c) => c.title.toLowerCase() === name.toLowerCase());
    return `<div><dt>${name}${other ? ` <a class="xref" href="#ch-${other.id}">Chapter&nbsp;${other.number}</a>` : ""}</dt><dd>${text}</dd></div>`;
}).join("")}</dl></section></div></article>`;
}
const chapterHtml = chapters.map(buildChapter).join("\n");

/* ---------- Abbreviations: the site's tooltip meanings, for those the book uses ---------- */
const equationText = chapters.flatMap((c) => c.equations || []).map((e) => `${e.math.flat().join(" ")} ${e.use}`).join(" ");
const bookText = ` ${chapterHtml.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<sup class="cite">[\s\S]*?<\/sup>/g, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ")} ${equationText} `;
const isAbbreviation = (t) => /[A-Z].*[A-Z0-9]|^[a-z]+[A-Z]/.test(t) && !/ [a-z]/.test(t);
const tooltips = (source) => [...source.matchAll(/<abbr [^>]*data-definition="([^"]*)"[^>]*>([^<]+)<\/abbr>/g)].map((m) => [m[2], m[1]]).filter(([t]) => isAbbreviation(t));
const meanings = new Map();
for (const [term, meaning] of tooltips(clinical + physiology)) {
    if (!meanings.has(term)) meanings.set(term, new Map());
    meanings.get(term).set(meaning, (meanings.get(term).get(meaning) || 0) + 1);
}
// Roman numerals (types II–IV) are not abbreviations, and TGF inside TGF-β is not a use of TGF
const used = (t) => !/^[IVX]+$/.test(t) && new RegExp(`(?<![\\w+−-])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}s?(?![\\w+−]|-[\\wβ])`).test(bookText);
const abbreviations = new Map();
for (const [term, list] of meanings) if (used(term)) abbreviations.set(term, [...list].sort((a, b) => b[1] - a[1])[0][0]);
for (const chapter of chapters) {
    for (const [term, meaning] of tooltips(chapter.page)) if (abbreviations.has(term)) abbreviations.set(term, meaning);
    for (const [term, meaning] of Object.entries(chapter.terms || {})) if (used(term)) abbreviations.set(term, meaning);
}
for (const term of [...abbreviations.keys()]) if (term.endsWith("s") && abbreviations.has(term.slice(0, -1))) abbreviations.delete(term);
const unknown = [...new Set(bookText.match(/(?<![\w-])[A-Z][A-Za-z]*[A-Z][A-Za-z0-9-]*/g) || [])].filter((t) => !/^[IVX]+$/.test(t) && !chapters.some((c) => c.names?.includes(t)) && ![...abbreviations.keys()].some((a) => t === a || t === `${a}s` || `${t}s` === a || a.includes(t)));
if (unknown.length) console.warn(`  Not in the abbreviation list: ${unknown.join(", ")}`);

/* ---------- Equations ---------- */
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const mtext = (s) => `<mtext>${escapeText(s)}</mtext>`;
const equationHtml = chapters.filter((c) => c.equations?.length).map((c) => `<section class="eq-group"><h3>Chapter ${c.number} · ${c.title}</h3>${c.equations.map((e) => {
    const [left, fraction, right] = e.math;
    const where = c.sections.find((s) => s.id === `${c.id}-${e.at}`) || die(`${c.id}: no section ${e.at}`);
    return `<div class="eq"><h4>${e.name}<a href="#${where.id}">Section ${where.number}</a></h4><div><math><mrow>${mtext(left)}<mspace width="0.25em"/><mo>=</mo><mspace width="0.25em"/>${fraction ? `<mfrac>${mtext(fraction[0])}${mtext(fraction[1])}</mfrac>` : ""}${right ? `<mspace width="0.3em"/>${mtext(right)}` : ""}</mrow></math></div><p>${escapeText(e.use)}</p></div>`;
}).join("")}</section>`).join("");

/* ---------- Cover ---------- */
const landing = readFileSync("index.html", "utf8");
const panel = landing.indexOf(`<article class="world is-${SYSTEM}">`);
const art = landing.slice(landing.indexOf("<svg", panel), landing.indexOf("</svg>", panel) + 6)
    .replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"').replace(/<text class="art-label[^"]*"[\s\S]*?<\/text>/g, "").replace(/<path class="gi-bolus[^"]*"[^>]*\/>/g, "")
    .replace(/(<path class="gi-tube is-stomach"[^>]*\/>)/, '$1<circle class="cover-hot" cx="143" cy="118" r="11"/>');
const updated = new Date().toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
const back = [["abbreviations", "Abbreviations"], ["equations", "Equation sheet"], ["references", "References"]];
const cssText = (s) => plain(s).replace(/["\\]/g, "'");

const STYLES = `
    @page { size: A4; margin: 20mm 16mm 18mm; @bottom-right { content: counter(page); font: 600 8pt "Segoe UI", sans-serif; color: #5b6470; } }
    @page cover { margin: 0; @bottom-right { content: none; } }
    ${chapters.map((c) => `@page ch${c.number} { @top-left { content: "${NAME} · ${cssText(c.part)}"; font: 7.5pt "Segoe UI", sans-serif; color: #5b6470; } @top-right { content: "${c.number}  ${cssText(c.title)}"; font: 600 7.5pt "Segoe UI", sans-serif; color: ${ACCENT}; } }`).join("\n")}
    :root { --accent: ${ACCENT}; --soft: ${SOFT}; --muted: #5b6470; --c-deep: ${COVER.deep}; --c-glow: ${COVER.glow}; --c-glow2: ${COVER.glow2}; --c-art: ${COVER.art}; --c-hot: ${COVER.hot}; --sans: "Segoe UI", system-ui, sans-serif; --serif: Georgia, "Times New Roman", serif; }
    * { box-sizing: border-box; }
    html { background: #fff; }
    body { margin: 0; color: #1a1f24; background: #fff; font: 9.9pt/1.5 var(--serif); }
    a { color: inherit; text-decoration: none; }

    .cover { page: cover; position: relative; width: 210mm; height: 296.8mm; overflow: hidden; color: #fff; background: radial-gradient(75% 50% at 80% 52%, var(--c-glow) 0%, transparent 64%), radial-gradient(60% 40% at 4% 98%, var(--c-glow2) 0%, transparent 65%), linear-gradient(170deg, var(--c-deep) 0%, #000 140%); }
    .cover-art { position: absolute; left: -20mm; top: 128mm; width: 250mm; transform: rotate(-8deg); filter: drop-shadow(0 0 4mm var(--c-glow)); }
    .cover-art svg { display: block; width: 100%; height: auto; overflow: visible; }
    .cover-art .gi-mouth, .cover-art .gi-tube { fill: none; stroke: var(--c-art); stroke-linecap: round; stroke-width: 13; }
    .cover-art .gi-mouth { stroke-width: 5; }
    .cover-art .gi-tube.is-stomach { stroke-width: 28; }
    .cover-art .gi-tube.is-colon { stroke-dasharray: 22 4; stroke-linecap: butt; stroke-width: 24; }
    .cover-art .cover-hot { fill: var(--c-hot); filter: drop-shadow(0 0 3mm var(--c-hot)); }
    .cover-top { position: absolute; top: 16mm; left: 18mm; right: 18mm; display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 3.5mm; border-bottom: 0.6pt solid rgba(255, 255, 255, 0.5); }
    .cover-top p { margin: 0; font: 400 18pt/1 var(--serif); }
    .cover-top em { color: var(--c-art); }
    .cover-top span { color: var(--c-art); font: 600 8pt var(--sans); letter-spacing: 0.16em; text-transform: uppercase; }
    .cover-title { position: absolute; top: 42mm; left: 18mm; right: 18mm; }
    .cover-title h1 { margin: 0 0 7mm; font: 400 56pt/0.98 var(--serif); letter-spacing: -0.03em; }
    .cover-title p { margin: 0; width: 112mm; color: rgba(255, 255, 255, 0.88); font: italic 13pt/1.45 var(--serif); }
    .cover-foot { position: absolute; left: 18mm; right: 18mm; bottom: 15mm; }
    .cover-foot h2 { margin: 0 0 2.5mm; color: var(--c-hot); font: 700 8pt var(--sans); letter-spacing: 0.18em; text-transform: uppercase; }
    .cover-foot ul { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1mm 5mm; margin: 0 0 6mm; padding: 0; list-style: none; font: 8.6pt/1.35 var(--sans); }
    .cover-foot ul.is-pilot { display: block; font-size: 10.5pt; }
    .cover-foot p { display: flex; justify-content: space-between; margin: 0; padding-top: 3mm; border-top: 0.4pt solid rgba(255, 255, 255, 0.35); color: rgba(255, 255, 255, 0.72); font: 7.5pt var(--sans); }

    .sheet { break-before: page; }
    .sheet-head { margin: 0 0 6mm; padding-bottom: 3mm; border-bottom: 0.8pt solid #1a1f24; font: 400 30pt/1 var(--serif); letter-spacing: -0.02em; }
    .pn { color: var(--muted); font: 600 8.5pt var(--sans); }
    .toc-row { display: flex; align-items: baseline; gap: 3mm; }
    .toc-row a { flex: 1; display: flex; align-items: baseline; gap: 3mm; }
    .toc-row a::after { content: ""; flex: 1; border-bottom: 0.7pt dotted #b6bec6; }
    .toc-plain { font: 10pt/1.9 var(--sans); }
    .toc-part { margin: 6mm 0 0; }
    .toc-part h3 { margin: 0 0 1.5mm; color: var(--accent); font: 700 8pt var(--sans); letter-spacing: 0.14em; text-transform: uppercase; break-after: avoid; }
    .toc-chapter { font: 13pt/1.5 var(--serif); break-after: avoid; }
    .toc-chapter b { flex: 0 0 7mm; color: var(--accent); font-weight: 400; }
    .toc-sections { margin: 0.5mm 0 2mm 10mm; color: #333b44; font: 8.8pt/1.75 var(--sans); }
    .toc-sections a span { flex: 0 0 7mm; color: var(--muted); }

    .intro { font-size: 9.3pt; line-height: 1.44; }
    .intro .sheet-head { margin-bottom: 4.5mm; }
    .intro .lead { margin: 0 0 3mm; color: var(--accent); font: italic 12pt/1.42 var(--serif); text-align: left; }
    .intro p { margin: 0 0 2.4mm; text-align: justify; }
    .intro h3 { margin: 4.5mm 0 2mm; color: var(--accent); font: 700 11pt var(--sans); }
    .intro-parts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2mm 8mm; margin: 0 0 4mm; padding: 3mm 4mm; border-radius: 2mm; background: var(--soft); font: 8.2pt/1.35 var(--sans); }
    .intro-parts span { display: flex; justify-content: space-between; gap: 2mm; }
    .intro-parts b { color: var(--accent); }
    .intro-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 9mm; }
    .intro h4 { margin: 0 0 1.5mm; color: var(--muted); font: 700 8pt var(--sans); letter-spacing: 0.1em; text-transform: uppercase; }
    .intro dl { margin: 0; font: 8.5pt/1.38 var(--sans); }
    .intro dl div { margin-bottom: 1.5mm; }
    .intro dt { font-weight: 700; }
    .intro dd { margin: 0; color: #333b44; }

    .chapter { padding-right: 50mm; break-before: page; }
    .chapter-head { position: relative; margin: 0 -50mm 5mm 0; padding: 7mm 8mm 7mm 36mm; border-radius: 3mm; color: #fff; background: radial-gradient(80% 140% at 92% 10%, var(--c-glow) 0%, transparent 70%), var(--c-deep); }
    .chapter .chapter-number { position: absolute; left: 10mm; top: 50%; margin: 0; transform: translateY(-50%); color: var(--c-art); font: 400 58pt/1 var(--serif); }
    .chapter .chapter-part { margin: 0 0 2mm; color: var(--c-hot); font: 700 7.8pt var(--sans); letter-spacing: 0.15em; text-transform: uppercase; }
    .chapter-head h2 { margin: 0 0 2mm; font: 400 26pt/1.1 var(--serif); letter-spacing: -0.015em; }
    .chapter .chapter-blurb { margin: 0; color: rgba(255, 255, 255, 0.86); font: italic 10.5pt/1.4 var(--serif); text-align: left; }
    .chapter-open { display: grid; grid-template-columns: 112mm 58mm; gap: 8mm; margin: 0 -50mm 5mm 0; font: 8.7pt/1.42 var(--sans); }
    .chapter-open h4, .summary h4, .connections h4 { margin: 0 0 1.5mm; color: var(--accent); font: 700 8pt var(--sans); letter-spacing: 0.12em; text-transform: uppercase; }
    .chapter-open ol { margin: 0; padding-left: 4.5mm; }
    .chapter .chapter-open li { margin-bottom: 0.9mm; }
    .chapter-open .outline ol { padding: 0; list-style: none; }
    .outline a { display: flex; }
    .outline span { flex: 0 0 8mm; color: var(--accent); font-weight: 700; }
    .opening > p:first-child::first-letter { float: left; margin: 1.2mm 1.5mm 0 0; color: var(--accent); font: 400 35pt/0.8 var(--serif); }
    .chapter p { margin: 0 0 2.4mm; text-align: justify; hyphens: auto; orphans: 2; widows: 2; }
    .chapter ul { margin: 0 0 2.4mm; padding-left: 4.5mm; }
    .chapter li { margin-bottom: 1mm; }
    .chapter li:has(> .num:first-child) { margin-left: -4.5mm; list-style: none; }
    .chapter h3 { clear: both; margin: 7mm 0 2.5mm; padding-top: 2mm; border-top: 1.2pt solid var(--accent); color: #10302c; font: 600 15pt/1.2 var(--sans); break-after: avoid; }
    .chapter h3 span { margin-right: 3mm; color: var(--accent); }
    .chapter > h4 { margin: 4mm 0 1.2mm; color: var(--accent); font: 700 10.5pt var(--sans); break-after: avoid; }
    .num { display: inline-block; width: 4.6mm; height: 4.6mm; margin-right: 1.6mm; border-radius: 50%; color: #fff; background: var(--accent); font: 700 7.6pt/4.5mm var(--sans); text-align: center; vertical-align: 0.2mm; }
    .cite { margin-left: 0.3mm; color: var(--accent); font: 600 6.6pt/0 var(--sans); vertical-align: super; }
    .xref { color: var(--accent); font: 600 0.9em var(--sans); white-space: nowrap; }
    .tb-term { float: right; clear: right; width: 43mm; margin: 0.6mm -50mm 3mm 0; padding-left: 3mm; border-left: 1pt solid var(--accent); color: #333b44; font: 7.8pt/1.38 var(--sans); break-inside: avoid; }
    .tb-term b { display: block; color: var(--accent); }
    .tb-figure { display: grid; grid-template-columns: 122mm 50mm; gap: 6mm; align-items: center; clear: both; margin: 4mm -50mm 4.5mm 0; padding: 3mm 0; border-top: 0.5pt solid #cfd6dc; border-bottom: 0.5pt solid #cfd6dc; break-inside: avoid; }
    .tb-figure svg { display: block; width: 104mm; height: auto; max-height: 60mm; margin: 0 auto; overflow: visible; }
    .tb-figure.is-wide svg { width: 122mm; max-height: 84mm; }
    .tb-figure svg text { font-family: var(--sans); }
    .tb-figure figcaption { color: #333b44; font: 8pt/1.42 var(--sans); }
    .tb-no { color: var(--accent); font: 700 8.4pt var(--sans); }
    .tb-figure .tb-no { display: block; }
    .tb-table { clear: both; margin: 4mm -50mm 4.5mm 0; break-inside: avoid; }
    .tb-table figcaption { margin-bottom: 1.5mm; font: 8.6pt/1.3 var(--sans); }
    .tb-table .tb-no { margin-right: 2mm; }
    .tb-table table { width: 100%; border-collapse: collapse; border-bottom: 1pt solid var(--accent); font: 8.3pt/1.36 var(--sans); }
    .tb-table th, .tb-table td { padding: 1.5mm 2.5mm; text-align: left; vertical-align: top; }
    .tb-table thead th { color: #fff; background: var(--accent); font-weight: 600; }
    .tb-table tbody th { width: 40mm; font-weight: 700; }
    .tb-table tbody tr:nth-child(odd) { background: var(--soft); }
    .tb-box { clear: both; margin: 4mm 0; padding: 3mm 4.5mm 1.2mm; border-left: 2.2pt solid var(--accent); border-radius: 0 2mm 2mm 0; background: var(--soft); font: 8.8pt/1.45 var(--sans); break-inside: avoid; }
    .chapter .tb-box p { text-align: left; hyphens: manual; }
    .chapter .tb-box-kind { margin: 0 0 0.5mm; color: var(--accent); font: 700 7pt var(--sans); letter-spacing: 0.12em; text-transform: uppercase; }
    .tb-box h5 { margin: 0 0 1.2mm; font: 700 10pt var(--sans); }
    .tb-box.is-practice { border-color: #c27803; background: #fdf5e6; }
    .chapter .is-practice .tb-box-kind { color: #8a5503; }
    .tb-box.is-differ { border-color: #5b6470; background: #f1f3f5; }
    .closing { display: grid; grid-template-columns: 122mm 44mm; gap: 6mm; align-items: start; clear: both; margin: 6mm -50mm 0 0; }
    .summary li, .connections dl div { break-inside: avoid; }
    .summary { padding: 4mm 5mm 2mm; border-radius: 2.5mm; background: var(--soft); font: 8.8pt/1.42 var(--sans); }
    .summary ul { margin: 0; padding-left: 4.5mm; }
    .connections { padding-top: 4mm; font: 7.8pt/1.38 var(--sans); }
    .connections dl { margin: 0; }
    .connections dl div { margin-bottom: 2.2mm; padding-left: 3mm; border-left: 1pt solid var(--accent); }
    .connections dt { font-weight: 700; }
    .connections dt .xref { display: block; font-size: 7.4pt; }
    .connections dd { margin: 0; color: #333b44; }

    .tb-axis { fill: none; stroke: #cfd6dc; stroke-width: 1; }
    .tb-band { fill: #f1f6f5; }
    .tb-line { fill: none; stroke: var(--accent); stroke-width: 2.4; stroke-linejoin: round; }
    .tb-line.is-acid { stroke: #d97706; }
    .tb-head { fill: #1a1f24; font-size: 12.5px; font-weight: 700; }
    .tb-node rect { fill: #fff; stroke: #8b96a1; stroke-width: 1.3; }
    .tb-node text { fill: #1a1f24; font-size: 12.5px; font-weight: 700; }
    .tb-node text.is-sub { font-size: 11.5px; font-weight: 400; }
    .tb-node.is-start rect { fill: #10302c; stroke: #10302c; }
    .tb-node.is-start text { fill: #fff; }
    .tb-node.is-test rect { stroke: var(--accent); stroke-width: 2.4; }
    .tb-node.is-treat rect { fill: #d9eee9; stroke: #d9eee9; }
    .tb-node.is-end rect { fill: #fdf0d8; stroke: #c27803; }
    .tb-arrow { fill: none; stroke: #5b6470; stroke-width: 1.5; }
    .tb-tip { fill: #5b6470; }
    .tb-edge { fill: #5b6470; font-size: 11px; font-style: italic; }
    .tb-node.is-note text { fill: #5b6470; font-size: 11px; font-style: italic; font-weight: 400; }

    .abbr { columns: 3; column-gap: 7mm; }
    .abbr p { margin: 0 0 1.2mm; font: 8.2pt/1.36 var(--sans); break-inside: avoid; }
    .abbr b { margin-right: 1.5mm; color: var(--accent); }
    .eq-group { margin-bottom: 6mm; }
    .eq-group h3 { margin: 0 0 3mm; color: var(--accent); font: 700 10pt var(--sans); }
    .eq { display: grid; grid-template-columns: 38mm 76mm 1fr; gap: 5mm; align-items: center; padding: 3.5mm; break-inside: avoid; }
    .eq:nth-of-type(odd) { border-radius: 2mm; background: var(--soft); }
    .eq h4 { margin: 0; font: 700 9pt/1.3 var(--sans); }
    .eq h4 a { display: block; color: var(--accent); font: 600 7.4pt var(--sans); }
    .eq math { font-size: 11pt; }
    .eq p { margin: 0; font: 8.3pt/1.4 var(--sans); }
    .refs { columns: 2; column-gap: 8mm; margin: 0; padding: 0; list-style: none; }
    .refs li { display: flex; gap: 2.5mm; margin-bottom: 1.8mm; font: 7.9pt/1.38 var(--sans); break-inside: avoid; }
    .refs b { flex: 0 0 5mm; color: var(--accent); text-align: right; }
    .refs a { color: var(--accent); }`;

/* ---------- Document; page numbers are filled in on the second printing ---------- */
const render = (pageOf) => {
    const row = (id, label, cls = "") => `<div class="toc-row ${cls}"><a href="#${id}">${label}</a><span class="pn">${pageOf[id] || ""}</span></div>`;
    return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${NAME} Textbook</title><style>${diagramStyles(usedSvgs)}${STYLES}</style></head><body>
<section class="cover"><div class="cover-art">${art}</div><div class="cover-top"><p>Clinical <em>Conditions</em></p><span>${pilot ? "Textbook · Pilot edition" : "Textbook"}</span></div>
<div class="cover-title"><h1>${intro.coverTitle}</h1><p>${intro.coverDeck}</p></div>
<div class="cover-foot"><h2>In this edition</h2><ul${pilot ? ' class="is-pilot"' : ""}>${pilot ? parts.map((p) => `<li>${p.name}: ${p.chapters.length} of ${planned.find((q) => q.name === p.name).ids.length} chapters</li>`).join("") : parts.map((p) => `<li>${p.name}</li>`).join("")}</ul><p><span>For educational use only. This is a study aid, not a clinical reference.</span><span>Last updated ${updated}</span></p></div></section>
<nav class="sheet" id="contents"><h1 class="sheet-head">Contents</h1>${row("introduction", "Introduction", "toc-plain")}
${parts.map((p) => `<section class="toc-part"><h3>Part ${p.number} · ${p.name}</h3>${p.chapters.map((c) => `${row(`ch-${c.id}`, `<b>${c.number}</b>${c.title}`, "toc-chapter")}<div class="toc-sections">${c.sections.map((s) => row(s.id, `<span>${s.number}</span>${s.heading}`)).join("")}</div>`).join("")}</section>`).join("")}
<section class="toc-part"><h3>Reference</h3>${back.map(([id, name]) => row(id, name, "toc-plain")).join("")}</section></nav>
<section class="sheet intro" id="introduction"><h1 class="sheet-head">Introduction</h1>${intro.system}
<h3>How this book is structured</h3><p>${intro.structure} ${pilot ? `The full book is planned as ${plannedCount} chapters in ${planned.length} parts (below, with the number of chapters in each). This pilot edition contains ${chapters.length === 1 ? "one of them" : chapters.length}.` : "The parts, and the number of chapters in each, are below."}</p>
<div class="intro-parts">${planned.map((p) => `<span>${p.name}<b>${p.ids.length}</b></span>`).join("")}</div>
<div class="intro-cols"><div><h4>Each chapter</h4><dl>${intro.anatomyOfChapter.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div><div><h4>Reading it</h4><dl>${intro.conventions.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></div></section>
${chapterHtml}
<section class="sheet" id="abbreviations"><h1 class="sheet-head">Abbreviations</h1><div class="abbr">${[...abbreviations].sort(([a], [b]) => a.localeCompare(b, "en", { sensitivity: "base" })).map(([t, d]) => `<p><b>${t}</b>${d}</p>`).join("")}</div></section>
<section class="sheet" id="equations"><h1 class="sheet-head">Equation sheet</h1>${equationHtml}</section>
<section class="sheet" id="references"><h1 class="sheet-head">References</h1><ol class="refs">${references.map((r, i) => `<li id="ref-${i + 1}"><b>${i + 1}</b><span>${r.html}</span></li>`).join("")}</ol></section>
</body></html>`;
};

/* Edge records each linked heading's page as a named destination, so the contents are numbered from a first printing */
function pagesOf(file) {
    const pdf = readFileSync(file, "latin1");
    const objects = new Map([...pdf.matchAll(/(?:^|\n)(\d+) 0 obj\s*([\s\S]*?)endobj/g)].map((m) => [m[1], m[2]]));
    const leaves = (id) => {
        const list = objects.get(id)?.match(/\/Kids\s*\[([^\]]*)\]/)?.[1];
        return list ? [...list.matchAll(/(\d+) 0 R/g)].flatMap((m) => leaves(m[1])) : [id];
    };
    const root = pdf.match(/\/Root (\d+) 0 R/)[1];
    const order = leaves(objects.get(root).match(/\/Pages (\d+) 0 R/)[1]);
    return { count: order.length, of: Object.fromEntries([...pdf.matchAll(/\/([\w-]+) \[(\d+) 0 R \/XYZ/g)].map((m) => [m[1], order.indexOf(m[2]) + 1])) };
}
await printPdf(render({}), OUTPUT);
const first = pagesOf(OUTPUT);
await printPdf(render(first.of), OUTPUT);
const second = pagesOf(OUTPUT);
const wanted = ["introduction", ...chapters.flatMap((c) => [`ch-${c.id}`, ...c.sections.map((s) => s.id)]), ...back.map(([id]) => id)];
const unsettled = wanted.filter((id) => !first.of[id] || first.of[id] !== second.of[id]);
if (unsettled.length) die(`Contents page numbers not settled for ${unsettled.join(", ")}`);
if (first.of[`ch-${chapters[0].id}`] - first.of.introduction !== 1) console.warn("  The introduction is longer than one page");
chapters.forEach((c) => console.log(`  ${c.number} ${c.title}: ${c.counts}`));
console.log(`${OUTPUT}: ${second.count} pages, ${chapters.length} of ${plannedCount} chapters, ${references.length} references, ${abbreviations.size} abbreviations`);
process.exit(0);

// Textbook chapter: GERD and Esophagitis. Plain HTML with these marks, filled in by tools/build-textbook-pdf.mjs:
//   [[katz,lyon]]   citations, by key in `sources`          {f:wall} {t:drugs}   cross-references to a figure or table
//   fig(key, svg, caption)   table(key, caption, head, rows)   box(kind, title, html)   term(name, meaning): a margin definition
import { fig, table, box, term, pageDiagram } from "../kit.mjs";

export const title = "GERD and Esophagitis";
export const blurb = "Five ways the esophageal lining is injured, and why reflux is by far the most common";

// A PMC, PMID, or NBK number takes the reference from the page's own list; anything else is written in full
export const sources = {
    katz: "PMC8754510", lyon: "PMC10846564", muir: "PMC9045493", dellon: "39745304", esophagitis: "NBK442012", pill: "NBK549818", caustic: "NBK557442", candida: "NBK537268", gerd: "NBK554462", hernia: "NBK562200",
    les: `Rosen RD, Winters R. Physiology, Lower Esophageal Sphincter. 2023. In: <em>StatPearls</em>. StatPearls Publishing. <a href="https://www.ncbi.nlm.nih.gov/books/NBK557452/">NBK557452</a>`,
    eoe: `Roussel JM, Pandit S. Eosinophilic Esophagitis. 2023. In: <em>StatPearls</em>. StatPearls Publishing. <a href="https://www.ncbi.nlm.nih.gov/books/NBK459297/">NBK459297</a>`,
    barrett: `Khieu M, Goosenberg E. Barrett Esophagus. 2025. In: <em>StatPearls</em>. StatPearls Publishing. <a href="https://www.ncbi.nlm.nih.gov/books/NBK430979/">NBK430979</a>`,
};

// Meanings that the site's tooltips lack or word for another context
export const terms = { AET: "Acid exposure time", NERD: "Nonerosive reflux disease", "H+/K+ ATPase": "Proton pump of the parietal cell", Th2: "Type 2 helper T cell", SI: "Symptom index", SAP: "Symptom association probability", "TGF-β": "Transforming growth factor beta", LA: "Los Angeles classification of reflux esophagitis", "IL-4": "Interleukin 4", "IL-5": "Interleukin 5", "IL-13": "Interleukin 13", "IL-33": "Interleukin 33", TSLP: "Thymic stromal lymphopoietin" };

export const equations = [
    { name: "Acid exposure time", math: ["AET", ["time with esophageal pH < 4", "total time recorded"], "× 100"], use: "Reflux burden off a PPI. Under 4% on every day is normal, over 6% proves GERD, and 4–6% is inconclusive.", at: "diagnosis" },
    { name: "Symptom index", math: ["SI", ["symptom episodes linked to reflux", "all symptom episodes"], "× 100"], use: "How many symptoms follow reflux. Positive at 50% or more.", at: "diagnosis" },
    { name: "Symptom association probability", math: ["SAP", null, "(1 − p) × 100"], use: "Whether symptoms and reflux coincide by more than chance; p is from a Fisher exact test on 2-minute windows. Positive above 95%.", at: "diagnosis" },
    { name: "Body mass index", math: ["BMI", ["weight (kg)", "height (m)²"], ""], use: "Obesity is 30 kg/m² or more, a cause of increased intragastric pressure. Measured when looking for causes 6–9.", at: "diagnosis" },
];

export const objectives = [
    "Explain how the barrier, clearance, and the epithelium protect the esophagus, and how each fails.",
    "Sort esophagitis into swallowed, infectious, and reflux causes, and predict how deeply each injures.",
    "Decide who can be treated without a test, who needs endoscopy first, and what proves GERD.",
    "Justify the timing and duration of acid suppression, and the place of surgery.",
    "Manage eosinophilic, infectious, pill, and caustic esophagitis differently from reflux.",
];

export const opening = `<p>The esophagus carries what is swallowed to the stomach, and its lining is made for friction rather than for chemistry. <strong>Esophagitis</strong> is inflammation of that lining, and it follows when something harmful stays in contact too long: a pill that lodges, a caustic liquid, a food that provokes an allergic response, a microbe, or the stomach's own acid. The last is by far the most common. <strong>Gastroesophageal reflux disease (GERD)</strong> is reflux that causes chronic symptoms or mucosal damage.[[katz,gerd]] It affects about 10–20% of people in Western countries.[[gerd]]</p>
<p>The two limbs of that definition often separate. Up to 70% of people with symptoms have an esophagus that looks normal at endoscopy,[[lyon]] while severe esophagitis or Barrett esophagus can be painless.[[gerd]] Heartburn is therefore a poor guide to injury, which shapes the whole diagnostic strategy. The five causes also share symptoms and one investigation but not their treatment: a proton pump inhibitor (PPI) treats reflux, not infection or caustic injury.</p>`;

/* A swallow beside a transient relaxation */
const tracing = (() => {
    const lane = (y, name) => `<text class="site-label" x="0" y="${y + 4}">${name}</text><path class="tb-axis" d="M128 ${y + 22}H570"/>`;
    return `<svg viewBox="0 0 570 268" role="img" aria-label="Schematic tracings of a swallow and a transient relaxation">
<rect class="tb-band" x="138" y="16" width="180" height="226" rx="6"/><rect class="tb-band" x="344" y="16" width="226" height="226" rx="6"/>
<text class="tb-head" x="228" y="10" text-anchor="middle">Swallow</text><text class="tb-head" x="457" y="10" text-anchor="middle">Transient relaxation</text>
${lane(46, "Esophageal body")}${lane(104, "LES")}${lane(162, "Crural diaphragm")}${lane(220, "Esophageal pH")}
<path class="tb-line" d="M128 66H196C208 66 210 30 218 30S230 66 242 66H520C530 66 532 34 540 34S552 66 560 66H570"/>
<path class="tb-line" d="M128 92H174C180 92 180 122 188 122H226C234 122 234 84 246 84S260 92 270 92H362C370 92 370 122 378 122H502C510 122 510 92 520 92H570"/>
<path class="tb-line" d="M128 152H174C180 152 180 180 188 180H226C234 180 234 152 242 152H362C370 152 370 180 378 180H502C510 180 510 152 520 152H570"/>
<path class="tb-line is-acid" d="M128 212H404C412 212 412 238 422 238H536C546 238 552 228 570 222"/>
<text class="site-label" x="228" y="260" text-anchor="middle">Brief, with a wave behind it</text><text class="site-label" x="457" y="260" text-anchor="middle">Longer, with no wave: acid enters</text></svg>`;
})();

/* Decision pathway for suspected reflux */
const algorithm = (() => {
    const b = (x, y, w, h, lines, cls = "") => `<g class="tb-node ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${lines.map((l, i) => `<text class="${i ? "is-sub" : ""}" x="${x + w / 2}" y="${y + h / 2 + 4 + (i - (lines.length - 1) / 2) * 15}" text-anchor="middle">${l}</text>`).join("")}</g>`;
    const a = (d) => `<path class="tb-arrow" d="${d}" marker-end="url(#tb-tip)"/>`;
    const l = (x, y, t, anchor = "start") => `<text class="tb-edge" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
    return `<svg viewBox="0 0 640 424" role="img" aria-label="Approach to suspected reflux"><defs><marker id="tb-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="tb-tip" d="M0 0L10 5L0 10Z"/></marker></defs>
${b(200, 4, 220, 48, ["Heartburn or regurgitation", "With chest pain: ECG first"], "is-start")}
${a("M310 52V80")}${b(200, 82, 220, 48, ["Alarm features?", "Or several Barrett risk factors"])}
${a("M420 106H478")}${l(449, 99, "Yes", "middle")}${b(480, 82, 156, 48, ["EGD first", "Then treat the cause"], "is-test")}
${a("M310 130V160")}${l(318, 150, "No")}${b(200, 162, 220, 48, ["PPI trial, 8 weeks", "Once daily before a meal"], "is-treat")}
${a("M200 186H150")}${l(175, 179, "Better", "middle")}${b(4, 162, 144, 48, ["Stop the PPI", "Or the least that works"], "is-treat")}
${a("M310 210V240")}${l(318, 230, "No response, or relapse")}${b(200, 242, 220, 48, ["EGD", "Off PPI for 2–4 weeks"], "is-test")}
${a("M420 266H478")}${l(449, 259, "Shows", "middle")}${b(480, 236, 156, 60, ["LA grade B, C, or D,", "Barrett esophagus,", "or peptic stricture"])}
${a("M558 296V324")}
${a("M310 290V320")}${l(318, 310, "Normal, or grade A")}${b(200, 322, 220, 48, ["pH monitoring", "Off PPI, up to 96 hours"], "is-test")}
${a("M420 346H478")}${l(449, 339, "&gt; 6%", "middle")}${b(480, 326, 156, 40, ["GERD is proven"], "is-end")}
${a("M200 346H150")}${l(175, 339, "&lt; 4%", "middle")}${b(4, 316, 144, 60, ["GERD unlikely", "Hypersensitivity, or", "functional heartburn"], "is-end")}
${a("M310 370V392")}${l(310, 410, "AET 4–6%: weigh the other evidence", "middle")}</svg>`;
})();

export const body = `
<h3 id="normal">The normal esophagus and its defenses</h3>
${term("Adventitia", "Loose outer connective tissue. Unlike serosa, it does not wall off a leak.")}
<p>The esophagus is a muscular tube about 25 cm long, lined by stratified squamous epithelium.[[les]] Two features of its anatomy recur in disease. It <strong>narrows</strong> at the cricopharyngeus, where the aortic arch and left main bronchus cross it, and at the diaphragm, and a slow pill stops at these sites.[[les,pill]] And it has <strong>no serosa</strong>, so a full-thickness injury spreads into the mediastinum.[[caustic]]</p>
${term("Crural diaphragm", "The muscle around the hiatus. It squeezes the esophagus from outside, as an external sphincter.")}
<p>Three lines of defense keep acid out. <strong>The barrier</strong> is the lower esophageal sphincter (LES), smooth muscle held closed at about 15–30 mmHg by its own tone, reinforced from outside by the crural diaphragm, which tightens with inspiration and strain, exactly when reflux is most likely.[[les]] <strong>Clearance</strong> returns what passes: peristalsis and gravity remove the bulk, and swallowed saliva, with its HCO3−, neutralizes the rest. <strong>Resistance</strong> limits harm while acid is in contact, through mucus, tight junctions, and blood flow.[[gerd]] The same headings explain timing. After meals, an unbuffered acid pocket floats on the food beneath a relaxing sphincter; at night, gravity is lost and swallowing almost stops.</p>
${box("mechanism", "Why does the sphincter relax at all?", `<p>Swallowed gas has to leave. Gastric distension triggers a <strong>transient lower esophageal sphincter relaxation (TLESR)</strong>: the LES and crural diaphragm open together, without a swallow and with no peristaltic wave behind ({f:tracing}).[[les]] TLESRs are the most common mechanism of reflux in health and in GERD alike.[[gerd]]</p>`)}
${fig("tracing", tracing, "A swallow and a transient relaxation. In a swallow, the LES and crural diaphragm open briefly ahead of a peristaltic wave. In a TLESR, both open for longer with no wave, and refluxed acid lowers the esophageal pH until a later wave clears it. Schematic, not to scale.")}

<h3 id="pathophysiology">Pathophysiology</h3>
<p>Reflux esophagitis is less a chemical burn than an inflammatory response. Refluxed gastric juice makes the epithelium release cytokines, which draw in T cells that do much of the damage.[[katz,gerd]] The earliest change is microscopic, the widening of spaces between squamous cells that is the most consistent finding in <strong>nonerosive reflux disease (NERD)</strong>; further injury breaks the surface into the erosions seen at endoscopy.[[gerd]]</p>
${term("Odynophagia", "Painful swallowing. Dysphagia is difficult swallowing.")}
<p>Whatever the cause, depth sets the consequence ({f:wall}). Mucosal inflammation hurts, causing heartburn, chest pain, and odynophagia. An ulcer into the submucosa bleeds. Deep injury heals with scar that contracts into a stricture, and full-thickness injury perforates. Injury repeated over years may heal with columnar epithelium instead (Barrett esophagus), which carries a risk of adenocarcinoma of about 0.1–0.5% a year without dysplasia.[[barrett]]</p>
${fig("wall", pageDiagram(0), "Injury by depth. A, mucosal inflammation: heartburn, odynophagia, and chest pain. B, ulcer: bleeding. C, stricture: dysphagia. D, perforation: pneumomediastinum and mediastinitis, because adventitia does not contain a leak. E, Barrett esophagus: intestinal metaplasia.")}
${term("Alarmin", "A cytokine released by stimulated epithelium that starts an immune response.")}
<p><strong>Eosinophilic esophagitis (EoE)</strong> follows a different route. Food antigens make the epithelium release the alarmins thymic stromal lymphopoietin (TSLP) and IL-33, which drive Th2 cells to secrete IL-4, IL-5, and IL-13. These thicken and loosen the epithelium and, with eotaxin 3, recruit eosinophils.[[muir]] Over time TGF-β drives fibrosis,[[eoe]] so untreated inflammation becomes rings and strictures: strictures were found in 17% of people treated within 2 years of onset and in 71% after more than 20.[[muir]] EoE is not mediated by IgE, so allergy tests do not find the trigger foods.</p>

<h3 id="etiology">Etiology</h3>
<p>Causes 1–5 are grouped by the route injury takes ({f:causes}); causes 6–9 are the mechanisms behind reflux. The numbers hold for the rest of the chapter.</p>
${fig("causes", pageDiagram(2), "Causes of esophagitis by route. Swallowed from above: 1, pill-induced; 2, caustic; 3, eosinophilic. In the wall: 4, infectious. From the stomach below: 5, reflux-associated.")}
<p><strong class="num">1</strong><strong>Pill-induced.</strong> Doxycycline (acidic), potassium chloride (KCl, hyperosmolar), NSAIDs, and bisphosphonates are the usual culprits. The shared factor is contact time: a pill taken lying down with little water can take over 90 seconds to pass, and sticks where the esophagus narrows.[[pill]]</p>
<p><strong class="num">2</strong><strong>Caustic.</strong> Alkali dissolves tissue by <em>liquefactive necrosis</em> and penetrates deeply; acid forms an eschar by <em>coagulative necrosis</em> that limits its spread, and harms the stomach more. In a severe ingestion, either can cause full-thickness injury.[[caustic]]</p>
<p><strong class="num">3</strong><strong>Eosinophilic.</strong> Typically a man with asthma, allergic rhinitis, or atopic dermatitis; milk and wheat are the most common triggers.[[muir]]</p>
<p><strong class="num">4</strong><strong>Infectious.</strong> Impaired cell-mediated immunity, or inhaled corticosteroids, allows <em>Candida</em> in most cases, then herpes simplex virus (HSV) and cytomegalovirus (CMV).[[candida]] HSV causes many small, deep ulcers and CMV a few large, shallow ones.[[esophagitis]]</p>
<p><strong class="num">5</strong><strong>Reflux-associated</strong> esophagitis is the mucosal result of GERD, driven by one or more of causes 6–9 ({f:gerd}).</p>
<p><strong class="num">6</strong><strong>Weak LES.</strong> TLESRs, or a low resting pressure lowered by fat, alcohol, smoking, nitrates, calcium channel blockers (CCB), anticholinergics, and morphine.[[katz,gerd]] Coffee, citrus, and spicy food barely affect the sphincter,[[katz]] so food advice should be personal. Scleroderma weakens the sphincter and peristalsis together.</p>
<p><strong class="num">7</strong><strong>Hiatal hernia.</strong> In a sliding hernia (type I, over 95%), the junction rises above the diaphragm, separating the two parts of the barrier. Paraesophageal hernias (types II–IV) matter mechanically, because the stomach can twist.[[hernia]]</p>
<p><strong class="num">8</strong><strong>Increased HCl production.</strong> Zollinger-Ellison syndrome, suspected when ulcers or diarrhea accompany severe reflux.</p>
<p><strong class="num">9</strong><strong>Increased intragastric pressure.</strong> Obesity and pregnancy from outside, gastroparesis from within. Obesity also increases TLESRs.[[gerd]]</p>
${fig("gerd", pageDiagram(3), "Mechanisms of reflux. 6, weak LES. 7, hiatal hernia, with the sphincter carried above the diaphragm. 8, increased HCl production. 9, increased intragastric pressure.")}

<h3 id="clinical">Clinical features and complications</h3>
<p><strong>Heartburn</strong>, a burning rising from the epigastrium after meals or on lying, and <strong>regurgitation</strong>, the effortless return of sour fluid, make GERD likely enough to treat. Chest pain cannot be told from cardiac pain by its character, so the heart comes first.[[katz]] The other causes announce themselves differently ({t:clues}). Adults with EoE adapt by chewing thoroughly and drinking with every mouthful, which helps explain an average 7-year delay to diagnosis.[[muir]] Chronic cough, asthma, hoarseness, and dental erosions are only weakly linked to reflux, and another cause should be sought first.[[lyon]]</p>
${table("clues", "What the history suggests", ["Cause", "Clue"], [
    ["Pill-induced (1)", "Sudden odynophagia, hours to days after a pill taken lying down"],
    ["Caustic (2)", "Drooling, stridor, and oral burns; the mouth can be clear"],
    ["Eosinophilic (3)", "Young atopic adult with solid dysphagia and food impaction; child with vomiting or food refusal"],
    ["Infectious (4)", "Odynophagia in immunosuppression; oral thrush may be absent"],
    ["Reflux (5)", "Heartburn and regurgitation"],
])}
<p>Complications follow depth and time. A <strong>peptic stricture</strong> causes progressive dysphagia, often as heartburn eases. <strong>Bleeding</strong> may be overt or show only as iron deficiency, and <strong>aspiration</strong> is mostly nocturnal. Years of reflux lead to <strong>Barrett esophagus</strong> and adenocarcinoma, whereas caustic scarring leads, decades later, to squamous cell carcinoma. EoE causes food impaction and, with vomiting or dilation, perforation.</p>

<h3 id="diagnosis">Diagnosis</h3>
<p>Typical symptoms without alarm features are treated without a test ({f:algorithm}). Dysphagia, odynophagia, bleeding or anemia, weight loss, and persistent vomiting call for esophagogastroduodenoscopy (EGD) first.[[katz,gerd]] The 8-week <strong>PPI trial</strong> supports GERD but does not prove it: 10–25% respond to placebo.[[lyon]] Anyone facing lifelong treatment or surgery needs objective proof.</p>
${fig("algorithm", algorithm, "An approach to suspected reflux. Tests are outlined in green and treatments are filled.", "is-wide")}
<p><strong>EGD</strong> is done off PPIs for 2–4 weeks, because the drug heals the evidence.[[katz]] Erosions are graded by the Los Angeles (LA) classification ({f:la}). Grade A is found in 5–7.5% of healthy people and is not proof; grades B to D are.[[lyon]] For the other causes, the appearance suggests and the biopsy confirms ({t:find}). EoE looks normal in 10–25%, so at least 6 biopsies are taken from 2 levels.[[muir]] Causes 6–9 are found by the drug list (and antibodies if scleroderma is suspected), barium swallow or manometry for a hernia, fasting gastrin off PPI, and BMI, a pregnancy test, or gastric emptying.</p>
${fig("la", pageDiagram(4, { relabel: { K: "A", L: "B", M: "C", N: "D" } }), "Los Angeles grades, with the lining opened flat. A, breaks of 5 mm or less. B, over 5 mm, not joining folds. C, joining folds, under 75% of the circumference. D, 75% or more. Grades B to D prove GERD.")}
${table("find", "Finding the cause of esophagitis", ["Cause", "Endoscopy", "Biopsy or other test"], [
    ["Pill-induced (1)", "Ulcer in the middle third", "Drug history is usually enough"],
    ["Caustic (2)", "Edema to necrosis, graded within 24 hours (96 at most)", "CT for perforation, or when EGD is unsafe"],
    ["Eosinophilic (3)", "Rings, furrows, exudates, edema, and strictures", "15 or more eosinophils per high-power field"],
    ["Infectious (4)", "<em>Candida</em>: adherent plaques. HSV: small, deep ulcers. CMV: large, shallow ulcers", "Pseudohyphae; Cowdry A inclusions; large cells with inclusions. HIV test"],
    ["Reflux (5)", "Erosions at the junction, by LA grade", "pH monitoring if normal or grade A"],
])}
${term("Acid exposure time", "The share of the recording in which esophageal pH is below 4.")}
<p>If EGD does not prove GERD, <strong>reflux monitoring</strong> measures the acid directly, by a wireless capsule for up to 96 hours or a nasal catheter for 24.[[katz,lyon]] The key number is the <strong>acid exposure time (AET)</strong>: above 6% proves GERD, below 4% on every day excludes it, and 4–6% is a gray zone where reflux episode counts and other evidence decide.[[lyon]] The symptom index (SI) and symptom association probability (SAP) test whether symptoms follow reflux (see the equation sheet). Normal AET with a positive association is <strong>reflux hypersensitivity</strong>; without one, it is <strong>functional heartburn</strong>.[[lyon]] <strong>Manometry</strong> does not diagnose GERD but is required before surgery, to exclude achalasia and absent contractility.[[katz]]</p>

<h3 id="treatment">Treatment</h3>
<p><strong>Lifestyle</strong> measures restore what the barrier and clearance lose: weight loss, raising the head of the bed, lying on the left side, no meals 2–3 hours before bed, and stopping smoking.[[katz]] <strong>Acid suppression</strong> does not stop reflux but makes it less harmful ({t:drugs}). A PPI binds only to pumps that are secreting, and a meal makes them secrete, so it is taken 30–60 minutes before one; timing is the first thing to check when treatment fails.[[katz]]</p>
${table("drugs", "Drugs for reflux", ["Drug", "How it works", "Place"], [
    ["PPI", "Irreversibly blocks H+/K+ ATPase that is active, so it is taken before food", "First-line"],
    ["H2RA", "Blocks histamine at the parietal cell; tolerance within weeks", "Mild or nighttime symptoms"],
    ["P-CAB (vonoprazan)", "Blocks the pump reversibly, without needing acid, at any time of day[[gerd]]", "Severe erosive disease, or PPI failure; availability varies"],
    ["Alginate and antacid", "Float on, or neutralize, the acid pocket", "As needed"],
])}
<p><strong>Duration</strong> follows risk. Without erosions, or with LA grade A or B, the PPI is stopped after a response and used on demand. With grade C or D, a stricture, or Barrett esophagus, it continues long term, and EGD is repeated after healing to look for Barrett esophagus.[[katz]] Long-term use is safe enough: in a 3-year randomized trial, only intestinal infection increased (1.4% against 1.0%).[[katz,muir]] It should be given when indicated, at the lowest dose that works. When a PPI fails, check timing and adherence, then test; of 366 people with refractory heartburn, only 21% proved to have reflux as the cause.[[katz]] <strong>Surgery</strong> (fundoplication, a magnetic sphincter, or gastric bypass with obesity) suits proven GERD with severe esophagitis, a large hernia, or persistent regurgitation. A paraesophageal hernia is repaired if symptomatic, and urgently if twisted.[[katz,hernia]]</p>
${table("eoe", "Treatment of eosinophilic esophagitis (3)", ["Option", "What to expect"], [
    ["PPI", "Histological response in about 4 in 10[[muir]]"],
    ["Swallowed corticosteroid", "Budesonide or fluticasone: response in about two-thirds; watch for <em>Candida</em>[[muir]]"],
    ["Elimination diet", "Milk first, or 6 foods: response in about two-thirds with 6 foods[[muir]]"],
    ["Dupilumab", "Blocks IL-4 and IL-13; if others fail[[dellon]]"],
    ["Dilation", "Relieves narrowing, but not inflammation[[muir]]"],
])}
<p>In <strong>EoE</strong> ({t:eoe}), a PPI is a treatment, no longer a diagnostic step as it was before 2018. Symptoms mislead, so response is judged by repeat biopsy, and treatment continues because the disease returns when it stops.[[muir]]</p>
<ul>
<li><strong>Pill-induced (1):</strong> stop the drug or use a liquid; prevent with a full glass of water and 30 minutes upright.[[pill]]</li>
<li><strong>Caustic (2):</strong> secure the airway and keep the patient nil by mouth (NPO); do not induce vomiting or neutralize. Avoid EGD on days 5–15, when the wall is weakest; perforation needs surgery, and strictures are dilated later.[[caustic]]</li>
<li><strong>Infectious (4):</strong> oral fluconazole for 14–21 days, always systemic, for <em>Candida</em>;[[candida]] acyclovir for HSV; ganciclovir for CMV; and treat HIV.</li>
<li><strong>Causes 6–9:</strong> change a drug that weakens the LES, repair a large or refractory hernia, give a high-dose PPI and find the gastrinoma, and treat obesity and gastroparesis.</li>
</ul>
`;

export const summary = [
    "Esophagitis has five causes: pills, caustics, and food allergens swallowed from above, infection, and reflux from below, by far the most common.",
    "TLESRs are the main way the antireflux barrier fails, and much of reflux injury is inflammatory rather than chemical.",
    "Depth sets the complication: mucosa hurts, submucosa bleeds, scar narrows, and full-thickness injury reaches the mediastinum.",
    "A PPI trial supports GERD; LA grade B or worse, Barrett esophagus, a peptic stricture, or an AET above 6% proves it.",
    "A PPI is taken 30–60 minutes before a meal, reduced in mild disease, and continued in grade C or D, stricture, and Barrett esophagus.",
    "Biopsy names the other causes, and EoE is judged by biopsy rather than symptoms.",
];

export const connections = [
    ["Esophageal motility disorders", "Achalasia can imitate GERD; dysphagia to liquids and manometry separate them."],
    ["Barrett esophagus and esophageal cancer", "The long-term consequence of reflux, with its own surveillance."],
    ["Gastritis and peptic ulcer disease", "NSAIDs injure both organs; pain on swallowing points up, epigastric pain with meals points down."],
    ["Gastric secretion", "The parietal cell, the proton pump, and why a PPI is timed to a meal."],
];

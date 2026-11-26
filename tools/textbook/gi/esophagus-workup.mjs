// Textbook chapter: Esophageal Disease: Comparison and Workup. Marks and helpers as described in gerd-esophagitis.mjs.
import { fig, table, box, term, pageDiagram, flow } from "../kit.mjs";

export const title = "Esophageal Disease: Comparison and Workup";
export const blurb = "Trouble swallowing, pain, reflux, or bleeding: sorting the esophagus by pattern and test";

export const sources = { katz: "PMC8754510", chicago: "PMC8034247", zenker: "NBK499996", pvs: "NBK538306", webs: "NBK539771", stricture: "NBK542209", esge: "26862844", fb: "NBK482131", dysphagia: "NBK559174" };

export const terms = { EGJ: "Esophagogastric junction", EUS: "Endoscopic ultrasound", TBE: "Timed barium esophagram", FLIP: "Functional lumen imaging probe", POEM: "Peroral endoscopic myotomy", LA: "Los Angeles classification of reflux esophagitis" };

export const objectives = [
    "Compare reflux, eosinophilic esophagitis, achalasia, cancer, and infection by patient, pace, and first test.",
    "Recognize the structural causes of dysphagia, from Zenker diverticulum to Schatzki ring.",
    "Choose the test that answers each question, and know what each cannot show.",
    "Manage food impaction and noncardiac chest pain, and use the shared treatments safely.",
];

export const opening = `<p>The esophagus has few ways to complain. Almost every disease in the last four chapters shows itself as trouble swallowing, pain, reflux, or bleeding. What separates them is the <strong>pattern over time</strong> (who, which food, how fast) and a <strong>look inside</strong>. This chapter puts the conditions side by side, adds the structural causes that have no chapter of their own, and sets out which test answers which question.</p>`;

/* Dysphagia: where, then which food, then how it behaves */
const algorithm = flow("dysphagia-flow", {
    label: "Approach to dysphagia",
    cols: [196, 196, 220],
    nodes: [
        { id: "start", c: 1, r: 0, kind: "start", lines: ["Difficulty swallowing", "Emergency? Airway, impaction, leak"] },
        { id: "where", c: 1, r: 1, lines: ["Where does it stick?", "Starting the swallow, or after"] },
        { id: "oro", c: 0, r: 1, kind: "test", lines: ["Oropharyngeal", "Videofluoroscopy"] },
        { id: "food", c: 1, r: 2, lines: ["Esophageal: which food?", "EGD first if alarm features"] },
        { id: "narrow", c: 0, r: 3, align: "left", kind: "end", lines: ["A narrowing: EGD and biopsy", "Progressive: stricture, cancer", "Intermittent: ring, EoE", "Behind the top: Zenker (barium)"] },
        { id: "motor", c: 2, r: 3, align: "left", kind: "end", lines: ["A motility disorder", "EGD, then manometry", "Achalasia, spasm, scleroderma"] },
    ],
    edges: [["start", "where"], ["where", "oro", "Starting it"], ["where", "food", "Seconds after"], ["food", "narrow", "Solids only"], ["food", "motor", "Solids and liquids"]],
});

export const body = `
<h3 id="comparison">Comparison</h3>
<p>Five diseases account for most esophageal symptoms ({t:compare}). Read across a row, and the pattern points to the first test.</p>
${table("compare", "The main esophageal diseases side by side", ["Feature", "GERD", "EoE", "Achalasia", "Cancer", "Infection or pill"], [
    ["Who", "Anyone; obesity", "Young, atopic", "Any age", "Over 50", "Immunosuppressed; pills"],
    ["Main symptom", "Heartburn", "Solids stick, impaction", "Solids and liquids", "Progressive, weight loss", "Odynophagia"],
    ["Pace", "Years", "Intermittent, years", "Slow", "Weeks to months", "Days"],
    ["EGD", "Normal, or erosions at the junction", "Rings, furrows, exudates", "Dilated, tight LES", "Mass", "Plaques or ulcers"],
    ["Best test", "PPI trial, pH monitoring", "Biopsy", "Manometry", "Biopsy", "Biopsy or culture"],
    ["Treatment", "PPI", "PPI, corticosteroid, diet", "Dilation or myotomy", "By stage", "Drug, or stop the pill"],
])}
${box("practice", "The first question about dysphagia", `<p>Dysphagia to solids alone suggests a narrowing, because liquids still pass a fixed obstruction until it is tight. Dysphagia to solids and liquids together suggests a motility disorder, because the fault is in movement, not size.[[dysphagia]]</p>`)}
<h4>Structural causes of dysphagia</h4>
<p>Several causes of narrowing sit along the esophagus ({f:structural}).</p>
${term("False diverticulum", "A pouch of mucosa and submucosa only, pushed out through a gap in the muscle.")}
<ul>
<li><strong>Zenker diverticulum (A)</strong> forms in the hypopharynx through the Killian triangle, a weak point between the cricopharyngeus and the inferior constrictor. A stiff cricopharyngeus raises pressure above it, and the mucosa herniates as a false pouch. Typically an older man with halitosis, regurgitation of food eaten hours before, and aspiration.[[zenker]] Diagnosed by barium, not by a blind EGD, which can enter the pouch and perforate it.</li>
<li><strong>Esophageal web (B)</strong> is a thin membrane in the upper esophagus. With iron deficiency and dysphagia it forms Plummer-Vinson syndrome, mostly in middle-aged women, with a risk of squamous cell carcinoma.[[pvs]]</li>
<li><strong>Outside pressure (C)</strong> from nodes, a large left atrium, or an aberrant subclavian artery; found by CT.</li>
<li><strong>EoE (D)</strong> narrows the lumen with rings.</li>
<li><strong>Leiomyoma (E)</strong>, the most common benign tumor, is a smooth bulge under normal mucosa. It is examined by EUS and not biopsied, and enucleated if large.</li>
<li><strong>Peptic stricture (F)</strong> forms slowly after years of reflux, often as heartburn eases.[[stricture]]</li>
<li><strong>Schatzki ring (G)</strong> sits exactly at the squamocolumnar junction. It causes intermittent dysphagia to solids, classically meat, when the lumen is under about 13 mm.[[webs]]</li>
</ul>
${fig("structural", pageDiagram(0), "Structural causes of dysphagia along the esophagus. A, Zenker diverticulum, a pouch behind the top. B, the upper web of Plummer-Vinson syndrome. C, pressure from outside. D, eosinophilic rings. E, the smooth bulge of a leiomyoma. F, peptic stricture. G, Schatzki ring just above the junction.")}
<p>Their treatments differ. A Zenker diverticulum is treated by dividing the cricopharyngeus, by an open or endoscopic approach, and a small one can be watched. A web often clears with iron alone, and dilation is added if it does not; follow-up is for cancer. A Schatzki ring is dilated, then treated with a PPI, and small rings need only careful chewing.[[zenker,pvs,webs]]</p>

<h3 id="diagnosis">Diagnosis</h3>
<p>EGD with biopsy is the first test for almost every alarm symptom, and the other tests answer what it cannot: shape, movement, acid, depth, or a leak. The first questions are about urgency and level: is this an emergency (airway, impaction, leak, or bleeding), and is the problem in the mouth and throat or in the chest?</p>
${term("Oropharyngeal dysphagia", "Difficulty starting a swallow, with cough, choking, or nasal regurgitation.")}
<p>Oropharyngeal dysphagia, with cough, choking, or nasal regurgitation as the swallow starts, points to the striated muscle and nerves of the throat and is assessed by videofluoroscopy. Esophageal dysphagia, felt seconds after swallowing, is sorted by which food sticks and how it behaves over time ({f:algorithm}). Other leading symptoms point elsewhere ({t:symptom}).[[dysphagia]]</p>
${fig("algorithm", algorithm, "An approach to dysphagia. Tests are outlined in green, and the end of each path is amber.", "is-wide")}
${table("symptom", "Other leading symptoms", ["If there is", "Consider", "Obtain"], [
    ["Heartburn, no alarm features", "GERD", "PPI trial"],
    ["Odynophagia", "Infection, pill, or caustic", "EGD"],
    ["Hematemesis", "Varices, tear, esophagitis, or ulcer", "EGD"],
    ["Severe pain after vomiting or a procedure", "Perforation", "CT"],
    ["A lump in the throat, swallowing well", "Globus", "Examine; reassure"],
])}
<p>Each test answers a particular question and misleads when asked another ({t:tests}). EGD should not be the first test for a suspected perforation or a known Zenker diverticulum, barium should not be given for an impaction or leak, and pH monitoring adds nothing when LA grade C or D esophagitis or long Barrett esophagus has already proven GERD.[[katz,chicago]]</p>
${table("tests", "Which test answers what", ["Test", "Shows", "Not for"], [
    ["EGD and biopsy", "Lining, cause, and treatment", "Suspected perforation; a Zenker diverticulum not yet seen"],
    ["Barium swallow", "Zenker diverticulum, ring, hernia, bird's beak", "Impaction or leak"],
    ["Manometry", "Motility; before antireflux surgery", "Structure"],
    ["pH or impedance monitoring", "Acid, and the link with symptoms", "Known LA C or D, or long Barrett esophagus"],
    ["FLIP and TBE", "How far the EGJ opens, and emptying", "A first test"],
    ["EUS", "Depth, nodes, and submucosal lumps", "Distant spread"],
    ["CT", "Leak, outside pressure, staging", "Mucosa"],
    ["Videofluoroscopy", "The oropharyngeal swallow", "The lower esophagus"],
])}
<h4>Chest pain that is not the heart</h4>
<p>Cardiac causes come first: ECG, troponin, and risk. Then an 8-week PPI trial, to which about half respond. If there is no response, EGD, then pH monitoring and manometry. When everything is normal, the diagnosis is functional chest pain, treated with explanation and a low-dose tricyclic.[[katz]]</p>
<h4>Food impaction</h4>
<p>Drooling or stridor needs the airway secured at once. Barium is avoided, because it can be aspirated and hides the view. EGD follows within 2–6 hours if the esophagus is fully blocked, and within 24 if not; the bolus is pushed gently into the stomach or removed, and biopsies look for the cause, most often EoE, a ring, or a stricture.[[esge,fb]]</p>
<p>The red flags are dysphagia over 50, weight loss, bleeding or anemia, odynophagia in immunosuppression, drooling, crepitus or fever after vomiting, a swallowed button battery, and a hoarse voice or neck node.</p>

<h3 id="treatment">Treatment</h3>
<p>Most esophageal disease is treated by suppressing acid, stretching a narrowing, weakening a tight muscle, or stopping a bleed, so the same tools recur with different aims ({t:tools}). The airway comes first in impaction, caustic ingestion, and bleeding.</p>
${table("tools", "The same tool, different places", ["Tool", "Helps", "Take care"], [
    ["PPI", "GERD, EoE, stricture, ring, Barrett esophagus", "Not for infection or caustic injury"],
    ["Dilation", "Stricture, ring, web, EoE, achalasia (pneumatic)", "Perforation; treat inflammation first"],
    ["Swallowed corticosteroid", "EoE", "<em>Candida</em>"],
    ["Botulinum toxin", "Achalasia if unfit, spasm", "Fades"],
    ["Myotomy or POEM", "Achalasia and spasm; Zenker diverticulum (cricopharyngeal)", "Reflux"],
    ["Fundoplication", "Proven GERD, hernia", "Never in achalasia without myotomy; avoid in scleroderma"],
    ["Stent", "Cancer, leak, uncontrolled varices", "Migration"],
    ["Banding", "Varices, tears", "Ulcer and stricture"],
    ["Resection and ablation", "Dysplasia, T1a cancer", "Stricture"],
])}
<h4>Dilating safely</h4>
<p>Biopsy comes first, so that a cancer is not stretched, and anticoagulants are stopped where possible. The lumen is widened in small steps over several sessions, toward 13–15 mm or more. Pain, fever, or crepitus afterward means CT for perforation. A stricture that keeps returning is treated with a corticosteroid injection or a stent, and reviewed for cancer.[[stricture]]</p>
<h4>Feeding, safety, and referral</h4>
<p>Whatever the cause, eating is made safer with soft, moist food, small bites chewed well, meals taken upright, medicines as liquids, and dental care, with speech pathology for oropharyngeal dysphagia and a dietitian for weight loss. Drooling, a battery, or a leak is an emergency; dysphagia with weight loss needs EGD within 2 weeks; achalasia goes to a center that offers all three treatments; dysplasia goes to a Barrett center; a variceal bleed goes to the ICU and hepatology; and refractory GERD needs pH monitoring before surgery.</p>
`;

export const summary = [
    "Pattern and pace sort the esophagus: heartburn for years, intermittent impaction, solids and liquids together, progressive dysphagia with weight loss, or odynophagia over days.",
    "Solids alone suggest a narrowing; solids and liquids suggest a motility disorder.",
    "Zenker diverticulum is a false pouch above the cricopharyngeus, a web goes with iron deficiency, and a Schatzki ring sits at the squamocolumnar junction.",
    "EGD and biopsy come first for alarm symptoms; CT comes first for a suspected leak, and barium first for a suspected Zenker diverticulum.",
    "Food impaction: airway, no barium, EGD within 2–6 hours if fully blocked, and biopsy for the cause.",
    "PPI, dilation, myotomy, stents, and banding recur across diseases with different aims and cautions.",
];

export const connections = [
    ["GERD and esophagitis", "Reflux, EoE, infection, pills, and caustics in full."],
    ["Esophageal motility disorders", "Achalasia, spasm, and manometry in full."],
    ["Barrett esophagus and esophageal cancer", "The cancers, and Barrett surveillance."],
    ["Esophageal tears and varices", "Bleeding and perforation."],
];

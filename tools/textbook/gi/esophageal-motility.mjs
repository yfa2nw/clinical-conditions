// Textbook chapter: Esophageal Motility Disorders. Marks and helpers as described in gerd-esophagitis.mjs.
import { fig, table, box, term, pageDiagram, flow } from "../kit.mjs";

export const title = "Esophageal Motility Disorders";
export const blurb = "When the sphincter will not open, or the body cannot push";

export const sources = {
    chicago: "PMC8034247", patel: "PMC9405585", achalasia: "NBK519515", spasm: "NBK541106", ssc: "NBK430875",
    les: `Rosen RD, Winters R. Physiology, Lower Esophageal Sphincter. 2023. In: <em>StatPearls</em>. StatPearls Publishing. <a href="https://www.ncbi.nlm.nih.gov/books/NBK557452/">NBK557452</a>`,
};

export const terms = { IRP: "Integrated relaxation pressure", DL: "Distal latency", DCI: "Distal contractile integral", EGJ: "Esophagogastric junction", TBE: "Timed barium esophagram", FLIP: "Functional lumen imaging probe", POEM: "Peroral endoscopic myotomy", VIP: "Vasoactive intestinal peptide", NO: "Nitric oxide", ACh: "Acetylcholine", CREST: "Calcinosis, Raynaud phenomenon, esophageal dysmotility, sclerodactyly, and telangiectasia" };

export const equations = [
    { name: "Distal contractile integral", math: ["DCI", null, "amplitude × duration × length"], use: "Vigor of the distal contraction of a swallow, in mmHg·s·cm. Below 100 failed, 100–450 weak, 450–8000 normal, over 8000 hypercontractile.", at: "diagnosis" },
];

export const objectives = [
    "Explain how inhibitory and excitatory nerves open the LES and time the peristaltic wave.",
    "Relate achalasia, spasm, hypercontractility, and weak motility to the step of the swallow that fails.",
    "Read a high-resolution manometry study in the order the Chicago classification uses.",
    "Choose between dilation, myotomy, POEM, and botulinum toxin by achalasia type and fitness.",
];

export const opening = `<p>A swallow is a timed sequence. The lower esophageal sphincter (LES) relaxes first, the esophageal body follows with a wave that sweeps from top to bottom, and the bolus arrives at an open door. <strong>Motility disorders</strong> are failures of that sequence: a sphincter that will not open, a body that contracts too early or too hard, or one that barely contracts at all. They share one clue that separates them from a narrowing. Because the fault is in movement rather than in the size of the lumen, liquids stick as well as solids.</p>
<p>They are uncommon. Achalasia, the best understood, affects about 1 in 100000 people a year.[[achalasia]] Yet they are easily missed: heartburn is common in achalasia and leads to years of treatment for reflux, and chest pain from spasm is often first investigated as cardiac.[[achalasia,patel]]</p>`;

/* Diagnosis of dysphagia to solids and liquids, ending in the Chicago 4.0 reading */
const algorithm = flow("motility-flow", {
    label: "Approach to suspected esophageal dysmotility",
    cols: [210, 176, 226],
    nodes: [
        { id: "start", c: 1, r: 0, kind: "start", lines: ["Dysphagia to solids", "and liquids"] },
        { id: "egd", c: 1, r: 1, kind: "test", lines: ["EGD with biopsies", "Cancer, stricture, EoE?"] },
        { id: "found", c: 2, r: 1, kind: "end", lines: ["Treat what it shows", "Mass at the EGJ: CT, EUS"] },
        { id: "hrm", c: 1, r: 2, kind: "test", lines: ["Manometry, off opioids", "Does the LES relax (IRP)?"] },
        { id: "tight", c: 0, r: 3, align: "left", lines: ["IRP high", "No peristalsis: achalasia,", "type I, II, or III by pattern", "Some peristalsis: EGJ outflow", "obstruction; confirm by TBE or FLIP"] },
        { id: "open", c: 2, r: 3, align: "left", lines: ["IRP normal: read the wave", "Premature (DL < 4.5 s): spasm", "Too strong (DCI > 8000):", "hypercontractile", "Weak in over 70%: ineffective", "None: absent contractility"] },
        { id: "unclear", c: 1, r: 4, kind: "note", lines: ["Unclear, or not matching", "symptoms: TBE or FLIP"] },
    ],
    edges: [["start", "egd"], ["egd", "found", "Found"], ["egd", "hrm", "Normal"], ["hrm", "tight", "Does not relax"], ["hrm", "open", "Relaxes"]],
});

export const body = `
<h3 id="pathophysiology">Pathophysiology</h3>
<h4>The normal swallow</h4>
<p>The vagus starts each swallow with <em>inhibition</em>. Inhibitory neurons of the myenteric plexus release nitric oxide (NO) and vasoactive intestinal peptide (VIP), which relax the LES and hold the esophageal body quiet. Excitatory neurons release acetylcholine (ACh) and contract the muscle. Contraction follows the inhibition down the esophagus in a timed sequence, which is the peristaltic wave.[[les,achalasia]] The LES relaxes for about 5 seconds and closes again behind the bolus.[[les]] Two consequences follow. A loss of inhibition leaves the sphincter shut and the wave disordered ({f:nerves}); a loss of muscle leaves both weak.</p>
${fig("nerves", pageDiagram(0), "Nerves of the LES. Normally, excitatory neurons release ACh and contract the sphincter, and inhibitory neurons release NO and VIP and relax it. In achalasia, the inhibitory neurons are lost, so contraction is unopposed.")}
<h4>How each disorder breaks the sequence</h4>
${term("Achalasia", "Failure of the LES to relax, with absent normal peristalsis.")}
<p>In <strong>achalasia</strong>, inflammation destroys the inhibitory ganglion cells while the excitatory ones survive.[[achalasia]] Cholinergic tone is unopposed, so the LES stays tight and fails to relax, and the body loses its timing ({f:effects}). Food collects above the sphincter, the esophagus dilates, and after years it can become a tortuous megaesophagus. The cause of the inflammation is unknown; autoimmunity is the leading theory, supported by links with particular HLA types.[[achalasia]]</p>
<p>In <strong>spastic disorders</strong>, the balance tips the other way within the body: contractions come too early (distal esophageal spasm) or too hard (hypercontractile esophagus), causing chest pain and intermittent dysphagia.[[spasm]] Reflux and opioids can both provoke this pattern.[[patel]] In <strong>weak motility</strong>, the problem is the muscle. Scleroderma replaces the smooth muscle of the lower esophagus and LES with atrophy and fibrosis, leaving a weak sphincter that admits acid and a body too weak to clear it.[[ssc]]</p>
${fig("effects", pageDiagram(1), "What dysmotility does. A, failed LES relaxation: achalasia and outflow obstruction. B, disorganized contraction, premature or too strong: spasm and chest pain. C, atrophy and fibrosis: a weak body and LES, as in scleroderma, with reflux. D, retained food: regurgitation, aspiration, and, after years, cancer.")}
${box("mechanism", "Two kinds of muscle, two kinds of disease", `<p>The upper third of the esophagus is striated muscle and the lower third smooth muscle, with a mix between. Diseases of striated muscle and its nerves, such as myasthenia and myositis, cause trouble at the top, often with cough and nasal regurgitation. Achalasia and scleroderma affect the smooth muscle below.</p>`)}

<h3 id="etiology">Etiology</h3>
<p>The Chicago classification sorts the disorders by which part of the swallow fails, first the outflow, then the body.[[chicago]] {f:types} draws three of them.</p>
<p><strong>The LES does not open.</strong></p>
<ul>
<li><strong class="num">1</strong><strong>Achalasia.</strong> Idiopathic, probably autoimmune; about 1 in 100000 a year, at any age, most often at 30–60.[[achalasia]]</li>
<li><strong class="num">2</strong><strong>EGJ outflow obstruction.</strong> Impaired relaxation of the esophagogastric junction (EGJ) with some peristalsis preserved. It may be a hernia, stricture, opioid effect, early achalasia, or an artifact of the test, and many cases settle unaided.[[chicago,patel]]</li>
</ul>
<p><strong>The body contracts wrongly.</strong></p>
<ul>
<li><strong class="num">3</strong><strong>Distal esophageal spasm.</strong> Premature contractions in 20% or more of swallows; once called diffuse spasm.[[chicago]]</li>
<li><strong class="num">4</strong><strong>Hypercontractile esophagus.</strong> Very vigorous swallows in 20% or more; jackhammer when repetitive.[[chicago]]</li>
<li><strong class="num">5</strong><strong>Ineffective or absent contractility.</strong> Over 70% ineffective swallows, or 50% failed; often found with reflux.[[patel]]</li>
</ul>
<p><strong>Part of another disease.</strong></p>
<ul>
<li><strong class="num">6</strong><strong>Scleroderma.</strong> Systemic sclerosis, often the limited form (CREST), with atrophy and fibrosis of smooth muscle.[[ssc]]</li>
<li><strong class="num">7</strong><strong>Other secondary causes.</strong> Chagas disease, opioids (spasm and type III achalasia), cancer at the EGJ, diabetes, and surgery. Opioids alone can mimic spasm or achalasia, so manometry is best done off them.[[patel]]</li>
</ul>
${fig("types", pageDiagram(2), "Three disorders. 1, achalasia: a dilated esophagus above a tight LES. 3, distal esophageal spasm: a corkscrew shape. 6, scleroderma: a weak LES that lets acid rise. The other causes are not drawn.")}

<h3 id="clinical">Clinical features and complications</h3>
<p>The common thread is <strong>dysphagia to solids and liquids</strong>, often with <strong>regurgitation of undigested, bland food</strong>, which has not met acid. Patients adapt: they eat slowly, stretch, or drink to push food down. Weight loss and aspiration come later. The pattern differs by disorder ({t:patterns}).</p>
${table("patterns", "What each disorder looks like", ["Disorder", "Typical picture"], [
    ["Achalasia (1)", "Progressive dysphagia, regurgitation, and weight loss; heartburn in 27–42%, often mistaken for GERD[[achalasia]]"],
    ["Distal spasm (3) and hypercontractile (4)", "Chest pain and intermittent dysphagia, set off by eating fast or by hot or cold drinks[[spasm]]"],
    ["Ineffective (5)", "Reflux and mild dysphagia"],
    ["Scleroderma (6)", "Severe reflux, Raynaud phenomenon, tight skin, and telangiectasia"],
])}
<p>Severity in achalasia is tracked with the <strong>Eckardt score</strong>, which grades dysphagia, regurgitation, chest pain, and weight loss from 0 to 3 each. A total of 3 or less after treatment counts as remission.[[achalasia]] Complications follow stasis and weak clearance: aspiration pneumonia and nocturnal cough, megaesophagus, malnutrition, and esophageal cancer, mostly squamous, after years of retained food. Scleroderma, and myotomy itself, cause reflux and stricture, and dilation can perforate.</p>

<h3 id="diagnosis">Diagnosis</h3>
<p>EGD comes first, to exclude a blockage or cancer and to biopsy for eosinophilic esophagitis (EoE). <strong>High-resolution manometry</strong> then names the disorder, with a timed barium esophagram (TBE) or a functional lumen imaging probe (FLIP) when the result is unclear.[[chicago]]</p>
<h4>Reading manometry</h4>
${term("Pressure map", "Manometry plotted with time across, the esophagus down, and color for pressure.")}
<p>Manometry is read as a pressure map ({f:maps}), in three questions asked in order.[[chicago]]</p>
<ul>
<li><strong>Does the LES relax?</strong> The integrated relaxation pressure (IRP) answers. An IRP above 15 mmHg lying down means it does not.</li>
<li><strong>Is the wave on time?</strong> Distal latency (DL), from the start of the swallow to the arrival of the wave, below 4.5 seconds is premature.</li>
<li><strong>How strong is it?</strong> The distal contractile integral (DCI) measures vigor: below 100 mmHg·s·cm failed, 100–450 weak, over 8000 hypercontractile.</li>
</ul>
${fig("maps", pageDiagram(3, { relabel: { E: "A", F: "B", G: "C", H: "D", I: "E", J: "F" } }), "Manometry pressure maps. A, normal: a diagonal wave and an LES that opens. B, type I achalasia: no wave and no pressure, late and dilated. C, type II: the whole esophagus pressurizes at once in 20% or more of swallows. D, type III: premature, spastic contractions in 20% or more. E, distal spasm: the LES opens, but the wave comes early. F, hypercontractile: the LES opens, with a very strong wave.")}
<p>The answers combine into a diagnosis ({f:algorithm}). Achalasia has three types, and the type predicts the response to treatment: type II responds best and type III least.[[chicago,patel]]</p>
${fig("algorithm", algorithm, "An approach to suspected dysmotility, ending in the Chicago 4.0 reading of manometry. Tests are outlined in green.", "is-wide")}
<h4>Other tests</h4>
<p>A <strong>barium swallow</strong> shows the bird's beak, a dilated esophagus, and no gastric air bubble in achalasia, and a corkscrew in spasm. The TBE measures the barium column at 1, 2, and 5 minutes, which also follows treatment. FLIP measures how far the EGJ opens. pH monitoring asks whether reflux drives spasm.[[chicago,patel]] CT is for <strong>pseudoachalasia</strong>, a cancer at the junction that mimics achalasia, suspected over the age of 50–60 with less than 6 months of symptoms and rapid weight loss. Other mimics are GERD (acid taste, PPI response), EoE (solids, impaction, atopy), stricture or cancer (solids before liquids), and oropharyngeal dysphagia (cough and nasal regurgitation).</p>
<p>The cause is then sought: opioids and other drugs (2–4, 7), autoantibodies with absent contractility, anti-centromere and anti-Scl-70 antibodies with skin and nail-fold changes for scleroderma (6), and travel and <em>Trypanosoma</em> serology for Chagas disease (7).</p>

<h3 id="treatment">Treatment</h3>
<p>No treatment restores the lost nerves. Achalasia is treated by weakening the LES, spasm by relaxing the muscle or removing its trigger, and weak motility by treating reflux.</p>
<h4>Achalasia (cause 1)</h4>
<p>Three treatments are first-line for a patient fit for a procedure, and their choice depends on type ({t:achalasia}). For types I and II, pneumatic dilation, Heller myotomy, and peroral endoscopic myotomy (POEM) work about equally well. For type III, POEM is preferred, because the myotomy can be extended up the spastic segment.[[patel]]</p>
${table("achalasia", "Treatment of achalasia", ["Treatment", "Best for", "Know"], [
    ["Pneumatic dilation", "Types I and II", "Repeat as needed; perforation about 1%"],
    ["Heller myotomy with partial fundoplication", "Types I and II; a large hernia", "The wrap limits reflux after the myotomy[[patel]]"],
    ["POEM", "Type III; also I and II", "Reflux in over 40%: PPI"],
    ["Botulinum toxin", "Unfit for a procedure", "Fades: about 4 in 10 well at 1 year[[patel]]"],
    ["Nitrates or CCB", "Last resort", "Headache and low BP"],
    ["Esophagectomy", "End-stage megaesophagus", "Rare"],
])}
${box("practice", "Reflux that does not respond", `<p>Reflux symptoms that persist on a PPI, with dysphagia to liquids, should raise suspicion of achalasia before anyone considers fundoplication. A wrap around a sphincter that already will not open causes severe dysphagia.</p>`)}
<p>After treatment, check for reflux, and repeat the TBE if symptoms return, since recurrence over years is common. There is no agreed cancer surveillance, so new dysphagia is investigated. Severe chest pain after dilation means perforation until a CT or contrast swallow shows otherwise.</p>
<h4>The other disorders</h4>
<ul>
<li><strong>EGJ outflow obstruction (2):</strong> treat the cause; many settle, and dilation or botulinum toxin is kept for proven obstruction.[[patel]]</li>
<li><strong>Spasm and hypercontractile esophagus (3, 4):</strong> stop opioids and treat reflux first; then calcium channel blockers (CCB), nitrates, or sildenafil, and a low-dose tricyclic for pain. Botulinum toxin or POEM is kept for severe cases.[[patel]]</li>
<li><strong>Ineffective or absent contractility (5):</strong> a PPI, soft moist food, and upright meals; no full fundoplication.[[patel]]</li>
<li><strong>Scleroderma (6):</strong> a PPI and treatment of the disease; avoid fundoplication.</li>
<li><strong>Other secondary causes (7):</strong> treat Chagas disease early, treat the tumor, or stop the drug.</li>
</ul>
`;

export const summary = [
    "A swallow begins with inhibition: NO and VIP open the LES and time the wave, and ACh contracts the muscle.",
    "Achalasia is the loss of inhibitory neurons: a tight LES and no peristalsis, with dysphagia to solids and liquids.",
    "Spasm is premature contraction, hypercontractility is excessive force, and scleroderma is weak muscle with reflux.",
    "EGD first, then manometry: does the LES relax (IRP), is the wave on time (DL), and how strong is it (DCI)?",
    "Achalasia type II responds best and type III least; POEM is preferred for type III.",
    "Persistent reflux symptoms with dysphagia to liquids suggest achalasia, and a fundoplication would make it worse.",
];

export const connections = [
    ["GERD and esophagitis", "Achalasia is often first treated as reflux, and manometry is required before any antireflux surgery."],
    ["Barrett esophagus and esophageal cancer", "Long-standing achalasia raises the risk of squamous cell carcinoma, and a cancer at the junction can mimic it."],
    ["Esophageal disease: comparison and workup", "Motility disorders beside the structural causes of dysphagia."],
    ["Enteric nervous system", "The plexuses and transmitters that time the wave."],
];

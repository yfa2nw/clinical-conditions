// Textbook chapter: Barrett Esophagus and Esophageal Cancer. Marks and helpers as described in gerd-esophagitis.mjs.
import { fig, table, box, term, pageDiagram, flow } from "../kit.mjs";

export const title = "Barrett Esophagus and Esophageal Cancer";
export const blurb = "Two cancers with different causes, sites, and treatments, and the lesion that comes before one of them";

export const sources = { acg: "PMC10259184", sung: "PMC12315794", cancer: "NBK459267", barrett: "NBK430979", esopec: "39842010" };

// Trial and other names that are not abbreviations
export const names = ["ESOPEC"];

export const terms = { EGJ: "Esophagogastric junction", EUS: "Endoscopic ultrasound", "PET-CT": "Positron emission tomography with CT", RFA: "Radiofrequency ablation", ESD: "Endoscopic submucosal dissection", EMR: "Endoscopic mucosal resection", FLOT: "Fluorouracil, leucovorin, oxaliplatin, and docetaxel", "PD-1": "Programmed cell death protein 1", "PD-L1": "Programmed death ligand 1", HER2: "Human epidermal growth factor receptor 2", ALDH2: "Aldehyde dehydrogenase 2", HPV: "Human papillomavirus", TP53: "Tumor protein p53 gene", CDKN2A: "Cyclin-dependent kinase inhibitor 2A gene", T1a: "Tumor confined to the mucosa", T1b: "Tumor into the submucosa" };

export const objectives = [
    "Explain how reflux leads through Barrett esophagus to adenocarcinoma, and how smoke and alcohol lead to squamous cell carcinoma.",
    "Contrast the two cancers by site, geography, risk factors, and response to treatment.",
    "Define Barrett esophagus and plan its surveillance by length and dysplasia.",
    "Explain why depth of invasion decides between endoscopic resection, surgery, and treatment before surgery.",
];

export const opening = `<p>Esophageal cancer is two diseases that share an organ. <strong>Squamous cell carcinoma</strong> arises from the native lining, driven mainly by tobacco and alcohol, and accounts for about 85% of cases worldwide, most of them in eastern Asia and Africa. <strong>Adenocarcinoma</strong> arises in the lower esophagus from <strong>Barrett esophagus</strong>, columnar lining that has replaced squamous lining after years of reflux; it dominates in high-income countries and is rising.[[sung]] Both present late, because the esophagus stretches until the lumen is mostly closed, and both spread early, because the esophagus has lymphatics in its mucosa and no serosa to hold a tumor in.[[sung,cancer]]</p>`;

/* From the first EGD to Barrett surveillance or a stage-based treatment */
const algorithm = flow("cancer-flow", {
    label: "Approach to suspected Barrett esophagus or esophageal cancer",
    cols: [190, 210, 200],
    nodes: [
        { id: "start", c: 1, r: 0, kind: "start", lines: ["Dysphagia with weight loss", "Or bleeding, or screening"] },
        { id: "egd", c: 1, r: 1, kind: "test", lines: ["EGD with biopsy", "Within 2 weeks"] },
        { id: "barrett", c: 0, r: 2, kind: "test", lines: ["Barrett esophagus", "Prague C and M; biopsies"] },
        { id: "survey", c: 0, r: 3, kind: "end", lines: ["Surveil or eradicate", "By length and dysplasia,", "confirmed by a second pathologist"] },
        { id: "cancer", c: 2, r: 2, kind: "test", lines: ["Cancer: CT and PET-CT", "Chest and abdomen"] },
        { id: "distant", c: 2, r: 3, lines: ["Distant spread?"] },
        { id: "eus", c: 1, r: 4, kind: "test", lines: ["EUS", "Depth and nodes; fitness"] },
        { id: "palliate", c: 2, r: 4, kind: "end", lines: ["Palliation", "Drugs and stents"] },
        { id: "stage", c: 1, r: 5, align: "left", kind: "end", lines: ["Treat by depth", "T1a: endoscopic resection", "T1b–T2, no nodes: surgery", "T3, T4a, or nodes:", "treatment, then surgery"] },
    ],
    edges: [["start", "egd"], ["egd", "barrett", "Salmon mucosa"], ["egd", "cancer", "Tumor"], ["barrett", "survey"], ["cancer", "distant"],
        ["distant", "palliate", "Yes"], ["distant", "eus", "No"], ["eus", "stage"]],
});

export const body = `
<h3 id="pathophysiology">Pathophysiology</h3>
<h4>From reflux to adenocarcinoma</h4>
${term("Metaplasia", "Replacement of one mature cell type by another, here squamous by intestinal columnar epithelium.")}
<p>Acid and bile inflame the squamous lining of the lower esophagus. Some people heal it with a different epithelium: columnar cells, then goblet cells, an intestinal pattern that resists acid better ({f:sequence}). This is Barrett esophagus.[[barrett]] It is a field in which cells can acquire mutations, loss of <em>TP53</em> among the earliest, and pass through low-grade and high-grade dysplasia to invasive cancer.[[sung]] Each step is uncommon. Fewer than 5% of people with Barrett esophagus ever develop cancer, at well under 1% a year without dysplasia; confirmed low-grade dysplasia progresses at about 0.7% a year, and high-grade dysplasia much faster.[[barrett,acg]]</p>
${fig("sequence", pageDiagram(0), "From normal lining to adenocarcinoma: squamous layers, then columnar cells with goblet cells (Barrett esophagus), then low-grade dysplasia, then high-grade dysplasia, still above the basement membrane, then cancer through it.")}
<h4>Squamous cell carcinoma</h4>
<p>Squamous cell carcinoma arises from the squamous lining directly, through squamous dysplasia, without a metaplastic step.[[sung]] Tobacco and alcohol act together, and drinkers with inherited variants of the alcohol-processing enzymes, such as a deficient aldehyde dehydrogenase 2 (ALDH2), which makes them flush, carry a higher risk.[[sung]] Chronic injury of any kind, including stasis in achalasia and a caustic stricture, has the same effect over decades.</p>
${table("two", "The two cancers", ["Feature", "Adenocarcinoma", "Squamous cell carcinoma"], [
    ["Where", "Lower third and EGJ", "Middle and upper thirds"],
    ["World", "High-income countries, rising", "About 85% worldwide: eastern Asia and Africa"],
    ["Arises from", "Barrett esophagus, though many show none", "Squamous dysplasia"],
    ["Main risks", "Reflux, obesity, smoking, and male sex", "Smoking and alcohol"],
    ["Cleared by chemoradiation", "About 23%", "About 49%[[sung]]"],
])}
<h4>Why it is found late and spreads early</h4>
<p>Dysphagia appears only once the lumen is narrowed by about half, so most tumors are advanced at diagnosis. Lymphatics begin in the mucosa, so even a tumor that has only reached the submucosa often involves nodes, and with no serosa the tumor reaches neighboring structures easily ({t:two} compares the two cancers).[[cancer,sung]]</p>

<h3 id="etiology">Etiology</h3>
<p>Causes 1–2 lead to adenocarcinoma and 3–6 to squamous cell carcinoma ({f:sites}).</p>
<ul>
<li><strong class="num">1</strong><strong>Reflux and Barrett esophagus.</strong> Long and frequent reflux; longer Barrett segments carry more risk.[[acg]]</li>
<li><strong class="num">2</strong><strong>Obesity, smoking, sex, and age.</strong> Central obesity, smoking, men, over 50, White people, and a family history.[[barrett]]</li>
<li><strong class="num">3</strong><strong>Tobacco and alcohol.</strong> They multiply each other's effect, and ALDH2 deficiency increases it.[[sung]]</li>
<li><strong class="num">4</strong><strong>Chronic injury.</strong> Achalasia, caustic stricture, radiation, and very hot drinks.[[sung]]</li>
<li><strong class="num">5</strong><strong>Inherited and associated disease.</strong> Plummer-Vinson syndrome, tylosis, Fanconi anemia, and a previous head and neck cancer.[[sung]]</li>
<li><strong class="num">6</strong><strong>Diet and environment.</strong> Poor diet and oral hygiene, smoke from cooking fuel, and human papillomavirus (HPV) in some regions.</li>
</ul>
<p>Alcohol is a strong risk for squamous cell carcinoma and little or none for adenocarcinoma, which is the clearest single clue to which cancer a risk factor favors.</p>
${fig("sites", pageDiagram(1), "Where the cancers arise. 1 and 2, adenocarcinoma: the lower third and junction. 3 to 6, squamous cell carcinoma: the middle and upper thirds.")}

<h3 id="clinical">Clinical features and complications</h3>
<p>Barrett esophagus and early cancer are silent. Reflux symptoms may even improve as Barrett esophagus forms. Cancer then announces itself with <strong>progressive, painless dysphagia</strong>, first to solids such as meat and bread, then to liquids over weeks to months, with <strong>weight loss</strong> often greater than the dysphagia explains.[[sung]] Dysphagia with weight loss is cancer until proven otherwise. Bleeding is usually slow, showing as iron deficiency. Odynophagia, or back pain, suggests invasion.</p>
${table("spread", "Signs of local and distant spread", ["Sign", "Means"], [
    ["Hoarseness", "Recurrent laryngeal nerve invaded"],
    ["Cough on swallowing", "A fistula into the airway"],
    ["Supraclavicular node", "Distant nodes"],
    ["Horner syndrome", "Sympathetic chain invaded"],
    ["Hiccups", "Phrenic nerve or diaphragm"],
    ["High Ca2+", "Squamous cell carcinoma secreting parathyroid hormone-related protein"],
])}
<p>Signs of spread follow from what lies beside the esophagus ({t:spread}). <strong>Obstruction and malnutrition</strong> are the main causes of decline. Others are aspiration, a tracheoesophageal fistula (mostly squamous), aortic erosion with massive bleeding, metastases to the liver, lung, and bone, and second cancers of the head, neck, and lung after squamous cell carcinoma, from the same exposures.</p>

<h3 id="diagnosis">Diagnosis</h3>
<p>EGD with biopsy diagnoses both Barrett esophagus and cancer, and the path then divides ({f:algorithm}). Dysphagia or bleeding with weight loss warrants EGD within 2 weeks.</p>
${fig("algorithm", algorithm, "From the first EGD to Barrett surveillance or treatment by stage. Tests are outlined in green, and the end of each path is amber.", "is-wide")}
<h4>Barrett esophagus</h4>
${term("Prague criteria", "C, the circumferential length of Barrett mucosa; M, the maximal length, to the tip of the longest tongue.")}
<p>The diagnosis needs <strong>salmon-colored mucosa extending 1 cm or more above the EGJ, with intestinal metaplasia on biopsy</strong>.[[acg]] The junction is the top of the gastric folds, and the extent is recorded by the Prague criteria ({f:prague}). Biopsies are taken from four quadrants every 2 cm (every 1 cm if dysplasia has been seen), plus any visible lesion. Dysplasia is confirmed by a second expert pathologist, because agreement on low-grade dysplasia is poor and many cases are downgraded on review.[[acg]] Screening once is offered for chronic reflux with 3 or more risk factors: male sex, age over 50, White race, smoking, obesity, or a first-degree relative.[[acg]]</p>
${fig("prague", pageDiagram(2), "Measuring Barrett esophagus by the Prague criteria. A, the EGJ at the top of the gastric folds. B, the C value, the length of salmon mucosa all the way round. C, the M value, the length to the tip of the longest tongue.")}
<h4>Staging cancer</h4>
<p>Once cancer is found, staging chooses the treatment. CT of the chest and abdomen and PET-CT look for distant spread; endoscopic ultrasound (EUS) measures depth and nodes. The key boundary is between the mucosa and the submucosa ({f:depth}). A T1a tumor, confined to the mucosa, rarely involves nodes and can be cured by endoscopic resection. From T1b, nodes become likely.[[sung]] Bronchoscopy is added for tumors at or above the carina, laparoscopy for junctional adenocarcinoma, and testing for HER2, PD-L1, and mismatch repair guides drugs for advanced disease. Fitness (heart, lungs, and nutrition) matters as much as stage.</p>
${fig("depth", pageDiagram(3, { relabel: { D: "A", E: "B", F: "C", G: "D", H: "E" } }), "Depth of invasion. A, T1a: the mucosa, where endoscopic cure is possible. B, T1b: the submucosa, where nodes become likely. C, T2: muscle. D, T3: adventitia. E, T4: a neighboring organ, such as the pleura or pericardium (T4a), or the aorta, spine, or airway (T4b, unresectable).")}
<p>The mimics are peptic stricture (long reflux, weight steady), achalasia (solids and liquids from the start), EoE (young, atopic, impaction), cancer of the gastric cardia, leiomyoma (a smooth bulge under normal mucosa, examined by EUS and not biopsied), and lung cancer or nodes pressing from outside. For the cause, ask about reflux, obesity, smoking, and family (1–2), pack-years, alcohol, and flushing (3), achalasia, caustic, or radiation (4), iron deficiency, the palms and soles, and the head and neck (5), and origin, diet, and fuel (6).</p>

<h3 id="treatment">Treatment</h3>
<p>Barrett esophagus is watched or ablated by its dysplasia, cancer confined to the mucosa is removed through the endoscope, deeper cancer needs surgery with chemotherapy or chemoradiation, and advanced cancer is palliated.</p>
<h4>Barrett esophagus</h4>
<p>Everyone with Barrett esophagus takes a PPI at least once daily. Antireflux surgery does not prevent cancer better than a PPI does.[[acg]] Surveillance and treatment then follow the most advanced change found ({t:barrett}).</p>
${table("barrett", "Managing Barrett esophagus (ACG 2022)", ["If there is", "Then"], [
    ["No dysplasia, under 3 cm", "EGD every 5 years"],
    ["No dysplasia, 3 cm or more", "EGD every 3 years"],
    ["Indefinite for dysplasia", "Twice-daily PPI, and repeat within 6 months"],
    ["Confirmed low-grade dysplasia", "Endoscopic eradication, or surveillance every 12 months"],
    ["High-grade dysplasia or intramucosal cancer", "Resect any visible lesion, then ablate the rest (radiofrequency ablation, RFA)"],
    ["After eradication", "Surveillance continues"],
])}
<h4>Cancer</h4>
<p>Treatment follows depth and nodes ({t:cancer}). Before surgery, adenocarcinoma is now treated with chemotherapy given before and after the operation (FLOT): in the ESOPEC trial, 57% were alive at 3 years against 51% with chemoradiation first.[[esopec]] Squamous cell carcinoma responds well to chemoradiation, which clears about half, so chemoradiation alone is an option when it clears the tumor, and definitive chemoradiation is used for the upper third, where surgery is hardest.[[sung]]</p>
${table("cancer", "Treatment by stage", ["Stage", "Adenocarcinoma", "Squamous cell carcinoma"], [
    ["T1a", "Endoscopic resection", "Endoscopic resection (endoscopic submucosal dissection, ESD)"],
    ["T1b–T2, no nodes", "Esophagectomy", "Esophagectomy"],
    ["T3, T4a, or nodes", "FLOT before and after surgery", "Chemoradiation then surgery, or chemoradiation alone if it clears"],
    ["Residual after treatment and surgery", "Nivolumab for 1 year", "Nivolumab for 1 year"],
    ["Metastatic", "Chemotherapy with a PD-1 inhibitor; trastuzumab if HER2", "Chemotherapy with a PD-1 inhibitor"],
])}
${box("practice", "Swallowing comes first", `<p>Obstruction drives the decline, so swallowing and nutrition are managed from the start: a dietitian early, a feeding tube before treatment when needed, and a metal stent or radiotherapy to open the lumen in palliation. A fistula is sealed with a covered stent.</p>`)}
<p>The outlook depends on stage: about 45–50% are alive at 5 years when the cancer is confined, 20–30% with regional spread, and under 5% with distant spread. Treating the cause continues alongside: a PPI (1), weight loss and stopping smoking (2), stopping tobacco and alcohol (3), treating achalasia and dilating and watching strictures (4), iron and a head and neck examination (5), and diet, oral care, and cooler drinks (6).</p>
`;

export const summary = [
    "Squamous cell carcinoma (middle and upper thirds) follows tobacco and alcohol; adenocarcinoma (lower third) follows reflux through Barrett esophagus.",
    "Barrett esophagus is salmon mucosa 1 cm or more above the EGJ with intestinal metaplasia, measured by the Prague criteria.",
    "Without dysplasia, cancer risk is well under 1% a year; surveillance is every 3–5 years by length, and dysplasia is eradicated.",
    "Cancer presents late with progressive dysphagia and weight loss, and spreads early through mucosal lymphatics.",
    "T1a cancer can be resected through the endoscope; deeper cancer needs surgery, with FLOT for adenocarcinoma or chemoradiation for squamous cell carcinoma.",
    "Swallowing and nutrition are managed from the start.",
];

export const connections = [
    ["GERD and esophagitis", "Reflux, and the healing that produces Barrett esophagus."],
    ["Esophageal motility disorders", "Achalasia raises the risk of squamous cell carcinoma, and junctional cancer mimics achalasia."],
    ["Gastric tumors", "Cancer of the cardia overlaps with junctional adenocarcinoma."],
    ["Esophageal disease: comparison and workup", "Cancer among the other causes of dysphagia."],
];

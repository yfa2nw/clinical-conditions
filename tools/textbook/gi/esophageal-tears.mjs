// Textbook chapter: Esophageal Tears and Varices. Marks and helpers as described in gerd-esophagitis.mjs.
import { fig, table, box, term, pageDiagram, flow } from "../kit.mjs";

export const title = "Esophageal Tears and Varices";
export const blurb = "A wall that splits under pressure, and veins that burst under it";

export const sources = { baveno: "PMC11090185", mw: "NBK538190", boerhaave: "NBK430808", perforation: "NBK532298", varices: "NBK448078", esge: "26862844" };

export const terms = { HVPG: "Hepatic venous pressure gradient", NSBB: "Nonselective β-blocker", TIPS: "Transjugular intrahepatic portosystemic shunt", NO: "Nitric oxide", ICU: "Intensive care unit", CXR: "Chest x-ray", NPO: "Nil per os: nothing by mouth" };

export const equations = [
    { name: "Hepatic venous pressure gradient", math: ["HVPG", null, "wedged − free pressure"], use: "Wedged minus free hepatic venous pressure, an estimate of portal pressure in mmHg. Varices form at 10 or more and bleed at 12 or more.", at: "pathophysiology" },
    { name: "Wall tension of a varix (Laplace)", math: ["T", ["P × r", "w"], ""], mention: "Laplace", use: "T, wall tension; P, pressure inside the varix; r, its radius; w, wall thickness. Large, thin-walled varices under high pressure burst.", at: "pathophysiology" },
];

export const objectives = [
    "Explain how retching, instruments, and portal hypertension each break the esophageal wall, and to what depth.",
    "Tell a Mallory-Weiss tear, a perforation, and a variceal bleed apart at the bedside.",
    "Choose between EGD and CT as the first test, and explain why.",
    "Treat variceal bleeding in order, and prevent the first and the next bleed.",
];

export const opening = `<p>The esophagus can fail suddenly in two ways. It can <strong>tear</strong>, when pressure rises faster than the wall can stretch or an instrument breaks it, and the depth of the tear decides whether it bleeds or leaks. Or its <strong>veins</strong> can burst, when portal hypertension forces blood through the submucosal veins of the lower esophagus until they balloon into varices. A shallow tear that bleeds, a full-thickness one that leaks, and a varix that ruptures look alike only in that each follows a trigger; their courses and treatments differ completely.[[perforation,varices]]</p>
<p>A simple rule frames the chapter. Bleeding without pain suggests a tear or a varix, and pain without much bleeding suggests a perforation.</p>`;

/* Bleed or leak: the first decision */
const algorithm = flow("tears-flow", {
    label: "Approach to hematemesis or chest pain after vomiting or a procedure",
    cols: [190, 210, 200],
    nodes: [
        { id: "start", c: 1, r: 0, kind: "start", lines: ["Hematemesis, or pain after", "vomiting or a procedure"] },
        { id: "resus", c: 1, r: 1, kind: "treat", lines: ["Resuscitate", "Airway; hemoglobin 70–80 g/L"] },
        { id: "leak", c: 1, r: 2, lines: ["Pain, crepitus, or effusion?", "Signs of a leak"] },
        { id: "ct", c: 0, r: 3, kind: "test", lines: ["CT with oral", "water-soluble contrast"] },
        { id: "perf", c: 0, r: 4, kind: "end", lines: ["Leak: perforation", "NPO, ABX, drain, surgeon"] },
        { id: "liver", c: 2, r: 3, lines: ["Liver disease likely?", "Stigmata, known cirrhosis"] },
        { id: "drugs", c: 2, r: 4, kind: "treat", lines: ["Vasoactive drug", "and ceftriaxone first"] },
        { id: "egd", c: 1, r: 4, kind: "test", lines: ["EGD", "After resuscitation"] },
        { id: "varix", c: 2, r: 5, kind: "end", lines: ["Varices: band", "Pre-emptive TIPS if high risk"] },
        { id: "tear", c: 1, r: 5, kind: "end", lines: ["Mallory-Weiss tear: PPI;", "clip if bleeding. Or an ulcer"] },
    ],
    edges: [["start", "resus"], ["resus", "leak"], ["leak", "ct", "Yes"], ["ct", "perf"], ["leak", "liver", "No: a bleed"],
        ["liver", "drugs", "Yes"], ["liver", "egd", "No"], ["drugs", "varix", "EGD within 12 hours"], ["egd", "tear"]],
});

export const body = `
<h3 id="pathophysiology">Pathophysiology</h3>
<h4>How deep it goes</h4>
<p>A <strong>Mallory-Weiss tear</strong> is a lengthwise split of the mucosa, usually 1–2 cm, at or just below the junction. During forceful retching, intragastric pressure rises abruptly, and the shear between opposing contractions tears the lining; if it reaches submucosal vessels, it bleeds.[[mw]] A <strong>perforation</strong> goes through every layer ({f:depth}). In <strong>Boerhaave syndrome</strong>, vomiting against a cricopharyngeus that fails to relax drives intraesophageal pressure so high that the wall bursts, typically on the left posterolateral side 2–3 cm above the junction, where the wall is weakest.[[boerhaave]] Air, food, and acid reach the mediastinum with no serosa to seal them, and mediastinitis follows within hours. Between these lies the <strong>intramural hematoma</strong>, blood splitting the mucosa from the muscle, usually after anticoagulants or instruments, which settles on its own.</p>
${fig("depth", pageDiagram(0), "Depth of tears, and where varices sit. A, Mallory-Weiss tear: mucosa, into submucosal vessels. B, intramural hematoma: blood splits mucosa from muscle. C, perforation: all layers. D, varix: a dilated submucosal vein bulging into the lumen, with a red spot where its wall thins.")}
<h4>Why varices form</h4>
${term("Portal hypertension", "Increased pressure in the portal vein, measured as an HVPG above 5 mmHg.")}
<p>Portal pressure rises through two mechanisms ({f:varices}). <strong>Resistance</strong> increases inside the cirrhotic liver, from fibrosis and from too little NO in the sinusoids. <strong>Flow</strong> increases too, because NO dilates the splanchnic arteries and pours more blood into the portal system.[[varices]] The portal system has no valves, so blood finds other routes back to the heart. One runs through the left gastric vein into the submucosal veins of the lower esophagus and on to the azygos vein, and these veins swell into varices. Varices form when the hepatic venous pressure gradient (HVPG) reaches 10 mmHg and bleed at 12 or more.[[baveno]]</p>
${fig("varices", pageDiagram(1, { relabel: { E: "A", F: "B", G: "C", H: "D" } }), "Why varices form. A, the liver resists flow. B, splanchnic vasodilation adds flow, and portal pressure rises. C, blood backs up through the left gastric vein. D, submucosal veins of the lower esophagus swell, and drain to the azygos vein.")}
${box("mechanism", "What makes a varix burst", `<p>By the law of Laplace, the tension in a varix's wall rises with the pressure inside it and with its radius, and falls with the thickness of its wall. A large varix under high pressure, thinned to a red spot, is the one that ruptures. The other risks follow the same logic: Child-Pugh C liver disease, active drinking, and a high HVPG.[[varices,baveno]]</p>`)}

<h3 id="etiology">Etiology</h3>
<p>Causes 1–4 tear the wall, and causes 5–6 produce varices ({f:sites}).</p>
<ul>
<li><strong class="num">1</strong><strong>Mallory-Weiss tear.</strong> Retching, from alcohol (50–70%), pregnancy, bulimia, or chemotherapy; also cough, straining, or endoscopy.[[mw]]</li>
<li><strong class="num">2</strong><strong>Boerhaave syndrome.</strong> Forceful vomiting, often after a large meal and alcohol; also lifting, childbirth, or seizure. About 15% of perforations.[[boerhaave]]</li>
<li><strong class="num">3</strong><strong>Iatrogenic perforation.</strong> The most common cause of perforation: dilation, stenting, resection, or an echo probe.[[perforation]]</li>
<li><strong class="num">4</strong><strong>Foreign body, caustic, or trauma.</strong> A fish bone, button battery, caustic, stab wound, or tumor. Objects lodge at the three narrow points.[[esge]]</li>
<li><strong class="num">5</strong><strong>Varices from cirrhosis.</strong> Most varices: alcohol, viral, and steatotic liver disease.</li>
<li><strong class="num">6</strong><strong>Varices without cirrhosis.</strong> Portal or splenic vein thrombosis, schistosomiasis, and Budd-Chiari syndrome. Isolated gastric varices with a normal liver suggest splenic vein thrombosis, as after pancreatitis.</li>
</ul>
${fig("sites", pageDiagram(2), "Where the esophagus tears. 1, Mallory-Weiss at the junction, mostly just below it. 2, Boerhaave, left posterolateral, 2–3 cm above the junction. 3, iatrogenic, at the pharynx and lower end. 4, foreign body, at a narrow point. 5 and 6, varices in the lower esophagus (not numbered in the drawing).")}

<h3 id="clinical">Clinical features and complications</h3>
<p>Each presents differently ({t:apart}). A Mallory-Weiss tear is retching followed by blood, little pain, and a bleed that stops in most. A perforation is sudden, severe pain with little blood, and it kills if diagnosed late; in 25–45% there is no clear trigger. A variceal bleed is large, painless, and without warning, in someone with signs of liver disease.</p>
${table("apart", "Telling them apart", ["Feature", "Mallory-Weiss", "Perforation", "Varices"], [
    ["Before", "Retching, then blood", "Vomiting or an instrument; none in 25–45%", "Liver disease; no warning"],
    ["Pain", "Little", "Severe, sudden", "None"],
    ["Blood", "Small to moderate", "Little", "Large"],
    ["Signs", "Few", "Crepitus, fever, shock, effusion", "Jaundice, spider nevi, ascites, spleen"],
    ["Course", "Stops in most", "Death if delayed", "Each bleed may kill; rebleeds"],
])}
<p>A perforation's signs depend on its level. In the neck it causes pain, hoarseness, and crepitus, and is the mildest. In the chest it causes retrosternal pain, with a left effusion when low and a right one when midthoracic, because the lower esophagus lies against the left pleura. In the abdomen it causes a rigid abdomen and back or shoulder pain.[[boerhaave]] The <strong>Mackler triad</strong> of vomiting, chest pain, and subcutaneous emphysema is classic but seldom complete, and the <strong>Hamman sign</strong> is a crunch heard with each heartbeat.</p>
<p>The complications follow from blood loss or contamination. Varices cause hemorrhagic shock, hepatic encephalopathy (blood in the gut is a protein load), acute kidney injury, infection, and rebleeding, most within 6 weeks. Perforation causes mediastinitis, empyema, and sepsis, and late fistula and stricture. Variceal bleeding carries a mortality of 10–20% at 6 weeks.[[varices]]</p>

<h3 id="diagnosis">Diagnosis</h3>
<p>Airway and circulation come before any test. The first decision is whether this is a bleed or a leak: <strong>bleeding goes to EGD</strong>, after resuscitation and within 12 hours if varices are likely, while a <strong>suspected perforation goes to CT</strong> with oral water-soluble contrast first.[[baveno,perforation]] {f:algorithm} sets out the path.</p>
${fig("algorithm", algorithm, "Bleed or leak: the first decision. Tests are outlined in green, treatments are filled, and the end of each path is amber.", "is-wide")}
<h4>Perforation</h4>
<p>CT shows air, fluid, and the leak, and is the best first test. A chest x-ray (CXR) may show pneumomediastinum, an effusion, or the V sign, streaks of air behind the heart shaped like a V, but it can be normal early. A contrast swallow (water-soluble first, then barium if negative) misses 10–38%. Pleural fluid with a pH below 6, high amylase, or food particles points to a leak. EGD is used only when the answer is unclear or to treat.[[perforation,boerhaave]]</p>
<h4>Bleeding</h4>
<p>EGD shows a longitudinal tear at the junction, or varices with red marks. The bloods support it: hemoglobin lags behind blood loss, low platelets suggest portal hypertension, and a high urea for the creatinine suggests blood digested in the gut. The INR does not predict bleeding in cirrhosis. After a variceal bleed, Doppler or CT looks for portal vein thrombosis and liver cancer. The mimics are a peptic ulcer (the most common upper GI bleeding), acute coronary syndrome, aortic dissection, pancreatitis, spontaneous pneumomediastinum, an aortoenteric fistula, and swallowed blood from a nosebleed.</p>
${table("screen", "Who needs EGD to look for varices (Baveno VII)", ["If there is", "Then"], [
    ["Compensated cirrhosis, already on an NSBB", "No EGD needed"],
    ["Cannot take an NSBB, with liver stiffness 20 kPa or more or platelets 150 × 10⁹/L or less", "EGD"],
    ["Ascites, not on an NSBB", "EGD"],
    ["Stiffness below 20 kPa and platelets above 150 × 10⁹/L", "High-risk varices unlikely"],
])}
<p>In cirrhosis without a bleed, the question is who needs screening ({t:screen}). Anyone already taking a nonselective β-blocker (NSBB) for portal hypertension is protected whatever the varices look like, so the scope is kept for those who cannot take one.[[baveno]] The cause is sought in parallel: why the vomiting (pregnancy test, alcohol, glucose) (1), a recent procedure (3), the object and time (4), liver tests, ultrasound, and viral serology (5), and Doppler, a clotting screen, and travel (6).</p>

<h3 id="treatment">Treatment</h3>
<p>Resuscitate first: secure the airway if the patient is drowsy or vomiting blood, and transfuse to a hemoglobin of 70–80 g/L, no higher, because overtransfusion raises portal pressure. Then treat by type.[[baveno,varices]]</p>
<h4>Variceal bleeding</h4>
<p>Drugs, antibiotics, and banding are given together, in order ({t:bleed}). Vasoactive drugs lower portal pressure before the scope; ceftriaxone prevents infection, which follows in up to two-thirds of variceal bleeds.[[varices,baveno]]</p>
${table("bleed", "Variceal bleeding (Baveno VII)", ["Step", "Treatment"], [
    ["1. Before EGD", "Terlipressin, octreotide, or somatostatin at once, for 2–5 days; ceftriaxone; erythromycin once to clear the stomach, unless the QT is long"],
    ["2. Do not", "Give fresh frozen plasma or tranexamic acid, or chase the INR"],
    ["3. EGD within 12 hours", "Band esophageal varices; glue gastric varices"],
    ["4. High risk (Child-Pugh C under 14, or B over 7 bleeding at EGD)", "Pre-emptive TIPS within 72 hours, best within 24"],
    ["5. Uncontrolled", "Balloon tamponade or a stent as a bridge, then TIPS"],
    ["6. Encephalopathy", "Lactulose, to prevent or treat"],
    ["7. Afterward", "NSBB and repeat banding; TIPS if it rebleeds"],
])}
<p><strong>Before the first bleed</strong>, clinically significant portal hypertension is treated with an NSBB, carvedilol preferred over propranolol or nadolol because it lowers the HVPG more.[[varices,baveno]] Banding replaces it when high-risk varices are present and an NSBB is not possible. The NSBB is reduced or stopped with ascites and a systolic BP below 90 mmHg, or hepatorenal syndrome.</p>
${box("differ", "Guidelines differ", `<p>Baveno VIII appeared in late 2026 and revises some cutoffs; this chapter follows Baveno VII, so check the newer consensus where a number decides management.</p>`)}
<h4>Tears</h4>
<ul>
<li><strong>Mallory-Weiss tear (1):</strong> most stop bleeding, and need only a PPI and an antiemetic. Active bleeding, a visible vessel, or a clot is clipped or banded, with or without adrenaline; failure goes to embolization or surgery. Treat the cause of the vomiting.[[mw]]</li>
<li><strong>Perforation (2, 3):</strong> all patients are NPO, with antibiotics and an antifungal, a PPI, drainage of collections, nutrition, a surgeon, and the ICU. A small, contained, early leak in a stable patient may be managed without surgery, or with a clip or stent. One found within 24 hours in a healthy wall is repaired primarily; a late one, with dead tissue or a diseased esophagus, is drained, stented, diverted, or resected. Cervical leaks usually heal with drainage.[[perforation,boerhaave]]</li>
<li><strong>Foreign body (4):</strong> a button battery or sharp object is removed within 2–6 hours.[[esge]]</li>
</ul>
<p>Varices also need their cause treated: the liver disease and alcohol, with transplant referral (5), and the thrombosis or schistosomiasis, with splenectomy or embolization for splenic vein thrombosis (6).</p>
`;

export const summary = [
    "Bleeding without pain suggests a tear or varix; pain without much bleeding suggests a perforation.",
    "A Mallory-Weiss tear is mucosal and usually stops; a perforation crosses every layer and reaches the mediastinum within hours.",
    "Varices form when resistance and splanchnic flow raise portal pressure, at an HVPG of 10 mmHg, and bleed at 12.",
    "Bleeding goes to EGD after resuscitation; a suspected perforation goes to CT first.",
    "Variceal bleeding: vasoactive drug, ceftriaxone, and banding within 12 hours, with pre-emptive TIPS for high risk.",
    "An NSBB, carvedilol preferred, prevents the first bleed and, with banding, the next.",
];

export const connections = [
    ["Portal hypertension and ascites", "The pressure behind the varices, and its other consequences."],
    ["Cirrhosis", "The most common cause of varices, and the Child-Pugh class that sets the risk."],
    ["Localizing GI bleeding", "Where an upper GI bleed comes from, and how to tell."],
    ["Gastritis and peptic ulcer disease", "The most common cause of upper GI bleeding."],
];

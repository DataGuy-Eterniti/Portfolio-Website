export const questions = [
  ['When is a good score a wrong answer?', 'Aggregate accuracy can hide a model that never finds the patients. I look for the split, threshold or metric that makes a result look better than it is.', ['neurofusion-sz', 'bxaic']],
  ['Do models know where their data came from?', 'Language models apply leakage rules when the code cues them, and miss the same leak when it arrives inside a file. I build evaluations that separate the two.', ['neuroleak']],
  ['How do you make a small model safer without making it useless?', 'Preference tuning, activation steering and red-teaming on small open-weights models, always measured against benign requests.', ['tiny-aya']],
  ['Who has to approve what an agent does?', 'Permission belongs in code and with people, not in the prompt. I build gates, evidence checks and refusals that hold when the model is wrong.', ['omnihermes', 'axiom', 'bridger']],
];

export const manuscripts = [
  ['Effect of Ethanolic Extract of <i>Solanum aethiopicum</i> on Lipid Profile and Cardiovascular Risk Biomarkers in Metabolic-Syndrome-Induced Wistar Rats', 'Manuscript under review'],
  ['Antioxidant and Anti-inflammatory Effects of <i>Hibiscus sabdariffa</i> and <i>Syzygium aromaticum</i> in Healthy Wistar Rats', 'Manuscript under review'],
];

export const writing = [
  ['Calibrated Safety Alignment and Layer-Targeted Steering for Cohere Tiny Aya', 'Technical article, Hugging Face, November 2026. Not peer reviewed.', 'https://huggingface.co/blog/Eterniti/tiny-aya-safety-alignment-steering'],
  ['B-XAIC reproduction and robustness report', 'Research report, NeurIPS 2026 reproduction hackathon. Preliminary, not peer reviewed.', 'https://github.com/DataGuy-Eterniti/bxaic-repro-neurips2026/blob/main/reports/REPORT.md'],
];

export const talks = [
  ['The African AI Compute Divide: Infrastructure, Affordability, and a Framework for Measuring Research Compute Accessibility', 'Howard University African Studies International Conference, February 2027', 'Accepted for presentation'],
  ['Toward Reproducible Deep Learning Pipelines for Schizophrenia Detection from Structural MRI', 'International Research Conference on Neurohealth, 2026', 'Abstract accepted, subject to revisions'],
];

export const appearances = [
  ['Metabolism Meets Money', 'Invited speaker, Nigerian Society of Biochemistry Students, Lagos State University. Online, 8 May 2026.'],
  ['Biochem Empower and Lead: The Growth Lab', 'Speaker, Nigerian Society of Biochemistry Students, University of Ilorin. Online, April 2026.'],
];

export const artifacts = [
  ['NaijaScamBench', '180 shareable messages for testing scam detection in Nigerian contexts', 'Dataset', 'https://huggingface.co/datasets/Eterniti/NaijaScamBench'],
  ['curated-cohere-safety-dpo', '80 preference pairs with provenance manifest', 'Dataset', 'https://huggingface.co/datasets/Eterniti/curated-cohere-safety-dpo'],
  ['tiny-aya-safety-audit-logs', 'Outputs and pass/fail logs from 47 red-team checks', 'Dataset', 'https://huggingface.co/datasets/Eterniti/tiny-aya-safety-audit-logs'],
  ['tiny-aya-safety-dpo-adapter', 'LoRA adapter for Cohere Tiny Aya Earth', 'Model', 'https://huggingface.co/Eterniti/tiny-aya-safety-dpo-adapter'],
  ['neuroleak-eval', 'Six tasks, code-based grader and full model transcripts', 'Evaluation', 'https://github.com/DataGuy-Eterniti/neuroleak-eval'],
];

// The research carousel on the home page.
// word: shown large when there is no published figure to use.
export const deck = [
  { title: 'NeuroFusion-SZ', status: 'Independent research, ongoing', image: 'neurofusion-participants', text: 'Schizophrenia classification from structural MRI, and why a 0.80 ROC-AUC was not a working classifier.', link: ['Read the case study', '~/work/neurofusion-sz/'] },
  { title: 'Garden egg and heart risk', status: 'Manuscript under review', word: 'Lipids', text: manuscripts[0][0] + '. Not yet published.', link: ['See all manuscripts', '~/research/'] },
  { title: 'Tiny Aya safety steering', status: 'Technical article, November 2026', image: 'tiny-aya-steering', text: 'Calibrated safety alignment and layer-targeted steering for a 3.35B multilingual model. Not peer reviewed.', link: ['Read the case study', '~/work/tiny-aya/'] },
  { title: 'The African AI compute divide', status: 'Accepted, February 2027', word: 'Compute', text: talks[0][0] + '. ' + talks[0][1] + '.', link: ['See all conferences', '~/research/'] },
  { title: 'B-XAIC reproduction', status: 'Reproduction study, preliminary', image: 'bxaic-controls', text: 'A molecular explainability benchmark, reproduced across 210,000 evaluations. Random noise scored as well as its best explainer on one metric.', link: ['Read the case study', '~/work/bxaic/'] },
  { title: 'Hibiscus and clove', status: 'Manuscript under review', word: 'Hibiscus', text: manuscripts[1][0] + '. Not yet published.', link: ['See all manuscripts', '~/research/'] },
  { title: 'Reproducible MRI pipelines', status: 'Abstract accepted, subject to revisions', word: 'MRI', text: talks[1][0] + '. ' + talks[1][1] + '.', link: ['See all conferences', '~/research/'] },
];

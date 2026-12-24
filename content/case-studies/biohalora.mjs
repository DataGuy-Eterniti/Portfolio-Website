export default {
  lede: 'Can a small language model learn to solve biochemistry problems if every training answer is checked by an independent solver? On my test, barely.',
  facts: { Role: 'Team lead', Context: 'Halo post-training competition 2026, run by White Circle', Model: 'Qwen3-4B-Instruct with a LoRA adapter', Training: '2,000 synthetic problems, one H200 GPU', 'AI assistance': 'Used and disclosed in the project README' },
  figure: ['biohalora-performance', 2400, 1350, 'Bar chart of accuracy for the base model and two trained versions. On scientific sets all are near 8 to 11 percent. On general reasoning the second version reaches about 23 percent against 2 percent for the base.', 'Exploratory sets, base model against two trained versions. The large gain is in general reasoning, not in science.'],
  sections: [
    ['What I built', `<p>I used Halo, White Circle’s open-source training framework, unchanged. My work is the layer on top: a generator for five kinds of biochemical problem, a reference solver that recomputes every answer with units, a frozen test set, and paired evaluation.</p>`],
    ['The confirmatory result', `<div class="table-wrap"><table><thead><tr><th scope="col">Model</th><th scope="col">Accuracy, 100 frozen items</th></tr></thead><tbody><tr><th scope="row">Base Qwen3-4B</th><td>9.00%</td></tr><tr><th scope="row">BioHaloRa-V2</th><td>10.33%</td></tr></tbody></table></div><p>The gain of 1.33 points changed sign across three inference seeds, from −1.0 to +4.0. I do not claim a significant improvement.</p>`],
    ['Where it fails', `<p>The trained model scored 0% on acid–base and enzyme-kinetics items. With tools and the solver it reached 100% on a separate 20-item sample, but that measures the solver, not the model.</p>`],
  ],
  figures: [['biohalora-domains', 3000, 1350, 'Heat map of accuracy change by domain. Most scientific domains are within a few points of zero; thermodynamics gains 0.13 on the challenge set.', 'Change in accuracy by domain against the base model.']],
  limits: ['Problems are synthetic templates and say nothing about clinical or laboratory accuracy.', 'The frozen set uses new numbers from the same problem families, not new kinds of problem.', 'Not for medical or diagnostic use.'],
  links: { 'Model card': 'https://huggingface.co/Eterniti/BioHaloRa-V2', 'Evaluation set': 'https://huggingface.co/datasets/Eterniti/BioHaloRa-confirmatory', Demo: 'https://huggingface.co/spaces/Eterniti/BioHaloRa-demo', 'Fork of Halo': 'https://github.com/DataGuy-Eterniti/halo' },
};

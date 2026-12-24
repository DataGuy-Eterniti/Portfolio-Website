export default {
  lede: 'Three containerised systems for the AMD AI League: one reads licence plates and road signs, one answers questions about mixed documents, and one finds facts on live websites.',
  facts: { Role: 'Solo entrant', Context: 'AMD AI League 2026', Hardware: 'AMD Instinct MI300X and Radeon PRO W7900D', Tools: 'ROCm, PyTorch, Docker, Qwen3 models, BM25', 'AI assistance': 'ChatGPT, disclosed in the repository' },
  sections: [
    ['Recorded results', `<div class="table-wrap" tabindex="0" role="region" aria-label="Recorded results"><table><thead><tr><th scope="col">System</th><th scope="col">Check</th><th scope="col">Speed</th><th scope="col">Peak GPU memory</th></tr></thead><tbody><tr><th scope="row">Reading plates and signs</th><td>10 of 10 public samples</td><td>0.26 to 0.46 s per image</td><td>18.8 GB</td></tr><tr><th scope="row">Document questions</th><td>10 of 10, exact citations</td><td>1.0 to 1.9 s per question</td><td>20.0 GB</td></tr><tr><th scope="row">VeriTrace web answers</th><td>23 of 23 local tests</td><td>2.60 s per model request</td><td>Not recorded</td></tr></tbody></table></div><p>The first two ran on an AMD Instinct MI300X with ROCm 10.0. VeriTrace ran on a 48 GB Radeon PRO W7900D with ROCm 7.2.</p>`],
    ['Answers that carry their evidence', `<p>The document system returns only the files needed to support an answer. VeriTrace returns source URLs with each answer, and declines to answer when the page does not support one.</p>`],
    ['Working in ROCm', `<p>Many Python packages install the CUDA build of PyTorch by default, which quietly removes AMD GPU support. I pin the ROCm build and check it before each run, load the model once, and warm the GPU before the first request.</p>`],
    ['Built to keep running', `<p>Models stay loaded between requests, unreadable files are parsed in isolated workers so one bad document cannot stop the rest, and rule-based fallbacks keep the output format predictable.</p>`],
  ],
  demo: ['veritrace', 'veritrace-demo', 960, 720, 'VeriTrace build log, 56 seconds', 'Building VeriTrace on an AMD GPU, with captions on screen. No sound.'],
  limits: ['Ten public samples are a check, not a benchmark. Hidden competition scores are not reported here.', 'VeriTrace GPU timings come from an earlier revision. The README records the corrected container as not yet verified on a GPU.'],
  links: { Repository: 'https://github.com/DataGuy-Eterniti/knight-eterniti' },
};

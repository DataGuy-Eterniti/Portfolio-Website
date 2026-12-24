export default {
  lede: 'A patch that passes the tests can still be wrong. Axiom retrieves evidence, proposes a repair, asks a person, then checks behaviour the patch was never shown.',
  facts: { Role: 'Sole author', Context: 'Infer-a-Thon 2026, Agentic Engineering track', Models: 'bge-m3, Qwen3 Reranker, Qwen3.5-4B through Superlinked SIE', Tools: 'Python, Docker, AST analysis', 'AI assistance': 'Used and documented in the repository' },
  figure: ['axiom-controls', 2415, 1326, 'Matrix of three candidates. The original defect fails both checks. A hardcoded repair passes regression but fails independent checks and is rejected. A general repair passes both and is accepted.', 'The hardcoded repair passes regression and is still rejected.'],
  sections: [
    ['The control experiment', `<p>I ran three versions of one function against the same protected contract: the original bug, a repair that hardcodes the expected answer, and a general repair. Regression tests accepted the hardcoded version. Independent behavioural checks rejected it.</p>`],
    ['One repair, followed closely', `<p>In a live run the model produced a correct function and then repeated it eight times until it hit the token limit. Axiom recovered a single copy by comparing syntax trees, with no further model calls. After I approved it, the repair passed both sets of checks in a network-disabled container.</p><p>The bug was an order total that ignored quantities. The original failed output is preserved next to the recovered one.</p>`],
  ],
  limits: ['One recovered repair has been verified. That is a demonstration, not a success rate.', 'The live end-to-end run did not succeed without recovery.', 'Experiments use small synthetic examples, and retrieval was tested on three documents.', 'Candidate code and checks share an interpreter, so this is not a defence against adversarial code.'],
  links: { 'Evidence explorer': 'https://axiom-one-eta.vercel.app', Repository: 'https://github.com/DataGuy-Eterniti/axiom', Limitations: 'https://github.com/DataGuy-Eterniti/axiom/blob/main/research/LIMITATIONS.md' },
};

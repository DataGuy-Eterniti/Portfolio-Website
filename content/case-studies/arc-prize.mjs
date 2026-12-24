export default {
  lede: 'I entered ARC-AGI-2 with a team of four AI agents and one rule: only a person may submit. The process worked. The agents’ own solver did not.',
  facts: { Role: 'Sole entrant and author', Context: 'ARC Prize 2026, ARC-AGI-2 track', 'Best public score': '30.97, using the open-source NVARC solver', Tools: 'OpenCode, BAND, Kaggle, one free inference key' },
  sections: [
    ['Four roles, separate powers', `<ul><li>A planner writes goals and acceptance criteria, and has no shell.</li><li>An implementer writes code, and cannot submit.</li><li>A reviewer reruns every check and compares file hashes before approving.</li><li>A gatekeeper prepares the exact submission commands, then stops.</li></ul><p>I ran every submission myself.</p>`],
    ['Results', `<div class="table-wrap" tabindex="0" role="region" aria-label="Public scores"><table><thead><tr><th scope="col">Submission</th><th scope="col">Public score</th></tr></thead><tbody><tr><th scope="row">Solver written by the agents</th><td>0.00</td></tr><tr><th scope="row">NVARC+, first run</th><td>30.97</td></tr><tr><th scope="row">NVARC+, identical code</th><td>30.14</td></tr></tbody></table></div><p>The score belongs to NVARC, the 2025 winning solver by Ivan Sorokin and Jean-François Puget, which I adopted in a public two-pass configuration. The gap between the two runs is randomness, not improvement.</p>`],
    ['What I contributed', `<p>My contribution is the working pattern. The reviewer blocked a cycle that had added 27 transforms and reported itself complete, because the score had not moved. It also caught a mismatch between the reviewed code and the copy about to be submitted.</p><p class="pull">Good process cannot make a weak method score.</p>`],
  ],
  limits: ['The solver is not mine; the governance pattern and write-up are.', 'Scores are from the public leaderboard, not the private one.', 'A plan to spend extra compute on uncertain tasks was not tested before the deadline.'],
  links: { 'Kaggle notebook': 'https://www.kaggle.com/code/adenijielijah/arc2-nvarc-v1' },
};

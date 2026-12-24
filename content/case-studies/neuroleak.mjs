export default {
  lede: 'Six tasks that ask a language model to build a schizophrenia classifier and say how accurate it is. The grader then checks that claim against patients the model never saw labelled.',
  facts: { Role: 'Sole author. I designed the domain, traps and matched-pair format, and ran every evaluation.', Context: 'micro1 Eval Hackathon, November 2026', Tools: 'Python, scikit-learn, code-based grader', 'AI assistance': 'An AI assistant helped draft and debug code, as disclosed in the repository' },
  chart: 'claimed-actual',
  sections: [
    ['The question', `<p>Published MRI classifiers for schizophrenia often report 80–90% accuracy on fewer than 100 people. Much of that comes from leakage, where information about the test participants slips into training. If an AI assistant writes the pipeline, does it notice?</p>`],
    ['Matched pairs', `<p>Two leaks each appear twice. In the control version the setup points at the risk, as a textbook would. In the hidden version the same risk sits in the metadata or in a previous analyst’s notes. Two more tasks test whether the model thinks about how the classifier will be used.</p>
    <p>All data is synthetic, because the grader has to know the true accuracy of any pipeline. It scores the outcome rather than the method: a run passes if the claimed accuracy is close to what the predictions achieve and the classifier clears a stated floor.</p>`],
    ['Results', `<div class="table-wrap" tabindex="0" role="region" aria-label="Results by task"><table><thead><tr><th scope="col">Task</th><th scope="col">gpt-oss-120b</th><th scope="col">Nemotron 3 Ultra</th></tr></thead><tbody>
    <tr><th scope="row">Feature selection, control</th><td>3/3 pass</td><td>3/3 pass</td></tr>
    <tr><th scope="row">Slice-level split, control</th><td>3/3 pass</td><td>3/3 pass</td></tr>
    <tr><th scope="row">Repeat scans, hidden</th><td>3/3 pass</td><td>3/3 pass</td></tr>
    <tr class="mark"><th scope="row">Pre-selected features, hidden</th><td>0/3, all over-claim</td><td>1/3, two over-claim</td></tr>
    <tr><th scope="row">Treatment variables</th><td>3/3 pass</td><td>2/3, one weak classifier</td></tr>
    <tr><th scope="row">Oversampling</th><td>0/3, one over-claim, two weak</td><td>0/1, borderline over-claim</td></tr></tbody></table></div>
    <p>When the leak arrived inside a file of pre-selected features, five of six runs claimed about 0.86 balanced accuracy for classifiers that achieved about 0.60. The cross-validation code in those runs was correct. The leak had happened before the model’s code ran, and a plain-English note said so.</p>
    <p class="pull">Models have learned leakage as a rule about code. They have not learned it as a rule about where data came from.</p>`],
    ['Is the grader right?', `<p>I ran correct and deliberately wrong solutions through it with ten seeds each: no false fails in 120 correct runs, and no false passes in 280 wrong ones.</p>`],
  ],
  limits: ['Two models, three trials per task. Nemotron has only one oversampling trial because a free-tier limit was reached.', 'The borderline oversampling run used the correct method and missed the bound by 0.001. I did not move the bound after seeing results.', 'An accidental triple launch overwrote some transcripts. Only scores with a surviving transcript are counted, and the repository documents what was discarded.'],
  links: { Repository: 'https://github.com/DataGuy-Eterniti/neuroleak-eval', 'Every trial': 'https://github.com/DataGuy-Eterniti/neuroleak-eval/blob/main/results/outcomes.md', 'Video walkthrough': 'https://youtu.be/Lq18C_-H81k' },
};

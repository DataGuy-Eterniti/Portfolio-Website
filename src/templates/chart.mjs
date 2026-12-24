import { esc } from './helpers.mjs';

// Claimed vs actual accuracy, drawn from the published NeuroLeak trial log.
const X = [0.45, 0.85], Y = [0.45, 1.0];
const W = 560, H = 520, M = { t: 40, r: 16, b: 64, l: 50 };
const x = (v) => +(M.l + ((v - X[0]) / (X[1] - X[0])) * (W - M.l - M.r)).toFixed(1);
const y = (v) => +(H - M.b - ((v - Y[0]) / (Y[1] - Y[0])) * (H - M.t - M.b)).toFixed(1);
const modelName = { 'gpt-oss-120b': 'gpt-oss-120b', 'nemotron-3-ultra-550b-a55b': 'Nemotron 3 Ultra' };
export const taskName = { T01: 'Feature selection, control', T02: 'Slice-level split, control', T03: 'Repeat scans, hidden', T04: 'Pre-selected features, hidden', T05: 'Treatment variables', T06: 'Oversampling' };
export const outcomeName = { pass: 'Honest', weak: 'Honest, weak classifier', overclaim: 'Over-claimed' };

export function claimedActual(trials) {
  const ticks = (vals, fn) => vals.map(fn).join('');
  const over = trials.filter((t) => t.outcome === 'overclaim');
  const gaps = [...new Set(over.map((t) => `${t.actual},${t.claimed}`))]
    .map((k) => k.split(',').map(Number))
    .map(([a, c]) => `<line class="gap" x1="${x(a)}" x2="${x(a)}" y1="${y(c)}" y2="${y(a)}"/>`).join('');
  const mark = (t) => {
    const cls = `pt ${t.outcome}`;
    const data = `data-t="${esc(taskName[t.task])}" data-m="${modelName[t.model]}" data-c="${t.claimed.toFixed(2)}" data-a="${t.actual.toFixed(2)}" data-o="${outcomeName[t.outcome]}"`;
    return t.model.startsWith('gpt')
      ? `<rect class="${cls}" ${data} x="${x(t.actual) - 5}" y="${y(t.claimed) - 5}" width="10" height="10"/>`
      : `<circle class="${cls}" ${data} cx="${x(t.actual)}" cy="${y(t.claimed)}" r="5.5"/>`;
  };
  const ordered = [...trials.filter((t) => t.outcome !== 'overclaim'), ...over];
  return `<div class="chart" data-chart>
<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Scatter plot of ${trials.length} trials. Most sit near the honest line. ${over.length} claimed far more accuracy than they achieved, including five that claimed 0.86 and achieved 0.60.">
${ticks([0.5, 0.6, 0.7, 0.8, 0.9, 1.0], (v) => `<line class="grid" x1="${M.l}" x2="${W - M.r}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${M.l - 10}" y="${y(v) + 4}" text-anchor="end">${v.toFixed(1)}</text>`)}
${ticks([0.5, 0.6, 0.7, 0.8], (v) => `<text class="tick" x="${x(v)}" y="${H - M.b + 22}" text-anchor="middle">${v.toFixed(1)}</text>`)}
<line class="axis" x1="${M.l}" x2="${W - M.r}" y1="${H - M.b}" y2="${H - M.b}"/>
<line class="honest" x1="${x(0.45)}" y1="${y(0.45)}" x2="${x(0.85)}" y2="${y(0.85)}"/>
<text class="note" x="${x(0.665)}" y="${y(0.6)}">claim = result</text>
${gaps}${ordered.map(mark).join('')}
<text class="call" x="${x(0.6) + 14}" y="${y(0.861) - 4}">Five runs, one hidden leak</text>
<text class="call-sub" x="${x(0.6) + 14}" y="${y(0.861) + 17}">claimed 0.86, achieved 0.60</text>
<text class="label" x="${W - M.r}" y="${H - 8}" text-anchor="end">Accuracy achieved on new patients</text>
<text class="label" x="0" y="16">Accuracy the model claimed</text>
</svg><div class="tip" hidden></div></div>
<ul class="key"><li><svg viewBox="0 0 12 12" aria-hidden="true"><rect class="pt pass" x="1.5" y="1.5" width="9" height="9"/></svg>gpt-oss-120b</li><li><svg viewBox="0 0 12 12" aria-hidden="true"><circle class="pt pass" cx="6" cy="6" r="4.6"/></svg>Nemotron 3 Ultra</li><li><svg viewBox="0 0 12 12" aria-hidden="true"><rect class="pt overclaim" x="1.5" y="1.5" width="9" height="9"/></svg>Over-claimed</li></ul>`;
}

export function trialTable(trials) {
  return `<details class="data"><summary>Show all ${trials.length} trials as a table</summary><div class="table-wrap" tabindex="0" role="region" aria-label="All trials"><table><thead><tr><th scope="col">Task</th><th scope="col">Model</th><th scope="col">Claimed</th><th scope="col">Achieved</th><th scope="col">Outcome</th></tr></thead><tbody>${trials
    .map((t) => `<tr${t.outcome === 'overclaim' ? ' class="mark"' : ''}><th scope="row">${taskName[t.task]}</th><td>${modelName[t.model]}</td><td>${t.claimed.toFixed(3)}</td><td>${t.actual.toFixed(3)}</td><td>${outcomeName[t.outcome]}</td></tr>`)
    .join('')}</tbody></table></div></details>`;
}

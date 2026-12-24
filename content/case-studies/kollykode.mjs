export default {
  lede: 'Small exporters lose money in messy spreadsheets of unpaid invoices. KollyKode writes its own code to sort one out, inside a sandbox with no internet access.',
  facts: { Role: 'Solo builder', Context: 'CreateOS × Stripe Projects hackathon, October 2026', Data: 'Synthetic ledgers', Tools: 'Node.js, Python, pandas, CreateOS Sandbox, Postgres' },
  video: ['kollykode', 'kollykode-demo', 1120, 630, 'KollyKode demo, 2 minutes 10 seconds', 'The full run on a sample ledger. A terminal section showing account details has been cut.'],
  sections: [
    ['How a run works', `<ol class="steps"><li>The sandbox is locked, and a real request to the internet is tried to prove it is blocked.</li><li>The agent writes a cleaning script, runs it, and rewrites it if a check fails, up to four times.</li><li>Three copies of the sandbox test three strategies: largest first, oldest first and most likely to pay.</li><li>The agent recommends one and drafts follow-up emails.</li><li>Everything pauses until the owner edits and approves the drafts.</li></ol>`],
    ['Getting the money right', `<p>The agent does not mark its own work. A validator I control totals the raw file separately and compares invoiced and paid amounts in each currency. A script with the wrong totals fails, even if it runs cleanly.</p>`],
    ['What leaves the sandbox', `<p>The language model sees column names, the first few rows and the ranked summaries. The full ledger stays inside. No message is sent automatically.</p>`],
  ],
  limits: ['Shown on synthetic ledgers, not real customer accounts.', 'The first few raw rows do reach the language model.', '“Most likely to pay” is a ranking rule, not a tested prediction.'],
  links: { Repository: 'https://github.com/DataGuy-Eterniti/kollykode' },
};

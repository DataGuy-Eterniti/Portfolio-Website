export default {
  lede: 'After a rug pull, a token’s holder list can look harmless. WifWheel replays the token’s full history to show who held it at launch and what they did next.',
  facts: { Role: 'Builder', Context: 'World is Flat hackathon', Chain: 'Robinhood Chain; not affiliated with Robinhood Markets', Tools: 'Solidity, Python, FastAPI, ethers' },
  sections: [
    ['What it checks', `<ul><li>Whether an owner can still mint, pause, blacklist or change fees.</li><li>How much of the supply insiders held about a minute after trading opened.</li><li>Whether those wallets sold and the market then collapsed.</li><li>Whether the largest holders were funded by the same wallet.</li></ul><p>Each finding links to the block explorer. The tool never says “safe”, and it lists what it could not check.</p>`],
    ['Two real tokens', `<div class="table-wrap" tabindex="0" role="region" aria-label="Example token checks"><table><thead><tr><th scope="col">Token</th><th scope="col">Risk score</th><th scope="col">Main reason</th></tr></thead><tbody><tr><th scope="row">Deed Estate</th><td>100 of 100, high</td><td>41 early wallets held 89%, then sold 91% of it</td></tr><tr><th scope="row">World is Flat</th><td>16 of 100, no major red flags</td><td>Supply has since spread to over 1,600 holders</td></tr></tbody></table></div>`],
    ['Reporting scams', `<p>Reporters stake tokens behind a claim. A confirmed report returns the stake with a reward; a rejected one loses it, so spam costs money.</p>`],
  ],
  limits: ['Payments run on a test network with a mock token. Token checks read real data.', 'One curator confirms reports in this version.', 'A risk score is a reading of on-chain history. It is not financial advice.'],
  links: { 'Demo video': 'https://youtu.be/k2dGYIfJN60', Repository: 'https://github.com/DataGuy-Eterniti/wifwheel' },
};

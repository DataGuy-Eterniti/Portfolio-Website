export default {
  lede: 'Experimental data often arrives with gaps, duplicates and undocumented fixes. NecroLab AI finds the problems, asks before changing anything, and records every step.',
  facts: { Role: 'Developer', Context: 'Kiroween 2026, Frankenstein category', Data: 'Synthetic enzyme-kinetics set, 152 rows', Tools: 'Python, Streamlit, Europe PMC; runs on a CPU', 'AI assistance': 'Built with Kiro, stated in the repository' },
  video: ['necrolab', 'necrolab-demo', 1120, 630, 'NecroLab AI demo, 2 minutes 53 seconds', 'From upload to report on the synthetic data set. Each stage is titled on screen.'],
  sections: [
    ['Five stages', `<ul><li><strong>Load</strong> a CSV or Excel file and fingerprint it.</li><li><strong>Diagnose</strong> missing values, duplicates, constant columns and possible outliers.</li><li><strong>Analyse</strong> with t-tests, ANOVA or correlation, including effect sizes and assumption checks.</li><li><strong>Search</strong> the literature through Europe PMC, with a link for every reference.</li><li><strong>Report</strong> in HTML or Markdown, with a manifest for repeating the analysis.</li></ul>`],
    ['A person approves each change', `<p>The original data is kept. Every cleaning step needs approval and goes into an audit trail. A flagged outlier is a question for the researcher, not a deletion.</p>`],
    ['Testing', `<p>The repository reports 231 offline tests passing, with one skipped. They include property-based tests, such as checking that repeating a cleaning step changes nothing.</p>`],
  ],
  limits: ['The demo data is synthetic and shows nothing about real enzymes.', 'Passing software tests does not establish biological validity.', 'The researcher still has to choose the right test and interpret it.'],
  links: { Repository: 'https://github.com/DataGuy-Eterniti/necrolab-ai' },
};

export default {
  lede: 'Students spend hours on scholarship lists only to find they never qualified. FundFlow AI reads the funding page, compares it with a student’s profile and explains the answer.',
  facts: { Role: 'Developer', Context: 'AI Factory, Native.builder Hackathon, August 2026', Data: 'Live and seeded funding pages, one demo student', Tools: 'React, TypeScript, Supabase, Bright Data, AI/ML API', 'AI assistance': 'Built with native.builder, stated in the repository' },
  video: ['fundflow', 'fundflow-demo', 1280, 550, 'FundFlow AI demo, 2 minutes', 'Matches for a demo student, then a live run on a scholarship site. The recording is trimmed to remove account pages.'],
  sections: [
    ['How a match is made', `<ol class="steps"><li><strong>Discover.</strong> The page is fetched from the live web.</li><li><strong>Extract.</strong> A language model pulls out eligibility rules, amount, deadline and required documents.</li><li><strong>Match.</strong> Those rules are compared with the student’s country, level, field and grades.</li></ol>`],
    ['An answer with reasons', `<p>Each opportunity is marked GO, MAYBE or NO-GO. The student sees which requirements were met, which failed and which are uncertain, so they can check the decision for themselves.</p>`],
    ['Live and sample data', `<p>Sample opportunities are flagged in the database and labelled on screen, so they are not mistaken for live results.</p>`],
  ],
  limits: ['Match accuracy has not been measured. Read the funder’s own page before applying.', 'By default it searches a short, checked list of pages rather than the whole web.', 'There is no sign-in. It runs on one demo profile and is not ready for real student data.'],
  links: { 'Live demo': 'https://fundflow.nativelyai.app/', Repository: 'https://github.com/DataGuy-Eterniti/fundflow-ai' },
};

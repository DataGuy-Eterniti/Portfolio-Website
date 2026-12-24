// Single source of truth for biography, experience and honours.
// Every claim here is traced in docs/CONTENT_SOURCES.md.
export const person = {
  name: 'Elijah Adeniji',
  fullName: 'Adeniji Elijah Adetomiwa',
  brand: 'Eterniti',
  role: 'AI engineer and computational biochemist',
  location: 'Ilorin, Nigeria',
  email: 'adenijielijah2003@gmail.com',
  phone: '+234 808 012 1362',
  // The message visitors start with when they open a WhatsApp chat.
  whatsapp: 'Hello Elijah, I found you through your portfolio. My name is ',
  cv: '~/cv/Elijah-Adeniji-CV.pdf',
  links: {
    GitHub: 'https://github.com/DataGuy-Eterniti',
    'Hugging Face': 'https://huggingface.co/Eterniti',
    LinkedIn: 'https://www.linkedin.com/in/elijahadeniji',
  },
};

export const education = [
  {
    dates: 'Dec 2021 – Oct 2026',
    title: 'B.Sc. Biochemistry, First Class Honours',
    org: 'University of Ilorin',
    text: 'CGPA 4.85/5.00. Overall Best Graduating Student in both the Department of Biochemistry and the Faculty of Life Sciences. Thesis on <i>Solanum aethiopicum</i> extract, lipid profile and cardiovascular risk biomarkers in Wistar rats, supervised by Dr. S. A. Omar.',
  },
  {
    dates: 'Aug 2026 – present',
    title: 'B.Sc. Computer Science, in progress',
    org: 'University of the People',
    text: 'Building the formal computing foundation under the research engineering I already do.',
  },
];

// The short timeline on the home page.
export const path = [
  ['2021 – 2026', 'University of Ilorin', 'B.Sc. Biochemistry, First Class, 4.85/5.00. Best graduating student in the faculty.'],
  ['2025', 'Bamise Hospital', 'Industrial training in the diagnostic laboratory.'],
  ['2025 – present', 'FaceTrust AI', 'Co-founder and COO. Led the team to the ₦50 million Student Venture Capital Grant.'],
  ['2026', 'Kolekto', 'Data analyst intern, reporting to the CEO.'],
  ['2026 – present', 'University of the People', 'B.Sc. Computer Science, in progress.'],
];

export const experience = [
  {
    dates: 'Sep 2025 – present',
    title: 'Co-founder, COO and Project Manager',
    org: 'FaceTrust AI',
    text: 'Set scope, milestones and KPIs, and coordinate a team across product, biometrics, design, research and communications for an identity-verification venture. Led the team to the Federal Ministry of Education’s Student Venture Capital Grant, ₦50 million in equity-free funding.',
  },
  {
    dates: 'Sep – Nov 2026',
    title: 'AI Strategist and Systems Administrator Intern',
    org: 'Hinansho',
    text: 'Systems administration and digital operations for a real-estate app and website, plus AI-assisted content.',
  },
  {
    dates: '2026 – present',
    title: 'Data Analytics Tutor',
    org: 'DigiTech Academy',
    text: 'Teach data analysis with Excel, SQL, Python and Power BI.',
  },
  {
    dates: 'Jan – Jun 2026',
    title: 'Data Analyst Intern, Business Intelligence',
    org: 'Kolekto',
    text: 'Queried and reconciled transaction records in Supabase with SQL, and reported monthly totals and ad hoc findings directly to the CEO.',
  },
  {
    dates: 'Oct 2025 – Feb 2026',
    title: 'STEM Tutor',
    org: 'The Seal Academy',
    text: 'Taught nucleic acid metabolism, enzymology and lipid metabolism to more than 50 undergraduates.',
  },
  {
    dates: 'Sep – Oct 2025',
    title: 'Data Analysis Intern',
    org: 'Codveda Technologies',
    text: 'Built Tableau and Power BI dashboards and the data preparation behind them.',
  },
  {
    dates: 'Mar – Aug 2025',
    title: 'Medical Laboratory Industrial Trainee',
    org: 'Bamise Hospital, Ilorin',
    text: 'Supervised routine diagnostics: blood glucose, hepatitis screening, blood grouping, urinalysis, microscopy and malaria testing.',
  },
];

export const honours = [
  ['2025 cohort', 'Student Venture Capital Grant, ₦50 million equity-free', 'Federal Ministry of Education. Won by FaceTrust AI, with me leading the team'],
  ['2026', 'Overall Best Graduating Student', 'Department of Biochemistry and Faculty of Life Sciences, University of Ilorin'],
  ['2026', 'Scholar of the Year, 2025/2026 session', 'Nigerian Society of Biochemistry Students, University of Ilorin chapter'],
  ['2026', 'Upskill with Cardtonic 4.0 scholarship', 'Selected as a scholar in AI-Powered Full-Stack Engineering'],
  ['2022–25', 'University of Ilorin Scholarship Award', 'Overall best student, three consecutive sessions'],
  ['2025', 'Sons of God Foundation A500 Scholarship', 'Partial scholarship covering tuition'],
  ['2024–26', 'Stanford AIMI Symposium scholarship', 'Virtual attendance scholarship, awarded three years running'],
  ['2026', 'First runner-up, Unilever × UNICEF FUCAP pitch challenge', 'Team pitch'],
  ['2026', 'Undergraduate finalist, USAII Global AI Hackathon', 'Team Clarity, as team lead', 'usaii-finalist'],
  ['2024–25', 'WIPO Project 1% for Africa', 'DL-101 and DL-203 distance-learning awards'],
  ['2023', 'Second runner-up, NSBS Week debate', 'Department of Biochemistry, University of Ilorin', 'nsbs-debate'],
];

// [image, width, height, alt, caption]
export const recognition = [
  ['scholar-of-the-year', 900, 900, 'Glass award plaque naming Adeniji Elijah Adetomiwa as Scholar of the Year, 2025/2026 session', 'Scholar of the Year, NSBS Unilorin. Image of the plaque restyled with AI.'],
  ['cardtonic-scholars', 900, 1125, 'Upskill with Cardtonic poster listing nine scholars in AI-Powered Full-Stack Engineering, including Elijah Adeniji', 'Upskill with Cardtonic 4.0, scholars’ announcement.'],
  ['kwara-ai-summit', 900, 1125, 'Kwara AI Summit 2.0 poster showing Elijah Adeniji as a hackathon participant, 18 to 19 December 2026', 'Kwara AI Summit 2.0, hackathon participant, December 2026.'],
];

// [title, outlet and date, [[link label, url], ...], short outlet name]
export const press = [
  ['The Future of AI, FaceTrust AI, Human Creativity, and Critical Thinking', 'Interview by Lateefat Akinlade, The Echo Magazine, 16 December 2026', [['Read the interview', 'https://theechomagazinetem.substack.com/p/the-future-of-ai-facetrust-ai-human'], ['Instagram', 'https://www.instagram.com/p/DhAcjXgEczX/']], 'The Echo Magazine'],
  ['FaceTrust AI Co-Founder, Adeniji Elijah, Emerges UNILORIN Faculty of Life Sciences Best Graduating Student', 'Interview, Union of Campus Journalists, University of Ilorin, 5 November 2026', [['Read the interview', 'https://unilorinucj.com.ng/facetrust-ai-co-founder-adeniji-elijah-emerges-unilorin-faculty-of-life-sciences-best-graduating-student/'], ['Facebook', 'https://www.facebook.com/61564267725062/posts/122208776222475590/']], 'UCJ Unilorin'],
  ['UNILORIN Biochemistry Graduate Who Won 5 Scholarships Emerges Best in Faculty, Shares CGPA', 'Article by Victoria Nwahiri, Legit.ng, 26 October 2026', [['Read the article', 'https://www.legit.ng/people/1738022-unilorin-biochemistry-graduate-wins-5-scholarships-emerges-faculty-485-cgpa/']], 'Legit.ng'],
];

export const leadership = [
  ['2025 – present', 'Co-founder and COO, FaceTrust AI'],
  ['2026', 'Team Lead, Team Clarity, USAII Global AI Hackathon'],
  ['2026', 'Vice President, Haayaa Students’ Ambassadors Program, Unilorin'],
  ['2025 – 2026', 'Central Executive Council, Faculty of Science Christian Student Fellowship, Unilorin'],
  ['2024 – 2026', 'Head of Department, Sunday School Unit, RCCG New Life Sanctuary Parish'],
];

export const toolkit = [
  ['Machine learning', 'Python, PyTorch, CNNs, scikit-learn, participant-level splitting, ROC-AUC, sensitivity and specificity'],
  ['GPU computing', 'AMD ROCm, NVIDIA CUDA, GPU notebooks, GPU containers, VRAM profiling, model serving'],
  ['LLMs and agents', 'Tool calling, MCP servers, RAG, DPO and LoRA, activation steering, red-teaming, evaluation harnesses'],
  ['Biochemistry', 'Lipid and enzyme assays, spectrophotometry, Soxhlet extraction, chromatography, clinical diagnostics, GraphPad and SPSS'],
  ['Data and delivery', 'SQL, Supabase, Power BI, Tableau, FastAPI, Docker, Git, Render, Vercel, technical writing'],
];

// The moving word field on the home page. Every entry also appears in the toolkit above.
export const tools = [
  ['learning', 'Machine learning', ['Python', 'PyTorch', 'CNNs', 'scikit-learn', 'ROC-AUC']],
  ['gpu', 'GPU computing', ['AMD ROCm', 'NVIDIA CUDA', 'GPU notebooks', 'GPU containers', 'VRAM profiling', 'Model serving']],
  ['agents', 'LLMs and agents', ['MCP servers', 'RAG', 'DPO', 'LoRA', 'Activation steering', 'Red-teaming', 'Evaluation harnesses', 'Tool calling']],
  ['bench', 'Biochemistry', ['Enzyme assays', 'Chromatography', 'Spectrophotometry', 'Soxhlet extraction', 'Clinical diagnostics', 'GraphPad', 'SPSS']],
  ['delivery', 'Data and delivery', ['SQL', 'Supabase', 'Power BI', 'Tableau', 'FastAPI', 'Docker', 'Git', 'Render', 'Vercel']],
];

// [group, [[image, title, issuer, date], ...]]
export const certificates = [
  ['AMD and GPU computing', [
    ['amd-prompting', 'Introduction to Prompting', 'AMD AI Academy and AMD University Program', 'Sep 2026'],
    ['amd-agents', 'AI Agents 101: Building AI Agents with MCP and Open-Source Inference', 'AMD AI Academy', 'Sep 2026'],
    ['amd-hackathon', 'AMD Developer Hackathon: ACT II, completed with a submission on AMD Developer Cloud and ROCm', 'lablab.ai', 'Jul 2026'],
  ]],
  ['AI and agents', [
    ['neurips-repro', 'NeurIPS 2026 Papers Repro Hackathon, participation', 'Hugging Face and Gradio', 'Dec 2026'],
    ['lexsi', 'AI Safety and Alignment Hackathon, participation', 'Lexsi.ai with Cohere Labs and Hugging Face', 'Nov 2026'],
    ['lablab-ai-factory', 'AI Factory, completed with a submission', 'lablab.ai', 'Aug 2026'],
    ['udara-agents', 'The Udara Project, agentic AI, participation', 'The Udara Project and NSK.AI', 'Jul 2026'],
    ['lablab-enterprise', 'Transforming Enterprise Through AI', 'lablab.ai', 'May 2026'],
    ['udara-learner', 'The Udara Project, five-day workshop', 'The Udara Project and NSK.AI', 'May 2026'],
    ['dsn', 'Microsoft-supported AI Developers Program, participation', 'Digital Skills Nigeria and DSN', 'Nov 2025'],
    ['maryland-ai', 'AI and Career Empowerment, non-credit course', 'University of Maryland, Robert H. Smith School of Business', 'Oct 2025'],
    ['loubby', 'No-Code/Low-Code AI Automation Bootcamp', 'Loubby AI with Divverse Labs', 'Oct 2025'],
    ['techmindset', 'Artificial Intelligence for Africa, six-month course', 'University of Ilorin and Tech Mindset Africa', 'Sep 2025'],
    ['alx-ai', 'AI Career Essentials, eight-week programme', 'ALX', 'Jul 2024'],
  ]],
  ['Data', [
    ['datacamp-questions', 'Forming Analytical Questions', 'DataCamp', 'Dec 2025'],
    ['incubator-hub', 'Data Analysis training', 'Digital SkillUp Africa and The Incubator Hub', 'Nov 2025'],
    ['datacamp', 'Understanding Data Science', 'DataCamp', 'Nov 2025'],
    ['datacamp-culture', 'Introduction to Data Culture', 'DataCamp', 'Nov 2025'],
    ['datacamp-statistics', 'Introduction to Statistics', 'DataCamp', 'Nov 2025'],
    ['datacamp-literacy', 'Introduction to Data Literacy', 'DataCamp', 'Nov 2025'],
    ['datacamp-insights', 'Communicating Data Insights', 'DataCamp', 'Nov 2025'],
    ['datacamp-data', 'Introduction to Data', 'DataCamp', 'Nov 2025'],
    ['power-bi', 'Power BI Bootcamp', 'Power BI Project Club', 'Sep 2025'],
    ['deloitte', 'Data Analytics Job Simulation', 'Deloitte via Forage', 'Jun 2025'],
    ['schull', 'ST@40 Digital Skills, Data Analysis, participation', 'Schull Technologies', null],
  ]],
  ['Science and intellectual property', [
    ['life-sciences-conference', 'Maiden Faculty of Life Sciences International Conference, attendance', 'University of Ilorin', 'May 2026'],
    ['wipo-dl203', 'Advanced Course on Intellectual Property, Traditional Knowledge and Traditional Cultural Expressions (DL-203)', 'WIPO Academy', 'Jul 2025'],
    ['genomac', 'International Genomics and Bioinformatics Bootcamp', 'Genomac Institute', 'Nov 2024'],
    ['wipo-dl101', 'General Course on Intellectual Property (DL-101)', 'WIPO Academy', 'Nov 2024'],
  ]],
  ['Professional development', [
    ['agribusiness', 'Creating an Investment-Ready Agribusiness', 'GIZ, ComCashew and atingi', 'Sep 2026'],
    ['conservation-agriculture', 'Introduction to Conservation Agriculture', 'GIZ, ComCashew and atingi', 'Sep 2026'],
    ['kolekto', 'Data Analyst internship, six months', 'Kolekto', 'Aug 2026'],
    ['fucap-volunteer', 'Future-X Campus Ambassadors career seminar, volunteer', 'Unilever Nigeria and UNICEF GenU 9JA', 'Aug 2026'],
    ['niya', 'How to Author Your Own Book', 'Nigerian Youth Academy', 'Aug 2026'],
    ['udara-ambassador', 'Ambassador, The Udara Project', 'The Udara Project', 'Jun 2026'],
    ['u-inspire', 'Leadership Skills and Web Development, 12-week programme', 'University of Ilorin, U-INSPIRE', '2026'],
    ['skillsbuild', 'IT Experience Orientation', 'IBM SkillsBuild', 'Nov 2025'],
    ['elite-siwes', 'Seven-day SIWES documentation challenge', 'ELITE Mentorship Initiative', '2025'],
    ['alx-foundations', 'Professional Foundations', 'ALX', 'Oct 2024'],
    ['unilever-levelup', 'Level-Up Entrepreneurship Skills, Business Model Canvas', 'Unilever Nigeria', 'Jun 2024'],
  ]],
];

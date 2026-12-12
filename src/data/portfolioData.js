export const PROFILE = {
  name: 'Karpagavalli K',
  concept: 'BEYOND THE DATA – An Interactive Digital Identity',
  heroHeadline: "I'M KARPAGAVALLI KARUPPASAMY.",
  supportingHeadline: 'Turning Data Into Decisions. Transforming Ideas Into Intelligence.',
  currentDegree: 'MSc Data Science – University of Surrey, UK.',
  priorDegree: 'B.E. Computer Science Engineering.',
  intro:
    'Data Science postgraduate student at the University of Surrey, UK with a Computer Science Engineering background — focused on machine learning, predictive modelling, and turning complex datasets into actionable insights.',
  closingStatement: "LET'S TURN POSSIBILITIES INTO PREDICTIONS.",
  email: 'karpagavallikcse@gmail.com',
  phone: '6374355010',
  linkedin: 'https://www.linkedin.com/in/karpagavalli-karuppasamy-950b79284/',
  resumePath: '/Karpagavalli_K_Resume.pdf',
  portraitPath: '/karpagavalli-portrait.png',
};

export const STORY_TIMELINE = [
  {
    id: 'academic-foundation',
    phase: '01 / ACADEMIC JOURNEY',
    title: 'Engineering Roots to Postgraduate Data Science',
    subtitle: 'B.E. CSE (Nov 2021 – May 2025) → MSc Data Science',
    accent: '#9B5CFF',
    summary:
      'Completed a Bachelor of Computer Science Engineering at Sethu Institute of Technology (November 2021 – May 2025) with a CGPA of 8.145, before advancing to pursue a Master of Science in Data Science at the University of Surrey, United Kingdom.',
    highlights: [
      'Bachelor of Computer Science Engineering — Sethu Institute of Technology (CGPA: 8.145)',
      'Master of Science in Data Science — University of Surrey, United Kingdom',
    ],
  },
  {
    id: 'data-science-spark',
    phase: '02 / INTEREST IN DATA SCIENCE',
    title: 'Discovering Patterns Beneath Raw Observations',
    subtitle: 'From raw variables to predictive clarity',
    accent: '#42E8FF',
    summary:
      'Drawn to how statistical and deep learning models expose structure inside real-world measurements — whether evaluating 60 GDP vs CO2 observations with polynomial regression (achieving a 0.92 test R² and ~72% lower test RMSE) or forecasting electric vehicle demand.',
    highlights: [
      'Model evaluation discipline using MAE, MSE, RMSE, and R²',
      'Machine learning, predictive analytics, and sequential forecasting exploration',
    ],
  },
  {
    id: 'technical-evolution',
    phase: '03 / TECHNICAL LEARNING JOURNEY',
    title: 'Bridging Code, Notebooks, Cloud & Embedded Systems',
    subtitle: 'Multidisciplinary hands-on progression',
    accent: '#FF77C8',
    summary:
      'Expanded continuously across programming, web development, cloud fundamentals, and IoT hardware — combining Python, R Programming, Jupyter Notebook, HTML/CSS, and Arduino IDE with internships at Trozen Robotics, Besant Technologies, and Sethu Institute of Technology.',
    highlights: [
      'Data & scripting with Python, R Programming, and Jupyter Notebook',
      'Practical exposure via AZ-900 Cloud Computing, IoT, and Web Development internships',
    ],
  },
  {
    id: 'analytical-mindset',
    phase: '04 / ANALYTICAL THINKING',
    title: 'Solving Real-World Problems with Rigor',
    subtitle: 'Structured reasoning meets environmental & energy impact',
    accent: '#9B5CFF',
    summary:
      'Passionate about translating real-world challenges—emissions analysis, clean mobility patterns shaped by economic trends, policies, and consumer behaviour, and precision plantation irrigation—into testable experiments and actionable insights.',
    highlights: [
      'Problem framing from 80/20 train-test validation to sensor-driven automation',
      'Clear communication recognized with Second Prize in Presentation Competition',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'surrey',
    institution: 'University of Surrey, United Kingdom',
    degree: 'Master of Science in Data Science',
    badge: 'POSTGRADUATE',
    period: 'United Kingdom',
    accent: '#42E8FF',
    focus: [
      'Machine Learning & Statistical Modelling',
      'Predictive Analytics & Artificial Intelligence',
      'Turning Complex Datasets into Actionable Insights',
    ],
    metricLabel: 'Focus',
    metricValue: 'MSc Data Science',
  },
  {
    id: 'sethu',
    institution: 'Sethu Institute of Technology',
    degree: 'Bachelor of Computer Science Engineering',
    badge: 'UNDERGRADUATE',
    period: 'November 2021 – May 2025',
    accent: '#9B5CFF',
    focus: [
      'Computer Science & Engineering Core',
      'IoT Internship & Full Stack Development Workshop',
      'International Conference Participation',
    ],
    metricLabel: 'CGPA',
    metricValue: '8.145',
  },
];

export const PROJECTS = [
  {
    id: 'gdp-co2-regression',
    index: '01',
    code: 'REG-POLY-092',
    period: 'December 2026',
    title: 'GDP vs CO2 Emissions – Polynomial Regression Analysis',
    domain: 'Statistical Modelling & Environmental Economics',
    accent: '#42E8FF',
    secondaryAccent: '#9B5CFF',
    shortTag: 'Test R² = 0.92 · ~72% Lower RMSE',
    description:
      'Compared linear, quadratic, and cubic polynomial regression models across 60 observations under an 80/20 train-test split, evaluating MAE, MSE, RMSE, and R². The cubic model captured the non-linear GDP–CO2 relationship most effectively, achieving a test R² of 0.92 and reducing test RMSE by approximately 72% compared with the linear model.',
    techStack: ['R Programming', 'Jupyter Notebook', 'Polynomial Regression', 'Data Analysis'],
    highlights: [
      'Evaluated Linear, Quadratic, and Cubic regression across 60 observations',
      'Applied an 80/20 train-test split with MAE, MSE, RMSE, and R² evaluation',
      'Cubic regression model achieved a test R² of 0.92',
      'Reduced test RMSE by approximately 72% compared with the linear baseline',
    ],
    metrics: [
      { label: 'Dataset Size', value: '60 Observations' },
      { label: 'Cubic Test R²', value: '0.92' },
      { label: 'Test RMSE Gain', value: '~72% Reduction' },
      { label: 'Split & Metrics', value: '80/20 · MAE/MSE/RMSE/R²' },
    ],
    chartNote:
      'Illustrative progression across Linear, Quadratic, and Cubic fits reflecting the reported Cubic test R² of 0.92 and ~72% test RMSE reduction vs linear.',
  },
  {
    id: 'ev-attention-lstm',
    index: '02',
    code: 'SEQ-ATTN-EV',
    period: 'March 2025',
    title: 'Attention Enhanced LSTM Model Using Electric Vehicle Demand Prediction',
    domain: 'Deep Sequence Forecasting & Mobility Analytics',
    accent: '#9B5CFF',
    secondaryAccent: '#FF77C8',
    shortTag: 'Temporal Attention Forecasting',
    description:
      'An Electric Vehicle (EV) demand prediction study combining Long Short-Term Memory (LSTM) sequence modelling with an attention mechanism. Explored demand patterns influenced by economic trends, government policies, and consumer behaviour through structured forecasting and analytical modelling.',
    techStack: ['Attention-Enhanced LSTM', 'EV Demand Prediction', 'Forecasting', 'Analytical Modelling'],
    highlights: [
      'Modelled EV demand patterns shaped by economic trends, government policies, and consumer behaviour',
      'Integrated an attention mechanism over LSTM hidden states to weight salient temporal intervals',
      'Focused on forecasting clarity and analytical modelling',
    ],
    metrics: [
      { label: 'Architecture', value: 'Attention-Enhanced LSTM' },
      { label: 'Target', value: 'EV Demand Prediction' },
      { label: 'Key Drivers', value: 'Economy · Policy · Behaviour' },
      { label: 'Timeline', value: 'March 2025' },
    ],
    chartNote:
      'Interactive conceptual visualization of EV demand trajectory and learned temporal attention weights across historical steps.',
  },
  {
    id: 'automatic-sprinkler',
    index: '03',
    code: 'IOT-AGRI-SENS',
    period: 'May 2024',
    title: 'Automatic Sprinkler In Plantation',
    domain: 'Embedded IoT & Precision Irrigation',
    accent: '#FF77C8',
    secondaryAccent: '#42E8FF',
    shortTag: 'Sensor-Driven Irrigation',
    description:
      'Built a sensor-based automated plantation irrigation system programmed in Arduino IDE. Continuously monitors soil moisture conditions and automatically activates watering when the soil becomes dry, reducing manual effort and water waste.',
    techStack: ['Arduino IDE', 'Soil Moisture Sensors', 'Automated Irrigation', 'IoT Systems'],
    highlights: [
      'Continuous soil moisture monitoring using embedded hardware sensors',
      'Automated sprinkler watering triggered whenever soil dries below target threshold',
      'Programmed and calibrated in Arduino IDE (May 2024)',
    ],
    metrics: [
      { label: 'Platform', value: 'Arduino IDE' },
      { label: 'Sensing', value: 'Soil Moisture Monitor' },
      { label: 'Control Loop', value: 'Auto Water on Dry Soil' },
      { label: 'Timeline', value: 'May 2024' },
    ],
    chartNote:
      'Interactive soil-moisture telemetry simulator — adjust the threshold slider to observe automated sprinkler activation.',
  },
];

export const SKILLS = [
  { name: 'Python', category: 'Data & Code', accent: '#42E8FF', role: 'Scripting, data pipelines & analytical workflows' },
  { name: 'R Programming', category: 'Data & Code', accent: '#9B5CFF', role: 'Statistical computing & polynomial regression modelling' },
  { name: 'Data Analysis', category: 'Analytics', accent: '#42E8FF', role: 'Exploratory analysis, error metrics & insight synthesis' },
  { name: 'Polynomial Regression', category: 'Analytics', accent: '#FF77C8', role: 'Non-linear curve fitting & R² / RMSE evaluation' },
  { name: 'Jupyter Notebook', category: 'Tools & Platforms', accent: '#9B5CFF', role: 'Reproducible interactive experimentation' },
  { name: 'HTML', category: 'Web', accent: '#42E8FF', role: 'Semantic web document structure' },
  { name: 'CSS', category: 'Web', accent: '#FF77C8', role: 'Responsive layout & visual styling' },
  { name: 'Microsoft Excel', category: 'Tools & Platforms', accent: '#42E8FF', role: 'Tabular analysis, formulas & structured reporting' },
  { name: 'Microsoft Word', category: 'Tools & Platforms', accent: '#9B5CFF', role: 'Technical documentation & research manuscripts' },
  { name: 'Canva', category: 'Design & Comms', accent: '#FF77C8', role: 'Visual storytelling & presentation design' },
];

export const ACHIEVEMENTS_EXPERIENCE = [
  {
    id: 'velammal-prize',
    type: 'Recognition',
    title: 'Second Prize in Presentation Competition',
    organization: 'Velammal College of Engineering, Madurai',
    accent: '#FF77C8',
    detail: 'Awarded Second Prize in a competitive technical presentation event at Velammal College of Engineering, Madurai.',
  },
  {
    id: 'sairam-paper',
    type: 'Conference & Paper',
    title: 'Paper Presentation Participation',
    organization: 'Sri Sai Ram College of Engineering, Chennai',
    accent: '#42E8FF',
    detail: 'Presented technical research work at the Paper Presentation forum hosted by Sri Sai Ram College of Engineering, Chennai.',
  },
  {
    id: 'sethu-conference',
    type: 'Conference & Paper',
    title: 'International Conference Participation',
    organization: 'Sethu Institute of Technology',
    accent: '#9B5CFF',
    detail: 'Participated in an International Conference at Sethu Institute of Technology, engaging with academic and engineering research.',
  },
  {
    id: 'az900-trozen',
    type: 'Internship',
    title: 'AZ-900 Cloud Computing Internship',
    organization: 'Trozen Robotics',
    accent: '#42E8FF',
    detail: 'Completed an AZ-900 Cloud Computing internship with Trozen Robotics focused on foundational cloud architecture and services.',
  },
  {
    id: 'iot-internship',
    type: 'Internship',
    title: 'IoT Internship',
    organization: 'Sethu Institute of Technology',
    accent: '#FF77C8',
    detail: 'Hands-on IoT internship at Sethu Institute of Technology bridging embedded sensing, microcontroller interfacing, and automated control workflows.',
  },
  {
    id: 'web-besant',
    type: 'Internship',
    title: 'Web Development Internship',
    organization: 'Besant Technologies',
    accent: '#9B5CFF',
    detail: 'Completed a Web Development internship at Besant Technologies building foundational front-end and web engineering skills.',
  },
  {
    id: 'fullstack-workshop',
    type: 'Workshop',
    title: 'Full Stack Development Workshop',
    organization: 'Sethu Institute of Technology',
    accent: '#42E8FF',
    detail: 'Participated in a Full Stack Development Workshop at Sethu Institute of Technology covering end-to-end web application concepts.',
  },
  {
    id: 'vinsup-visit',
    type: 'Industry Exposure',
    title: 'Industrial Visit',
    organization: 'Vinsup Infotech, Tenkasi',
    accent: '#9B5CFF',
    detail: 'Completed an industrial visit at Vinsup Infotech, Tenkasi to observe real-world software engineering workflows and industry practices.',
  },
];

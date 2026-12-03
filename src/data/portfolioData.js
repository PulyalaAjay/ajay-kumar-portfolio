export const PERSONAL_INFO = {
  initials: 'AK',
  name: 'Pulyala Ajay Kumar',
  shortName: 'Ajay Kumar',
  title: 'Full-Stack Developer | Python Developer | React.js Developer',
  heroRoles: ['Full-Stack Developer', 'Python Developer', 'React.js Developer'],
  location: 'Hyderabad, India',
  phone: '7032633108',
  email: 'ajaytrpx@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ajay-kumar-pulyala',
  github: 'https://github.com/PulyalaAjay',
  intro:
    'Artificial Intelligence and Machine Learning graduate with hands-on experience in Python, JavaScript, React.js and web application development. Passionate about building practical applications, learning emerging technologies and developing user-focused solutions.',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Resume' },
];

export const ABOUT_PARAGRAPHS = [
  'A graduate in Artificial Intelligence and Machine Learning from Malla Reddy College of Engineering and Technology (2022–2026), based in Hyderabad, India, focused on building clean, responsive web applications and practical AI/ML tools.',
  'Through hands-on project development, I have built interactive frontend experiences with React.js, JavaScript, HTML5, and CSS3, as well as machine learning and computer vision systems in Python using Scikit-learn, TensorFlow, OpenCV, MediaPipe, and Streamlit.',
  'I am committed to continuous learning—currently expanding my backend engineering capabilities with FastAPI and REST APIs alongside deepening my networking fundamentals through Cisco CCNA.',
];

export const EDUCATION_TIMELINE = [
  {
    id: 'btech',
    degree: 'B.Tech – Artificial Intelligence and Machine Learning',
    institution: 'Malla Reddy College of Engineering and Technology',
    period: '2022–2026',
    scoreLabel: 'CGPA',
    scoreValue: '8.09/10',
    details: 'Focused on Artificial Intelligence, Machine Learning, Python programming, and software application development.',
  },
  {
    id: 'intermediate',
    degree: 'Shivani Junior College E/M',
    institution: 'Shivani Junior College E/M',
    period: '2020–2022',
    scoreLabel: 'Percentage',
    scoreValue: '92.9%',
    details: 'Strong academic foundation in mathematics, analytical problem-solving, and sciences.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'FastAPI (Learning)', iconKey: 'fastapi', badge: 'Learning' },
      { name: 'REST APIs', iconKey: 'rest' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [{ name: 'SQLite', iconKey: 'sqlite' }],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Streamlit', iconKey: 'streamlit' },
      { name: 'Vercel', iconKey: 'vercel' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'zomato-tasty-kitchens',
    title: 'Zomato – Tasty Kitchens',
    description:
      'A responsive food discovery web application developed using React.js, JavaScript, HTML and CSS. Features reusable React components and interactive frontend functionality.',
    image: '/images/project-tasty-kitchens.svg',
    imageAlt: 'Zomato – Tasty Kitchens food discovery web application interface preview',
    techStack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'GitHub', 'Vercel'],
    githubUrl: 'https://github.com/PulyalaAjay/Zomato-Tasty-kitchens',
    liveUrl: 'https://zomato-tasty-kitchens.vercel.app',
  },
  {
    id: 'waste-classification',
    title: 'Waste Classification System – Organic and Recyclable',
    description:
      'A machine learning application designed to classify waste into organic and recyclable categories. Implemented SVM and Random Forest algorithms and used SMOTE to address class imbalance. Created an interactive interface using Streamlit.',
    image: '/images/project-waste-classification.svg',
    imageAlt: 'Waste Classification System machine learning dashboard preview showing organic and recyclable predictions',
    techStack: ['Python', 'Scikit-learn', 'TensorFlow', 'Streamlit', 'SMOTE'],
    githubUrl: 'https://github.com/PulyalaAjay/waste-classification-ml',
    liveUrl: null,
  },
  {
    id: 'drowsiness-detection',
    title: 'Real-Time Driver Drowsiness Detection System',
    description:
      'A computer vision application that monitors driver facial activity in real time to identify signs of drowsiness. Uses facial landmark detection and eye-related measurements with an audio alert mechanism.',
    image: '/images/project-drowsiness-detection.svg',
    imageAlt: 'Real-Time Driver Drowsiness Detection System computer vision facial landmark preview',
    techStack: ['Python', 'OpenCV', 'MediaPipe'],
    githubUrl: 'https://github.com/PulyalaAjay/Real-Time-Drowsiness-Detection',
    liveUrl: 'https://real-time-drowsiness-detection-7miy53qbc.vercel.app',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Cloud Foundations',
    issuer: 'Amazon Web Services',
    status: null,
    iconKey: 'aws',
  },
  {
    id: 'salesforce-agentblazer',
    title: 'Salesforce Developer / Agentblazer Champion Program',
    issuer: 'Salesforce',
    status: 'May 2025 – July 2025',
    iconKey: 'salesforce',
  },
  {
    id: 'cisco-ccna',
    title: 'Cisco CCNA',
    issuer: 'Cisco',
    status: 'Completed',
    iconKey: 'cisco',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'sih-2024',
    title: 'Smart India Hackathon 2024 Finalist',
    description:
      'Selected as a finalist in the national-level Smart India Hackathon 2024, competing among teams solving real-world engineering challenges.',
    iconKey: 'trophy',
  },
  {
    id: 'hackerrank-python',
    title: 'HackerRank Python Challenges – Top 5%',
    description:
      'Ranked in the top 5% on HackerRank Python challenges through consistent algorithmic problem-solving and language proficiency.',
    iconKey: 'award',
  },
];

/**
 * EDITABLE PORTFOLIO DATA
 * -----------------------
 * Update any field in this file to customize Maryam Jamil's portfolio.
 */

export interface ContactLink {
  id: 'linkedin' | 'github' | 'email';
  label: string;
  displayValue: string;
  href: string;
  isPlaceholder: boolean;
}

export interface AcademicDetail {
  label: string;
  value: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  items: {
    name: string;
    note: string;
  }[];
}

export interface AcademicProject {
  id: string;
  index: string;
  title: string;
  label: string;
  description: string;
  topics: string[];
  editableRepoUrl: string;
}

export interface CourseArtifact {
  id: string;
  code: string;
  title: string;
  topics: string[];
}

export interface ExplorationItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  isConcept?: boolean;
  description: string;
}

export interface AssistantPreviewTopic {
  id: string;
  label: string;
  question: string;
  demoAnswer: string;
}

export const portfolioData = {
  brandTitle: 'Maryam Jamil',
  conceptName: 'Creative Intelligence · Personal AI Portfolio',
  hero: {
    name: 'Maryam Jamil',
    headline: 'AI Entrepreneur & Aspiring AI Engineer',
    supportingText:
      'Exploring Artificial Intelligence, building practical digital solutions, and transforming ideas into meaningful technology.',
    primaryCta: 'View My Work',
    secondaryCta: 'Explore My Journey',
  },
  about: {
    heading: 'About Me & Academic Profile',
    summary:
      'I am Maryam Jamil, a BS Artificial Intelligence student in the Department of Computer Science at Bahauddin Zakariya University (BZU), Multan. Currently in my 3rd semester, I focus on combining system thinking, mathematical logic, and practical AI tools to solve everyday problems.',
    interests: [
      'Artificial Intelligence',
      'AI Systems & Tools',
      'Problem Solving',
      'System Thinking & Design',
      'Data Modelling',
      'Software Development',
      'Prompt Development',
      'Practical Tech Solutions',
    ],
  },
  education: {
    degree: 'BS Artificial Intelligence',
    university: 'Bahauddin Zakariya University, Multan',
    department: 'Department of Computer Science',
    currentLevel: '3rd Semester',
    timeline: '2025–2029',
    details: [
      { label: 'Degree Program', value: 'BS Artificial Intelligence' },
      { label: 'University', value: 'Bahauddin Zakariya University, Multan' },
      { label: 'Department', value: 'Computer Science' },
      { label: 'Current Level', value: '3rd Semester' },
      { label: 'Academic Session', value: '2025–2029' },
    ] as AcademicDetail[],
  },
  skills: [
    {
      id: 'programming',
      index: '01',
      title: 'Programming & Development',
      items: [
        { name: 'Python', note: 'Core language & AI exploration' },
        { name: 'C++', note: 'OOP & Data Structures' },
        { name: 'Object-Oriented Programming', note: 'Classes & modular design' },
        { name: 'SQL', note: 'Queries & relational tables' },
      ],
    },
    {
      id: 'ai',
      index: '02',
      title: 'Artificial Intelligence',
      items: [
        { name: 'AI Tools & Ecosystems', note: 'Practical workflow testing' },
        { name: 'Prompt Development', note: 'Structured Gemini Gems' },
        { name: 'AI-Assisted App Development', note: 'Web & UI prototyping' },
        { name: 'ML, Deep Learning, NLP & CV', note: 'Active learning & exploration' },
      ],
    },
    {
      id: 'foundations',
      index: '03',
      title: 'Technical Foundations',
      items: [
        { name: 'Data Structures', note: 'Lists, stacks, queues, trees & graphs' },
        { name: 'Database Management Systems', note: 'ER diagrams & ERP data' },
        { name: 'Discrete Structures', note: 'Sets, logic & truth tables' },
        { name: 'Linear Algebra & Calculus', note: 'Matrices, derivatives & integrals' },
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: 'student-management',
      index: '01',
      title: 'Student Management System',
      label: 'Academic Project · OOP',
      description:
        'An OOP-based academic project involving student names and roll numbers.',
      topics: ['Classes & Objects', 'Student Names', 'Roll Numbers'],
      editableRepoUrl: '',
    },
    {
      id: 'ping-pong',
      index: '02',
      title: 'Ping Pong Game',
      label: 'Academic Project · OOP',
      description:
        'A game developed as an Object-Oriented Programming project.',
      topics: ['OOP Structure', 'Game State', 'Interactive Logic'],
      editableRepoUrl: '',
    },
    {
      id: 'calendar-event',
      index: '03',
      title: 'Calendar Event Application',
      label: 'Programming Project',
      description:
        'A programming project for managing events and meetings with dates and times.',
      topics: ['Events & Meetings', 'Dates & Times', 'Scheduling'],
      editableRepoUrl: '',
    },
    {
      id: 'foodflow-erp',
      index: '04',
      title: 'FoodFlow ERP',
      label: 'ERP Learning Project',
      description:
        'An ERP learning project focused on business operations, including inventory, suppliers, customers, sales, production, finance and HR.',
      topics: ['Inventory & Suppliers', 'Sales & Customers', 'Production, Finance & HR'],
      editableRepoUrl: '',
    },
  ] as AcademicProject[],
  artifacts: [
    {
      id: 'discrete-structures',
      code: '01',
      title: 'Discrete Structures',
      topics: [
        'Sets',
        'Propositions',
        'Logical operations',
        'Truth tables',
        'Tautologies',
        'Contradictions',
        'Logic gates',
        'Graphs',
      ],
    },
    {
      id: 'linear-algebra',
      code: '02',
      title: 'Linear Algebra',
      topics: ['Matrices', 'Matrix operations', 'Related mathematical concepts'],
    },
    {
      id: 'calculus',
      code: '03',
      title: 'Calculus',
      topics: ['Graphs', 'Parabolas', 'Domain & range', 'Derivatives', 'Integration'],
    },
    {
      id: 'multivariable-calculus',
      code: '04',
      title: 'Multivariable Calculus',
      topics: ['Partial differentiation', 'Chain rule', 'Fourier concepts', 'Laplace concepts'],
    },
    {
      id: 'data-structures',
      code: '05',
      title: 'Data Structures',
      topics: [
        'Linked lists',
        'Stacks & queues',
        'Searching algorithms',
        'Sorting algorithms',
        'Binary search trees',
        'Graphs',
      ],
    },
    {
      id: 'database-management',
      code: '06',
      title: 'Database Management',
      topics: ['ER diagrams', 'Entities', 'Tables', 'SQL queries', 'ERP concepts'],
    },
    {
      id: 'oop',
      code: '07',
      title: 'Object-Oriented Programming',
      topics: ['Classes', 'Objects', 'Constructors', 'Destructors', 'Academic projects'],
    },
    {
      id: 'entrepreneurship',
      code: '08',
      title: 'Entrepreneurship',
      topics: [
        'Business planning',
        'Demand & supply',
        'Profit concepts',
        'Peeled & chopped garlic business idea',
      ],
    },
  ] as CourseArtifact[],
  aiExploration: [
    {
      id: 'gemini-gems',
      index: '01',
      title: 'Gemini Gems',
      tag: 'Experimentation',
      description: 'Building custom prompt instructions and reusable AI workflows.',
    },
    {
      id: 'multi-model',
      index: '02',
      title: 'ChatGPT, Gemini & Claude',
      tag: 'Exploration',
      description: 'Comparing models for coding, study clarity, and structured thinking.',
    },
    {
      id: 'ai-web',
      index: '03',
      title: 'AI-Assisted Web Dev',
      tag: 'Building',
      description: 'Designing and prototyping practical web applications with AI tools.',
    },
    {
      id: 'ai-video',
      index: '04',
      title: 'AI-Generated Video',
      tag: 'Media Study',
      description: 'Exploring generative video concepts and visual storytelling.',
    },
    {
      id: 'ai-systems',
      index: '05',
      title: 'AI Systems & Applications',
      tag: 'Practical Focus',
      description: 'Connecting AI capabilities with everyday operational workflows.',
    },
    {
      id: 'ai-mind-lab',
      index: '06',
      title: 'AI Mind Lab',
      tag: 'Project Concept · Not Completed',
      isConcept: true,
      description:
        'An early-stage concept for a personal space exploring AI tools and experiments.',
    },
  ] as ExplorationItem[],
  assistantDemoTopics: [
    {
      id: 'education',
      label: 'Education',
      question: 'What is Maryam studying?',
      demoAnswer:
        'Maryam Jamil is studying BS Artificial Intelligence (2025–2029) in the Department of Computer Science at Bahauddin Zakariya University (BZU), Multan, currently in her 3rd semester.',
    },
    {
      id: 'skills',
      label: 'Skills',
      question: 'What are her technical skills?',
      demoAnswer:
        'She works with Python, C++, Object-Oriented Programming, and SQL, alongside Data Structures, DBMS, Discrete Structures, Linear Algebra, Calculus, and active AI & prompt development exploration.',
    },
    {
      id: 'projects',
      label: 'Projects',
      question: 'What projects has she built?',
      demoAnswer:
        'Her academic and learning projects include a Student Management System (OOP), Ping Pong Game (OOP), Calendar Event Application, and FoodFlow ERP (covering inventory, suppliers, customers, sales, production, finance, and HR).',
    },
    {
      id: 'journey',
      label: 'Academic Journey',
      question: 'Which subjects are in her coursework?',
      demoAnswer:
        'Discrete Structures, Linear Algebra, Calculus, Multivariable Calculus, Data Structures, Database Management, Object-Oriented Programming, and Entrepreneurship.',
    },
    {
      id: 'ai-interests',
      label: 'AI Interests',
      question: 'What is she exploring in AI?',
      demoAnswer:
        'Gemini Gems experimentation, ChatGPT/Gemini/Claude exploration, AI-assisted web development, AI-generated video, practical AI systems, and the AI Mind Lab concept.',
    },
  ] as AssistantPreviewTopic[],
  contact: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/maryam-jamil-placeholder',
      href: 'https://www.linkedin.com',
      isPlaceholder: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/maryam-jamil-placeholder',
      href: 'https://github.com',
      isPlaceholder: true,
    },
    {
      id: 'email',
      label: 'Email',
      displayValue: 'maryamjamil756@gmail.com',
      href: 'mailto:maryamjamil756@gmail.com',
      isPlaceholder: false,
    },
  ] as ContactLink[],
};

export function buildPortfolioGroundingText(): string {
  return `
Name: ${portfolioData.hero.name}
Headline: ${portfolioData.hero.headline}
Email: maryamjamil756@gmail.com
Education: ${portfolioData.education.degree}, ${portfolioData.education.department}, ${portfolioData.education.university} (${portfolioData.education.timeline}), ${portfolioData.education.currentLevel}.
Interests: ${portfolioData.about.interests.join(', ')}.
Skills:
${portfolioData.skills.map((s) => `- ${s.title}: ${s.items.map((i) => i.name).join(', ')}`).join('\n')}
Projects:
${portfolioData.projects.map((p) => `- ${p.title} (${p.label}): ${p.description}`).join('\n')}
Coursework:
${portfolioData.artifacts.map((a) => `- ${a.title}: ${a.topics.join(', ')}`).join('\n')}
AI Exploration:
${portfolioData.aiExploration.map((e) => `- ${e.title} (${e.tag}): ${e.description}`).join('\n')}
  `.trim();
}

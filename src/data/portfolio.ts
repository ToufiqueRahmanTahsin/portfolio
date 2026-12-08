export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Tools & Platforms' | 'Technical Concepts';
  summary: string;
  appliedIn: string[];
}

export interface ProjectInfo {
  id: 'ant-colony' | 'dungeon-escape' | 'library-system' | 'traffic-light';
  title: string;
  techBadge: string;
  context: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  architectureNotes: {
    label: string;
    detail: string;
  }[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Toufique Rahman Tahsin',
  monogram: 'TRT',
  title: 'Software Engineering Student | Aspiring Software Engineer',
  heroIntro:
    'Bachelor of Information Technology student majoring in Software Technology at Macquarie University.',
  heroFocus:
    'Focused on software engineering, application development, and server-side programming — building structured, practical solutions with clean object-oriented design and collaborative workflows.',
  location: 'Sydney, Australia',
  email: 'toufiquetahsin04@gmail.com',
  githubUrl: 'https://github.com/ToufiqueRahmanTahsin',
  linkedinUrl: 'https://linkedin.com/in/toufique-tahsin',
  cvPath: '/Toufique_Rahman_Tahsin_CV.pdf',
  education: {
    institution: 'Macquarie University',
    location: 'Sydney, NSW, Australia',
    degree: 'Bachelor of Information Technology',
    major: 'Software Technology Major',
    graduation: 'June 2028',
    wam: '87 / 100',
    standing: 'High Distinction average',
    coursework: [
      'Programming',
      'Object-Oriented Programming',
      'Data Structures',
      'Software Development',
    ],
  },
  aboutParagraphs: [
    'I am a Bachelor of Information Technology student at Macquarie University majoring in Software Technology (expected graduation June 2028) with an 87/100 High Distinction average.',
    'My core interests lie in software engineering, application development, and server-side programming in Java — designing modular, readable systems backed by solid data structures and clear problem-solving.',
    'Across university software projects and team leadership, I have gained hands-on experience coordinating multiple interacting classes, debugging complex behaviours, and collaborating through Git and GitHub.',
  ],
  skills: [
    // Programming Languages
    {
      name: 'Java',
      category: 'Languages',
      summary:
        'Primary language for object-oriented architecture, server-side concepts, and structured data management.',
      appliedIn: ['Ant Colony Simulation', 'Library Search & Storage System'],
    },
    {
      name: 'C',
      category: 'Languages',
      summary:
        'Foundational systems programming, memory discipline, and procedural problem-solving.',
      appliedIn: ['Programming Coursework', 'Data Structures'],
    },
    {
      name: 'C++',
      category: 'Languages',
      summary:
        'Object-oriented concepts, classes, and structured algorithmic implementation.',
      appliedIn: ['Object-Oriented Programming', 'Data Structures'],
    },
    {
      name: 'Processing',
      category: 'Languages',
      summary:
        'Visual state machines, frame-based animation loops, and interactive conditional logic.',
      appliedIn: ['Traffic Light Simulation'],
    },
    {
      name: 'HTML',
      category: 'Languages',
      summary:
        'Semantic document structure, accessible landmarks, and clean web markup.',
      appliedIn: ['Web Development', 'Personal Portfolio'],
    },
    {
      name: 'CSS',
      category: 'Languages',
      summary:
        'Responsive layouts, modern styling architecture, and accessible visual hierarchy.',
      appliedIn: ['Web Development', 'Personal Portfolio'],
    },
    // Tools and Platforms
    {
      name: 'Git',
      category: 'Tools & Platforms',
      summary:
        'Branching, committing, merging, and coordinating team tasks across multi-contributor projects.',
      appliedIn: ['Ant Colony Simulation', 'Team Collaboration'],
    },
    {
      name: 'GitHub',
      category: 'Tools & Platforms',
      summary:
        'Remote repository hosting, code integration, and collaborative version history.',
      appliedIn: ['Ant Colony Simulation', 'Personal Portfolio'],
    },
    {
      name: 'Unity',
      category: 'Tools & Platforms',
      summary:
        '2D top-down scene composition, collision detection, game state transitions, and testing.',
      appliedIn: ['Dungeon Escape Game'],
    },
    {
      name: 'Visual Studio Code',
      category: 'Tools & Platforms',
      summary:
        'Primary development environment for writing, navigating, and debugging code.',
      appliedIn: ['All University & Personal Projects'],
    },
    // Technical Concepts
    {
      name: 'Object-Oriented Programming',
      category: 'Technical Concepts',
      summary:
        'Modelling real-world entities into cohesive classes with clear responsibilities and encapsulation.',
      appliedIn: ['Ant Colony Simulation', 'Library Search & Storage System'],
    },
    {
      name: 'Classes and Inheritance',
      category: 'Technical Concepts',
      summary:
        'Designing base abstractions and specialised subclasses such as scout and forager agents.',
      appliedIn: ['Ant Colony Simulation', 'Dungeon Escape Game'],
    },
    {
      name: 'Data Structures',
      category: 'Technical Concepts',
      summary:
        'Selecting appropriate containers to organise, store, and retrieve records reliably.',
      appliedIn: ['Library Search & Storage System', 'Data Structures'],
    },
    {
      name: 'Arrays and ArrayLists',
      category: 'Technical Concepts',
      summary:
        'Dynamic and fixed-size indexed collections for managing active entities and records.',
      appliedIn: ['Ant Colony Simulation', 'Library Search & Storage System'],
    },
    {
      name: 'Linked Lists',
      category: 'Technical Concepts',
      summary:
        'Node-based sequential storage, pointer traversal, and dynamic memory structures.',
      appliedIn: ['Data Structures Coursework'],
    },
    {
      name: 'Searching Algorithms',
      category: 'Technical Concepts',
      summary:
        'Implementing deterministic title-based search and record lookup logic.',
      appliedIn: ['Library Search & Storage System'],
    },
    {
      name: 'Debugging',
      category: 'Technical Concepts',
      summary:
        'Isolating state bugs, refining edge-case behaviour, and validating win/lose loops.',
      appliedIn: ['Dungeon Escape Game', 'Ant Colony Simulation'],
    },
    {
      name: 'Version Control',
      category: 'Technical Concepts',
      summary:
        'Maintaining clean commit history and integrating parallel team contributions safely.',
      appliedIn: ['Ant Colony Simulation', 'Software Development'],
    },
  ] satisfies SkillItem[],
  projects: [
    {
      id: 'ant-colony',
      title: 'Ant Colony Simulation',
      techBadge: 'Java',
      context: 'University Group Project · Team Lead (3 Members)',
      summary:
        'Led a three-person team to design and build an object-oriented ant colony simulation in Java, coordinating multiple interacting classes, graphical animations, and Git-based team integration.',
      highlights: [
        'Led a 3-person team to build an object-oriented ant colony simulation in Java, using AI tools as permitted by the unit.',
        'Directed, reviewed, and integrated AI-assisted code for scout and forager ant behaviours and graphical animations.',
        'Organised team tasks and coordinated multiple interacting classes using Git for version control.',
      ],
      technologies: [
        'Java',
        'Object-Oriented Programming',
        'Classes & Inheritance',
        'ArrayLists',
        'Git & GitHub',
      ],
      architectureNotes: [
        {
          label: 'Ant Hierarchy',
          detail: 'Base Ant entity extended into specialised ScoutAnt and ForagerAnt behaviours.',
        },
        {
          label: 'Colony Coordination',
          detail: 'Central simulation loop updating positions, pheromone decay, and food return.',
        },
        {
          label: 'Team Workflow',
          detail: 'Task breakdown, code review, and branch integration managed with Git.',
        },
      ],
    },
    {
      id: 'dungeon-escape',
      title: 'Dungeon Escape Game',
      techBadge: 'Unity',
      context: 'University Project',
      summary:
        'Developed a top-down dungeon escape game in Unity featuring player movement, 3-key item collection, locked exit door logic, and an active ghost enemy forming a complete win/lose gameplay loop.',
      highlights: [
        'Built responsive top-down player movement and collision handling inside the dungeon layout.',
        'Implemented key collection tracking (3 keys required to unlock the exit door) and win condition.',
        'Added a ghost enemy hazard and lose state, refining mechanics through iterative debugging and playtesting.',
      ],
      technologies: ['Unity', 'Debugging', 'Game Loop Logic', 'Collision & State'],
      architectureNotes: [
        {
          label: 'Progression Gate',
          detail: 'Tracks 3 collected keys before unlocking the exit door trigger.',
        },
        {
          label: 'Enemy Hazard',
          detail: 'Patrolling ghost enemy creating a clear lose condition and replay loop.',
        },
        {
          label: 'Iterative Debugging',
          detail: 'Tested movement bounds, key pickups, and door state transitions.',
        },
      ],
    },
    {
      id: 'library-system',
      title: 'Library Search and Storage System',
      techBadge: 'Java',
      context: 'University Project',
      summary:
        'Built a text-based library management system in Java to store, organise, search, and retrieve book records efficiently using Java data structures.',
      highlights: [
        'Implemented structured book record storage using Java collections and object modelling.',
        'Built title-based searching logic to query and retrieve stored records cleanly.',
        'Applied logical problem-solving to keep insertion, listing, and lookup predictable.',
      ],
      technologies: [
        'Java',
        'Data Structures',
        'Arrays & ArrayLists',
        'Searching Algorithms',
      ],
      architectureNotes: [
        {
          label: 'Record Storage',
          detail: 'Structured Book objects managed inside Java data structures.',
        },
        {
          label: 'Title Lookup',
          detail: 'Case-insensitive title matching and deterministic result output.',
        },
        {
          label: 'CLI Interface',
          detail: 'Clear text-based command flow for adding, listing, and searching books.',
        },
      ],
    },
    {
      id: 'traffic-light',
      title: 'Traffic Light Simulation',
      techBadge: 'Processing',
      context: 'University Project',
      summary:
        'Developed a visual traffic light simulation in Processing implementing distinct light states and timed transitions driven by conditional logic.',
      highlights: [
        'Modelled discrete Red, Green, and Amber signal states with clean rendering.',
        'Implemented timed state transitions using conditional logic and frame/timer tracking.',
        'Ensured predictable cycle sequencing without invalid multi-light overlap.',
      ],
      technologies: ['Processing', 'Conditional Logic', 'State Transitions'],
      architectureNotes: [
        {
          label: 'State Machine',
          detail: 'Exclusive active phase transitions: Red -> Green -> Amber -> Red.',
        },
        {
          label: 'Timed Control',
          detail: 'Conditional elapsed-time checks governing each signal duration.',
        },
        {
          label: 'Visual Feedback',
          detail: 'Clear active/inactive illumination on a Processing-style canvas.',
        },
      ],
    },
  ] satisfies ProjectInfo[],
  experience: {
    company: 'Ampol',
    role: 'Casual Team Member',
    period: 'October 2025 – Present',
    responsibilities: [
      'Serve customers and resolve enquiries calmly in a fast-paced retail environment.',
      'Operate POS systems and handle cash and card transactions accurately.',
      'Support stocking and daily store operations while working reliably with colleagues.',
    ],
    transferableSkills: [
      {
        title: 'Clear Communication',
        description:
          'Translating customer enquiries into quick resolutions and coordinating handovers smoothly with teammates.',
      },
      {
        title: 'Reliability & Precision',
        description:
          'Maintaining accuracy during high-volume POS cash/card handling and daily operational checklists.',
      },
      {
        title: 'Teamwork Under Pressure',
        description:
          'Supporting colleagues across overlapping store duties during peak trading periods.',
      },
      {
        title: 'Practical Problem-Solving',
        description:
          'Diagnosing everyday operational or customer issues quickly without disrupting service flow.',
      },
    ],
  },
} as const;

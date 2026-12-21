const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const DEFAULT_USER = {
  name: 'Maya Lin',
  email: 'maya.lin@northbridge.edu',
  major: 'B.S. Computer Science',
  semester: 'Semester 5 (Junior)',
  term: 'Fall 2026',
  avatar: asset('avatar_maya.jpg'),
};

export const INITIAL_ASSIGNMENTS = [
  {
    id: 'asg-1',
    courseCode: 'CS 301',
    courseName: 'Data Structures',
    title: 'Red-Black Tree Balancing Lab',
    description:
      'Implement left/right rotations and verify black-height invariants across 50 test cases.',
    dueDate: '2026-12-16',
    status: 'overdue',
    progress: 75,
  },
  {
    id: 'asg-2',
    courseCode: 'MATH 240',
    courseName: 'Linear Algebra',
    title: 'Eigenvalues Problem Set 7',
    description:
      'Complete problems 1â€“12 covering characteristic polynomials and Gram-Schmidt orthogonalization.',
    dueDate: '2026-12-19',
    status: 'pending',
    progress: 40,
  },
  {
    id: 'asg-3',
    courseCode: 'BIO 115',
    courseName: 'Cell Biology',
    title: 'Cellular Respiration Lab Report',
    description:
      'Draft results section with absorbance curves and submit PDF to lab portal.',
    dueDate: '2026-12-22',
    status: 'pending',
    progress: 60,
  },
  {
    id: 'asg-4',
    courseCode: 'ECON 202',
    courseName: 'Macroeconomics',
    title: 'Monetary Policy Case Brief',
    description:
      'Analyzed central bank rate adjustments across 2022â€“2025 inflation cycles.',
    dueDate: '2026-12-12',
    status: 'completed',
    progress: 100,
    submittedLabel: 'Submitted Dec 12, 2026',
  },
];

export const INITIAL_NOTES = [
  {
    id: 'note-1',
    subject: 'CS',
    courseCode: 'CS 301',
    title: 'Graph Algorithms & Dijkstra Cheat Sheet',
    description:
      'Step-by-step trace diagrams for BFS, DFS, Dijkstra, and Bellman-Ford with Big-O comparisons.',
    author: 'Liam Patel',
    avatar: asset('avatar_liam.jpg'),
    date: 'Dec 16',
    size: '2.4 MB',
    format: 'PDF',
    downloads: 128,
    rating: 4.9,
  },
  {
    id: 'note-2',
    subject: 'MATH',
    courseCode: 'MATH 240',
    title: 'Linear Algebra Eigenvalues Workbook',
    description:
      '15 solved practice problems on diagonalization, SVD, and orthogonal projections.',
    author: 'Maya Lin',
    avatar: asset('avatar_maya.jpg'),
    date: 'Dec 15',
    size: '3.1 MB',
    format: 'PDF',
    downloads: 94,
    rating: 4.8,
  },
  {
    id: 'note-3',
    subject: 'BIO',
    courseCode: 'BIO 115',
    title: 'Metabolic Pathways Visual Guide',
    description:
      'Color-coded diagrams of glycolysis, Krebs cycle, and electron transport chain ATP yields.',
    author: 'Sofia Morales',
    avatar: asset('avatar_sofia.jpg'),
    date: 'Dec 14',
    size: '4.6 MB',
    format: 'PDF',
    downloads: 142,
    rating: 5.0,
  },
  {
    id: 'note-4',
    subject: 'ECON',
    courseCode: 'ECON 202',
    title: 'IS-LM & Monetary Policy Summary',
    description:
      'Concise review of fiscal multipliers, central bank tools, and open-economy equilibrium.',
    author: 'Marcus Chen',
    avatar: asset('avatar_marcus.jpg'),
    date: 'Dec 13',
    size: '1.8 MB',
    format: 'PDF',
    downloads: 76,
    rating: 4.7,
  },
];

export const INITIAL_PARTNERS = [
  {
    id: 'partner-liam',
    name: 'Liam Patel',
    major: 'Data Science',
    semester: '5',
    semesterLabel: 'Semester 5',
    match: 95,
    primarySubject: 'CS 301',
    courses: ['CS 301', 'MATH 240'],
    mode: 'Library Meetup',
    modeFilter: 'Library Meetup',
    availability: 'Available Tue, Thu',
    bio: 'Prepping for CS 301 finals and LeetCode graph problems. Usually at the Science Library 2nd floor after 3 PM.',
    avatar: asset('avatar_liam.jpg'),
    highlightMatch: true,
  },
  {
    id: 'partner-sofia',
    name: 'Sofia Morales',
    major: 'Biomedical Eng',
    semester: '5',
    semesterLabel: 'Semester 5',
    match: 88,
    primarySubject: 'BIO 115',
    courses: ['BIO 115', 'CHEM 201'],
    mode: 'Hybrid',
    modeFilter: 'In-person or Online',
    availability: 'Available Mon, Wed',
    bio: 'Looking for a lab partner to cross-check BIO 115 respiration data and quiz each other on metabolic pathways.',
    avatar: asset('avatar_sofia.jpg'),
    highlightMatch: false,
  },
  {
    id: 'partner-marcus',
    name: 'Marcus Chen',
    major: 'Economics',
    semester: '3',
    semesterLabel: 'Semester 3',
    match: 84,
    primarySubject: 'ECON 202',
    courses: ['ECON 202', 'MATH 240'],
    mode: 'Online',
    modeFilter: 'Virtual Video Call',
    availability: 'Available Evenings',
    bio: 'Running an evening ECON 202 & MATH 240 problem-solving group over Zoom. Happy to share past mock exams.',
    avatar: asset('avatar_marcus.jpg'),
    highlightMatch: false,
  },
];

export const INITIAL_NOTICES = [
  {
    id: 'notice-1',
    category: 'announcement',
    badge: 'University Announcement',
    badgeStyle: 'bg-light-secondary-container text-light-on-secondary-container',
    date: 'Dec 17, 2026',
    dateStyle: 'text-light-outline',
    title: 'Spring 2027 Course Registration Window Opens Jan 4',
    body: 'Juniors and seniors may begin enrolling at 8:00 AM via the Student Portal. Ensure all academic advisor holds are cleared before December 23.',
    source: 'Office of the Registrar',
    tag: 'Priority Notice',
    tagStyle: 'text-light-secondary',
  },
  {
    id: 'notice-2',
    category: 'deadline',
    badge: 'Important Deadline',
    badgeStyle: 'bg-light-error-container text-light-on-error-container',
    date: 'Due Dec 23, 2026',
    dateStyle: 'text-light-error',
    title: 'Winter Housing & Dining Plan Renewal Deadline',
    body: 'Students staying on campus during winter break must submit their residence hall extension form before 5:00 PM on December 23.',
    source: 'Campus Housing Services',
    tag: 'Action Required',
    tagStyle: 'text-light-error',
  },
  {
    id: 'notice-3',
    category: 'event',
    badge: 'Campus Event',
    badgeStyle: 'bg-success-container text-on-success-container',
    date: 'Dec 20, 2026 â€¢ 6:00 PM',
    dateStyle: 'text-light-outline',
    title: '24-Hour Science Library Study Night & Free Espresso Bar',
    body: 'The Main Science Library will remain open 24/7 through December 23 with quiet study zones, peer tutoring desks, and complimentary refreshments.',
    source: 'Student Union & Library',
    tag: 'Science Library Hall',
    tagStyle: 'text-light-secondary',
  },
];

export const EXAM_SCHEDULE = [
  {
    course: 'CS 301 Final',
    time: 'Dec 21 â€¢ 9:00 AM',
    location: 'Engineering Auditorium B â€¢ Seat 42',
  },
  {
    course: 'MATH 240 Final',
    time: 'Dec 22 â€¢ 1:30 PM',
    location: 'Newton Hall 204 â€¢ Seat 18',
  },
  {
    course: 'BIO 115 Final',
    time: 'Dec 23 â€¢ 10:00 AM',
    location: 'Life Sciences 101 â€¢ Seat 11',
  },
];

export const KEY_ACADEMIC_DATES = [
  { label: 'Last day of classes', date: 'Dec 18' },
  { label: 'Final exams week', date: 'Dec 21â€“24' },
  { label: 'Grades published', date: 'Dec 30' },
];

export const QUICK_PROMPTS = [
  {
    label: 'Explain eigenvalues with a 2x2 example',
    prompt: 'Explain eigenvalues and eigenvectors with a simple 2x2 matrix example.',
  },
  {
    label: 'Generate a 5-question BIO 115 quiz',
    prompt: 'Create a 5-question multiple-choice quiz on Cellular Respiration.',
  },
  {
    label: 'Summarize fiscal vs. monetary policy',
    prompt: 'Summarize the difference between fiscal and monetary policy for ECON 202.',
  },
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'msg-1',
    role: 'user',
    text: 'Can you explain Red-Black Tree balancing in simple terms before my CS 301 lab?',
  },
  {
    id: 'msg-2',
    role: 'assistant',
    type: 'explanation',
    intro:
      'Think of a Red-Black Tree as a regular Binary Search Tree with color rules that stop it from leaning too far to one side:',
    bullets: [
      {
        lead: 'Root is always black',
        body: 'and every leaf (NIL) is black.',
      },
      {
        lead: 'No two reds in a row:',
        body: 'a red node cannot have a red parent or child.',
      },
      {
        lead: 'Equal black depth:',
        body: 'every path from a node to its leaves passes through the exact same number of black nodes.',
      },
    ],
    tip: 'Tip: When an insertion creates two reds in a row, recolor if the uncle is red, or rotate if the uncle is black.',
  },
  {
    id: 'msg-3',
    role: 'user',
    text: 'Generate a quick practice quiz on this!',
  },
  {
    id: 'msg-4',
    role: 'assistant',
    type: 'quiz',
    courseCode: 'CS 301',
    quizLabel: 'Practice Quiz â€¢ Question 1 of 3',
    question:
      'What is the worst-case time complexity for searching a balanced Red-Black Tree with n nodes?',
    options: [
      { label: 'A. O(1)', isCorrect: false },
      { label: 'B. O(log n)', isCorrect: true },
      { label: 'C. O(n)', isCorrect: false },
      { label: 'D. O(n log n)', isCorrect: false },
    ],
    explanation:
      'Correct! The height of a Red-Black Tree is always bounded by 2 log2(n + 1), guaranteeing O(log n) search.',
  },
];

export const COURSE_OPTIONS = [
  'CS 301: Data Structures',
  'MATH 240: Linear Algebra',
  'BIO 115: Cell Biology',
  'ECON 202: Macroeconomics',
];

export function formatDueDate(isoDate) {
  if (!isoDate) return 'TBD';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(isoDate) {
  if (!isoDate) return 'TBD';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function generateTutorReply(prompt, course) {
  const lower = prompt.toLowerCase();

  if (lower.includes('eigen')) {
    return {
      role: 'assistant',
      type: 'explanation',
      intro:
        'For a square matrix A, an eigenvector v only gets stretched (not rotated) by a scalar eigenvalue Î», so Av = Î»v:',
      bullets: [
        {
          lead: 'Example matrix:',
          body: 'Take A = [[4, 1], [2, 3]].',
        },
        {
          lead: 'Characteristic equation:',
          body: 'det(A âˆ’ Î»I) = (4 âˆ’ Î»)(3 âˆ’ Î») âˆ’ 2 = Î»Â² âˆ’ 7Î» + 10 = (Î» âˆ’ 5)(Î» âˆ’ 2) = 0.',
        },
        {
          lead: 'Eigenvalues:',
          body: 'Î»â‚ = 5 (eigenvector [1, 1]) and Î»â‚‚ = 2 (eigenvector [1, âˆ’2]).',
        },
      ],
      tip: 'Tip: Quick check â€” the sum of eigenvalues (5 + 2 = 7) always equals the trace (4 + 3 = 7), and their product equals det(A).',
    };
  }

  if (lower.includes('respiration') || lower.includes('bio 115')) {
    return {
      role: 'assistant',
      type: 'quiz',
      courseCode: 'BIO 115',
      quizLabel: 'Practice Quiz â€¢ Cell Biology',
      question:
        'Which stage of cellular respiration produces the largest share of ATP?',
      options: [
        { label: 'A. Glycolysis', isCorrect: false },
        { label: 'B. Pyruvate oxidation', isCorrect: false },
        { label: 'C. Citric acid cycle', isCorrect: false },
        { label: 'D. Oxidative phosphorylation', isCorrect: true },
      ],
      explanation:
        'Correct! Oxidative phosphorylation (electron transport chain + chemiosmosis) generates roughly 26â€“28 of the ~30â€“32 total ATP per glucose.',
    };
  }

  if (lower.includes('fiscal') || lower.includes('monetary') || lower.includes('econ')) {
    return {
      role: 'assistant',
      type: 'explanation',
      intro:
        'Both policies stabilize the economy, but they are controlled by different institutions and tools:',
      bullets: [
        {
          lead: 'Fiscal policy:',
          body: 'Set by the government (legislature/executive) using taxes and public spending to shift the IS curve.',
        },
        {
          lead: 'Monetary policy:',
          body: 'Set by the central bank using interest rates, open market operations, and reserve requirements to shift the LM curve.',
        },
        {
          lead: 'Implementation lag:',
          body: 'Monetary policy acts quickly, while fiscal policy often faces legislative delays.',
        },
      ],
      tip: 'Tip: Remember in IS-LM graphs â€” expansionary fiscal policy raises output and interest rates (crowding out), whereas expansionary monetary policy raises output and lowers rates.',
    };
  }

  if (lower.includes('quiz')) {
    return {
      role: 'assistant',
      type: 'quiz',
      courseCode: course.split(':')[0] || 'STUDY',
      quizLabel: 'Practice Quiz â€¢ Generated',
      question: `Quick check for ${course}: Which study strategy gives the strongest long-term exam retention?`,
      options: [
        { label: 'A. Re-reading notes passively', isCorrect: false },
        { label: 'B. Active recall & spaced repetition', isCorrect: true },
        { label: 'C. Highlighting every sentence', isCorrect: false },
        { label: 'D. Cramming the night before', isCorrect: false },
      ],
      explanation:
        'Correct! Testing yourself (active recall) spaced across multiple days strengthens memory retrieval far more effectively than passive review.',
    };
  }

  return {
    role: 'assistant',
    type: 'explanation',
    intro: `Here is a focused breakdown for ${course} based on "${prompt}":`,
    bullets: [
      {
        lead: 'Core concept:',
        body: 'Start by writing down the key definitions, constraints, and boundary conditions in one sentence each.',
      },
      {
        lead: 'Worked example:',
        body: 'Solve one small concrete case by hand before generalizing to larger inputs or proofs.',
      },
      {
        lead: 'Self-test:',
        body: 'Close your notes and explain why the rule holds â€” any hesitation marks the exact step to review.',
      },
    ],
    tip: 'Tip: Ask me to "generate a quiz" on this topic to turn it into a quick multiple-choice check!',
  };
}

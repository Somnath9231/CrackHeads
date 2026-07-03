import { StudyModule, Question, InterviewCard } from '../types';

export const GET_MODULES_BY_GOAL = (goal: string): StudyModule[] => {
  const lowercaseGoal = goal.toLowerCase();

  const standardAptitudeModules: StudyModule[] = [
    {
      id: 'apt-1',
      title: 'Quantitative Aptitude',
      category: 'aptitude',
      progress: 40,
      difficulty: 'Intermediate',
      estimatedHours: 12,
      completed: false,
      description: 'Master permutation & combination, probability, percentages, time-speed-distance, and data interpretation.',
      subtopics: ['Probability & Bayes Theorem', 'Permutations & Combinations', 'Work and Time Calculations', 'Venn Diagrams']
    },
    {
      id: 'apt-2',
      title: 'Logical Reasoning & Game Theory',
      category: 'aptitude',
      progress: 75,
      difficulty: 'Intermediate',
      estimatedHours: 8,
      completed: false,
      description: 'Advanced logical reasoning, blood relations, syllogisms, puzzle-solving, and classic game theory vectors.',
      subtopics: ['Syllogisms & Analytical Reasoning', 'Puzzles & Grid arrangements', 'Game Theory & Decision Matrix']
    },
    {
      id: 'soft-1',
      title: 'Executive Communication & Pitching',
      category: 'soft-skills',
      progress: 90,
      difficulty: 'Beginner',
      estimatedHours: 6,
      completed: true,
      description: 'Nail behavior rounds, resume walk-throughs, elevate verbal clarity, and learn professional email writing.',
      subtopics: ['Elevator Pitch Mastery', 'STAR Method for Behavioral questions', 'Corporate Etiquette']
    }
  ];

  if (lowercaseGoal.includes('ai') || lowercaseGoal.includes('machine') || lowercaseGoal.includes('data')) {
    return [
      {
        id: 'ai-1',
        title: 'Foundations of Linear Algebra & Statistics',
        category: 'core',
        progress: 80,
        difficulty: 'Advanced',
        estimatedHours: 15,
        completed: false,
        description: 'Matrices, eigenvectors, SVD, probability distributions, regression, and covariance matrices.',
        subtopics: ['Eigenvalues & Eigenvectors', 'Singular Value Decomposition (SVD)', 'Bayesian Probability', 'Hypothesis Testing']
      },
      {
        id: 'ai-2',
        title: 'Machine Learning Algorithms',
        category: 'technical',
        progress: 60,
        difficulty: 'Intermediate',
        estimatedHours: 25,
        completed: false,
        description: 'Deep-dive into supervised, unsupervised learning, gradient descent optimization, and loss function fine-tuning.',
        subtopics: ['Support Vector Machines', 'Decision Trees & Random Forests', 'K-Means Clustering', 'Stochastic Gradient Descent']
      },
      {
        id: 'ai-3',
        title: 'Deep Learning & Neural Networks',
        category: 'technical',
        progress: 25,
        difficulty: 'Advanced',
        estimatedHours: 30,
        completed: false,
        description: 'Building multi-layer perceptrons, backpropagation mechanics, convolutional layers, and transformers.',
        subtopics: ['Backpropagation & Loss Functions', 'Convolutional Neural Networks (CNN)', 'Recurrent Networks & LSTMs', 'Attention Mechanics & Transformers']
      },
      {
        id: 'ai-4',
        title: 'Large Language Models & Prompt Engineering',
        category: 'tools',
        progress: 0,
        difficulty: 'Intermediate',
        estimatedHours: 10,
        completed: false,
        description: 'Working with Gemini API, tokenizers, system context guidance, and building RAG pipelines.',
        subtopics: ['Tokenization & Embeddings', 'Vector Databases (Chroma, Pinecone)', 'Retrieval-Augmented Generation (RAG)']
      },
      ...standardAptitudeModules
    ];
  }

  if (lowercaseGoal.includes('ui') || lowercaseGoal.includes('ux') || lowercaseGoal.includes('design')) {
    return [
      {
        id: 'ui-1',
        title: 'UI Design Principles & Typography',
        category: 'core',
        progress: 95,
        difficulty: 'Beginner',
        estimatedHours: 10,
        completed: true,
        description: 'Color theory, grids, visual hierarchy, line heights, font pairings, and responsive auto-layouts.',
        subtopics: ['Typography Hierarchy & Scales', 'Grid Systems (8pt vs 12pt)', 'The Psychology of Contrast']
      },
      {
        id: 'ui-2',
        title: 'Figma Component Systems & Auto-Layout',
        category: 'technical',
        progress: 70,
        difficulty: 'Intermediate',
        estimatedHours: 18,
        completed: false,
        description: 'Master variables, design tokens, responsive layout constraints, interactive variant triggers, and smart animations.',
        subtopics: ['Variants & Boolean Properties', 'Auto Layout v5 & Wrapping', 'Figma Prototyping Interactions']
      },
      {
        id: 'ui-3',
        title: 'User Research & Wireframing',
        category: 'technical',
        progress: 30,
        difficulty: 'Intermediate',
        estimatedHours: 14,
        completed: false,
        description: 'Conduct user surveys, map out structural user flows, perform comprehensive competitive analysis, and draw lo-fi skeletons.',
        subtopics: ['A/B Testing Methodologies', 'Persona Definition Trees', 'Information Architecture Planning']
      },
      {
        id: 'ui-4',
        title: 'Portfolio & Case Study Production',
        category: 'tools',
        progress: 10,
        difficulty: 'Advanced',
        estimatedHours: 20,
        completed: false,
        description: 'Write convincing design portfolios, detail structural decisions, mock high-fidelity cases, and present in front of stakeholders.',
        subtopics: ['Writing Compelling Case Studies', 'Pitching UX Solutions', 'Design Critique Readiness']
      },
      ...standardAptitudeModules
    ];
  }

  // Default / SWE / Frontend / Backend / Full Stack modules
  return [
    {
      id: 'swe-1',
      title: 'Advanced Data Structures (DSA)',
      category: 'core',
      progress: 75,
      difficulty: 'Advanced',
      estimatedHours: 24,
      completed: false,
      description: 'Master binary search trees, segment trees with lazy propagation, graphs, and dynamic programming.',
      subtopics: ['Segment Trees & Fenwick Trees', 'Tarjan\'s Strongly Connected Components', 'Multi-dimensional Dynamic Programming']
    },
    {
      id: 'swe-2',
      title: 'Scalable System Design (HLD)',
      category: 'technical',
      progress: 45,
      difficulty: 'Advanced',
      estimatedHours: 20,
      completed: false,
      description: 'Design distributed architectures, microservices, CDN edge nodes, sharded databases, and message brokers.',
      subtopics: ['Consistent Hashing & CAP Theorem', 'Kafka & Event-Driven pipelines', 'Database Replication & Sharding']
    },
    {
      id: 'swe-3',
      title: 'Database Management Systems (DBMS)',
      category: 'core',
      progress: 100,
      difficulty: 'Intermediate',
      estimatedHours: 10,
      completed: true,
      description: 'Relational algebra, normal forms (1NF-3NF, BCNF), indexing metrics, transational isolation levels (ACID), and SQL tuning.',
      subtopics: ['ACID Transactions & Lock Levels', 'B+ Tree Indexing Architecture', 'SQL Query Execution Plans']
    },
    {
      id: 'swe-4',
      title: 'Operating Systems & Concurrency',
      category: 'technical',
      progress: 20,
      difficulty: 'Intermediate',
      estimatedHours: 12,
      completed: false,
      description: 'Processes vs threads, CPU scheduling algorithms, virtual memory, page fault management, and mutex concurrency controls.',
      subtopics: ['Virtual Memory & Page Replacement', 'Mutex, Semaphores & Deadlocks', 'Low-level Thread Pools']
    },
    {
      id: 'swe-5',
      title: 'Advanced Web Architecture',
      category: 'technical',
      progress: 85,
      difficulty: 'Intermediate',
      estimatedHours: 16,
      completed: false,
      description: 'Modern front-end state rendering, virtual DOM engines, browser rendering critical paths, and HTTP/3 performance.',
      subtopics: ['React 19 Concurrent Features', 'Browser Critical Rendering Path', 'WebSockets & Server-Sent Events']
    },
    ...standardAptitudeModules
  ];
};

export const MOCK_INTERVIEW_CARDS: InterviewCard[] = [
  {
    id: 'int-1',
    question: 'How do you design a high-performance, distributed LRU cache with consistent hashing?',
    answer: 'A distributed LRU Cache combines multiple elements:\n1. Consists of a Hash Map paired with a Doubly Linked List for O(1) key access and eviction updates.\n2. In a distributed context, we use Consistent Hashing (e.g. Ring-topology) to distribute cache keys across multiple server nodes. Virtual nodes are added to prevent hot-spot issues.\n3. Replication: Nodes replicate cache states to their immediate clockwise neighbors to maintain high availability.\n4. Eviction: Each node runs a local LRU eviction policy when capacity bounds are exceeded. If a node fails, adjacent servers pick up the request payload, falling back to database querying only as a last resort.',
    category: 'System Design',
    difficulty: 'Hard',
    estimatedTime: '15 mins',
    bookmarked: false
  },
  {
    id: 'int-2',
    question: 'What is the exact difference between Mutex and Semaphore? Can you implement a Thread-safe queue?',
    answer: 'A Mutex is a locking mechanism that synchronizes access to a resource. It is owned by a single thread at a time (ownership concept).\nA Semaphore is a signaling mechanism. A counting semaphore maintains an internal counter, letting a specific maximum number of threads access a pool concurrently.\nTo build a thread-safe Queue:\n1. Use a standard FIFO queue container.\n2. Guard operations with a Mutex (std::mutex or ReentrantLock).\n3. Use two Condition Variables: "not_empty" and "not_full" to block threads when retrieving from an empty queue or writing to a full queue.',
    category: 'Technical',
    difficulty: 'Medium',
    estimatedTime: '10 mins',
    bookmarked: true
  },
  {
    id: 'int-3',
    question: 'Can you write a self-balancing AVL Tree insertion algorithm? Explain how rotation works.',
    answer: 'An AVL Tree is a self-balancing Binary Search Tree where the height difference between left and right subtrees (Balance Factor) of any node is at most 1.\nRotation preserves BST properties while restoring balance:\n- Left-Left (LL) imbalance: Handled with a single Right Rotation.\n- Right-Right (RR) imbalance: Handled with a single Left Rotation.\n- Left-Right (LR) imbalance: Handled by left-rotating the left child, then right-rotating the target node.\n- Right-Left (RL) imbalance: Handled by right-rotating the right child, then left-rotating the target node.\nAll rotations take O(1) auxiliary time as they simply rearrange pointers.',
    category: 'Coding',
    difficulty: 'Hard',
    estimatedTime: '20 mins',
    bookmarked: false
  },
  {
    id: 'int-4',
    question: 'How do you handle a toxic teammate or a team member who is underperforming on a client-critical sprint?',
    answer: 'I employ the "Empathy-First, Alignment-Second" framework:\n1. Private Dialogue: Set up a comfortable 1-on-1 to understand if there are external stressors, technical gaps, or personal issues hindering performance.\n2. Root Cause & Support: If there is a skills barrier, I offer peer programming or reference material. If it is alignment, I re-verify role expectations.\n3. Transparent Tracking: Clearly divide sprint tasks into bite-sized units and set intermediate micro-milestones.\n4. Escalate Logically: If the underperformance continues and threatens client delivery despite team coaching efforts, I involve the engineering manager with documented evidence while maintaining respectful confidentiality.',
    category: 'Behavioral',
    difficulty: 'Easy',
    estimatedTime: '5 mins',
    bookmarked: false
  },
  {
    id: 'int-5',
    question: 'Explain the difference between a Clustered and Non-Clustered index in PostgreSQL or MySQL.',
    answer: '1. Clustered Index: Determines the physical order of data stored inside the table. A table can have ONLY ONE clustered index (usually the primary key) because rows can only be ordered in one way physically.\n2. Non-Clustered Index: A separate logical structure that stores keys along with a physical pointer pointing to the real row location. A table can have multiple non-clustered indexes. Reading via non-clustered index requires an additional lookup step to fetch the full row, unless the query is fully covered by the index columns.',
    category: 'Technical',
    difficulty: 'Medium',
    estimatedTime: '8 mins',
    bookmarked: false
  },
  {
    id: 'int-6',
    question: 'Why did you choose this specific career path, and where do you envision your skills scaling in the next 3 years?',
    answer: 'I chose this career path because of my profound curiosity for distributed networks and high-throughput software architecture. Over the next three years, I plan to master asynchronous event processing pipelines and edge delivery system patterns, progressing from writing solid module components to leading architectural design decisions for high-availability systems handling millions of concurrent requests.',
    category: 'HR',
    difficulty: 'Easy',
    estimatedTime: '5 mins',
    bookmarked: false
  }
];

export const MOCK_TEST_QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Which of the following data structures is optimal for implementing an priority queue with O(1) retrieval?',
    options: ['Standard Doubly Linked List', 'Min/Max Binary Heap', 'Self-Balancing Red-Black Tree', 'Unsorted Dynamic Array'],
    correctIndex: 1,
    explanation: 'A Binary Heap provides O(1) access to the priority element (root node), and logarithmic O(log N) inserts and deletes, making it ideal for priority queues.'
  },
  {
    id: 2,
    question: 'In a distributed system, what does the CAP Theorem state you must sacrifice if network partitions occur (P)?',
    options: ['Either Consistency (C) or Availability (A)', 'Both Consistency & Availability simultaneously', 'Only horizontal replication options', 'Data durability and write transaction logs'],
    correctIndex: 0,
    explanation: 'If a network partition occurs, a system can either stop accepting writes to maintain Consistency (choosing C), or accept writes on isolated nodes sacrificing Consistency to maintain Availability (choosing A).'
  },
  {
    id: 3,
    question: 'What is the average time complexity of searching for a key in a Hash Map with quadratic probing if load factor exceeds 0.8?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N^2)'],
    correctIndex: 0,
    explanation: 'Under normal operations, Hash Map searches take average O(1) time. However, as the load factor becomes extreme, search speeds degrade closer to linear O(N) due to collision resolution sequences.'
  },
  {
    id: 4,
    question: 'Which database normalization level requires the removal of transitive dependencies?',
    options: ['First Normal Form (1NF)', 'Second Normal Form (2NF)', 'Third Normal Form (3NF)', 'Boyce-Codd Normal Form (BCNF)'],
    correctIndex: 2,
    explanation: 'Third Normal Form (3NF) requires that a table is in 2NF and has no transitive functional dependencies (i.e., non-prime attributes must only depend directly on the superkey).'
  },
  {
    id: 5,
    question: 'In a multi-threaded system, what is "Priority Inversion"?',
    options: [
      'When a low-priority thread holds a shared lock required by a high-priority thread, blocking it.',
      'When priority cues are processed backwards from lowest to highest numerical values.',
      'When garbage collection routines take priority over foreground render threads.',
      'When the OS scheduler runs out of thread IDs due to recursive loop allocations.'
    ],
    correctIndex: 0,
    explanation: 'Priority inversion is a scenario where a low-priority thread holds a lock that a high-priority thread needs, and is prevented from releasing it because medium-priority threads are preempting the low-priority thread.'
  },
  {
    id: 6,
    question: 'What is the purpose of "Lazy Propagation" inside a Segment Tree?',
    options: [
      'To delay tree initialization until first retrieval query.',
      'To perform range updates in O(log N) rather than O(N) by postponing node updates until needed.',
      'To use garbage collectors to reclaim memory when nodes become empty.',
      'To balance the height of search branches dynamically using red-black algorithms.'
    ],
    correctIndex: 1,
    explanation: 'Lazy propagation optimizes range update operations in a Segment Tree. Instead of recursively updating all children, we store a "lazy" update value in parent nodes and propagate it down only when querying those paths.'
  },
  {
    id: 7,
    question: 'Which of the following is an idempotent HTTP operation by definition?',
    options: ['POST', 'PATCH', 'GET', 'None of the above'],
    correctIndex: 2,
    explanation: 'GET, PUT, and DELETE are idempotent because executing them multiple times produces the identical side-effects. POST is not idempotent.'
  },
  {
    id: 8,
    question: 'What is the main benefit of consistent hashing over standard modular hashing (hash(key) % N)?',
    options: [
      'It creates stronger cryptographic distribution signatures.',
      'It ensures constant-time O(1) hash calculation for complex objects.',
      'When server nodes are added/removed, only a minimal fraction of keys need to be re-mapped.',
      'It eliminates bucket collisions entirely.'
    ],
    correctIndex: 2,
    explanation: 'Consistent hashing ensures that when the number of server nodes changes, only K/N keys are remapped on average, preventing global redistribution cache storms.'
  },
  {
    id: 9,
    question: 'Which routing protocol is widely used to exchange routing details between autonomous systems (AS) on the Internet?',
    options: ['RIP', 'OSPF', 'BGP', 'ICMP'],
    correctIndex: 2,
    explanation: 'BGP (Border Gateway Protocol) is the standardized exterior gateway protocol designed to exchange routing and reachability information between autonomous systems.'
  },
  {
    id: 10,
    question: 'What does the ACID "Isolation" property guarantee?',
    options: [
      'Transactions must survive server crashes and power failures.',
      'Concurrent transactions execute without interfering with one another.',
      'Data is validated against schema checks before write actions commit.',
      'Database servers can be clustered geographically without latency delays.'
    ],
    correctIndex: 1,
    explanation: 'Isolation ensures that the execution of concurrent transactions yields a database state equivalent to executing them sequentially.'
  }
];

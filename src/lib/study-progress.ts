import { BookOpen, Code2, Database, GitBranch, Server } from "lucide-react";

export type StudySet = {
  id: string;
  title: string;
  subject: string;
  cards: number;
  quizzes: number;
  progress: number;
  accuracy: number;
  weakQuestions: number;
  minutesThisWeek: number;
  lastStudied: string;
  accent: string;
};

export type WeakQuestion = {
  id: string;
  setId: string;
  category: string;
  difficulty: string;
  prompt: string;
  correctAnswer: string;
  whyWeak: string;
};

export type InterviewQuestion = {
  id: string;
  category: string;
  difficulty: string;
  question: string;
  answer: string;
  hint: string;
  keywords: string[];
  icon: typeof Code2;
};

export const studySets: StudySet[] = [
  {
    id: "software-architecture",
    title: "Software Architecture: Design Patterns",
    subject: "Architecture",
    cards: 36,
    quizzes: 4,
    progress: 72,
    accuracy: 81,
    weakQuestions: 4,
    minutesThisWeek: 86,
    lastStudied: "Today",
    accent: "bg-primary/10 text-primary",
  },
  {
    id: "data-structures",
    title: "Data Structures: Trees & Graphs",
    subject: "Algorithms",
    cards: 22,
    quizzes: 3,
    progress: 48,
    accuracy: 64,
    weakQuestions: 7,
    minutesThisWeek: 42,
    lastStudied: "Yesterday",
    accent: "bg-accent/15 text-accent",
  },
  {
    id: "web-apis",
    title: "Web APIs: REST & Authentication",
    subject: "Backend",
    cards: 16,
    quizzes: 2,
    progress: 28,
    accuracy: 58,
    weakQuestions: 5,
    minutesThisWeek: 25,
    lastStudied: "3 days ago",
    accent: "bg-secondary text-secondary-foreground",
  },
];

export const weakQuestions: WeakQuestion[] = [
  {
    id: "api-authz",
    setId: "web-apis",
    category: "Backend",
    difficulty: "Mid",
    prompt: "What is the difference between authentication and authorization?",
    correctAnswer:
      "Authentication verifies who the user is. Authorization checks what that verified user is allowed to access or do.",
    whyWeak: "You missed this twice in REST API practice.",
  },
  {
    id: "tree-bfs-dfs",
    setId: "data-structures",
    category: "Algorithms",
    difficulty: "Junior",
    prompt: "When would you choose BFS over DFS in a tree or graph?",
    correctAnswer:
      "Use BFS when you need the shortest path in an unweighted graph or want to explore level by level. DFS is better for deep traversal and backtracking.",
    whyWeak: "Shortest-path questions lowered your quiz accuracy.",
  },
  {
    id: "pattern-strategy",
    setId: "software-architecture",
    category: "Architecture",
    difficulty: "Mid",
    prompt: "What problem does the Strategy pattern solve?",
    correctAnswer:
      "Strategy lets you swap related algorithms or behaviors behind a shared interface without changing the code that uses them.",
    whyWeak: "Pattern intent was less clear than implementation details.",
  },
  {
    id: "index-write-cost",
    setId: "data-structures",
    category: "Data",
    difficulty: "Mid",
    prompt: "Why can a database index slow down writes?",
    correctAnswer:
      "Every insert, update, or delete may also need to update the index structure, so writes do extra work even though reads can become faster.",
    whyWeak: "You remembered read benefits but missed write tradeoffs.",
  },
];

export const interviewQuestions: InterviewQuestion[] = [
  {
    id: "react-state",
    category: "Frontend",
    difficulty: "Junior",
    question: "What is the difference between props and state in React?",
    answer:
      "Props are passed from a parent component and should be treated as read-only. State belongs to the component and changes over time through user actions, server data, or app logic.",
    hint: "Think about ownership: who controls the data?",
    keywords: ["parent", "read-only", "component", "changes", "state"],
    icon: Code2,
  },
  {
    id: "rest-auth",
    category: "Backend",
    difficulty: "Mid",
    question: "How would you protect a REST API endpoint?",
    answer:
      "Use authentication to identify the user, authorization to check permissions, input validation to reject bad data, rate limiting for abuse protection, and HTTPS to protect traffic.",
    hint: "Authentication answers who you are. Authorization answers what you can do.",
    keywords: ["authentication", "authorization", "validation", "rate", "https"],
    icon: Server,
  },
  {
    id: "sql-index",
    category: "Data",
    difficulty: "Mid",
    question: "What is a database index and when can it hurt performance?",
    answer:
      "An index helps the database find rows faster, like a lookup table. It can hurt write performance because inserts, updates, and deletes also need to update the index.",
    hint: "Indexes speed up reads but add work to writes.",
    keywords: ["faster", "lookup", "write", "insert", "update"],
    icon: Database,
  },
  {
    id: "git-rebase",
    category: "Git",
    difficulty: "Junior",
    question: "What is the difference between merge and rebase?",
    answer:
      "Merge preserves the branch history and creates a merge commit. Rebase moves your commits on top of another branch, creating a cleaner linear history.",
    hint: "One preserves the graph, the other rewrites your local story.",
    keywords: ["merge", "history", "commit", "rebase", "linear"],
    icon: GitBranch,
  },
];

export const progressSummary = {
  sets: studySets.length,
  cards: studySets.reduce((sum, set) => sum + set.cards, 0),
  quizzes: studySets.reduce((sum, set) => sum + set.quizzes, 0),
  weakQuestions: weakQuestions.length,
  minutesThisWeek: studySets.reduce((sum, set) => sum + set.minutesThisWeek, 0),
  averageProgress: Math.round(studySets.reduce((sum, set) => sum + set.progress, 0) / studySets.length),
  averageAccuracy: Math.round(studySets.reduce((sum, set) => sum + set.accuracy, 0) / studySets.length),
  strongestSet: studySets.reduce((best, set) => (set.accuracy > best.accuracy ? set : best), studySets[0]),
  weakestSet: studySets.reduce((weakest, set) => (set.accuracy < weakest.accuracy ? set : weakest), studySets[0]),
};

export const progressTrend = [
  { day: "Mon", minutes: 18 },
  { day: "Tue", minutes: 24 },
  { day: "Wed", minutes: 16 },
  { day: "Thu", minutes: 34 },
  { day: "Fri", minutes: 28 },
  { day: "Sat", minutes: 41 },
  { day: "Sun", minutes: 12 },
];

export const defaultStudyIcon = BookOpen;

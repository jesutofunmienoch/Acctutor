export const universities = [
  { id: "1", name: "University of Ibadan", short: "UI", logo: "🎓" },
  { id: "2", name: "University of Lagos", short: "UNILAG", logo: "🏛️" },
  { id: "3", name: "Obafemi Awolowo University", short: "OAU", logo: "📚" },
  { id: "4", name: "Lagos State University", short: "LASU", logo: "🎒" },
  { id: "5", name: "Federal University of Tech Akure", short: "FUTA", logo: "⚗️" },
];

export const allUniversityNames = [
  "UI", "UNILAG", "OAU", "LASU", "FUTA", "ABU", "UNIBEN", "UNIPORT", "EKSU", "FUNAAB",
];

export const departments = [
  { id: "1", universityId: "1", name: "Computer Science", code: "CSC" },
  { id: "2", universityId: "1", name: "Electrical Engineering", code: "EEE" },
  { id: "3", universityId: "1", name: "Medicine & Surgery", code: "MED" },
  { id: "4", universityId: "2", name: "Computer Science", code: "CSC" },
  { id: "5", universityId: "2", name: "Mass Communication", code: "MAC" },
];

export const courses = [
  {
    id: "1", departmentId: "1", code: "CSC 301", name: "Data Structures & Algorithms",
    level: "300", description: "Fundamental data structures and algorithmic techniques.",
    resourceCount: 24, questionCount: 18, semester: "First",
  },
  {
    id: "2", departmentId: "1", code: "CSC 302", name: "Operating Systems",
    level: "300", description: "Concepts in modern operating system design.",
    resourceCount: 17, questionCount: 12, semester: "Second",
  },
  {
    id: "3", departmentId: "1", code: "CSC 201", name: "Introduction to Programming",
    level: "200", description: "Basics of programming using Python.",
    resourceCount: 32, questionCount: 41, semester: "First",
  },
  {
    id: "4", departmentId: "1", code: "CSC 401", name: "Artificial Intelligence",
    level: "400", description: "AI concepts including search, ML, and neural networks.",
    resourceCount: 11, questionCount: 9, semester: "First",
  },
  {
    id: "5", departmentId: "1", code: "CSC 205", name: "Discrete Mathematics",
    level: "200", description: "Logic, sets, relations, graphs, and combinatorics.",
    resourceCount: 28, questionCount: 22, semester: "Second",
  },
];

export const resources = [
  {
    id: "1", courseId: "1", title: "2023 Final Exam Past Questions",
    description: "Complete questions from the 2023 final exams with some solutions.",
    type: "past_question", fileType: "pdf", fileSize: "2.3 MB", year: "2023",
    semester: "First", downloads: 342,
    uploader: { name: "Chukwuemeka O.", avatar: "CO" }, uploadedAt: "2 days ago",
  },
  {
    id: "2", courseId: "1", title: "Week 1-6 Lecture Notes — Sorting Algorithms",
    description: "Comprehensive notes covering bubble, merge, quick sort.",
    type: "lecture_note", fileType: "pdf", fileSize: "4.1 MB", year: "2023",
    semester: "First", downloads: 198,
    uploader: { name: "Adaeze N.", avatar: "AN" }, uploadedAt: "1 week ago",
  },
  {
    id: "3", courseId: "1", title: "2022 Second Semester Exam Questions",
    description: "Past questions from 2022 with marking scheme.",
    type: "past_question", fileType: "pdf", fileSize: "1.8 MB", year: "2022",
    semester: "Second", downloads: 521,
    uploader: { name: "Tunde B.", avatar: "TB" }, uploadedAt: "3 months ago",
  },
  {
    id: "4", courseId: "1", title: "Graph Theory & Trees — Slides",
    description: "Lecturer slides on graph traversal algorithms.",
    type: "lecture_note", fileType: "ppt", fileSize: "8.7 MB", year: "2023",
    semester: "First", downloads: 87,
    uploader: { name: "Folake A.", avatar: "FA" }, uploadedAt: "5 days ago",
  },
  {
    id: "5", courseId: "1", title: "Assignment 2 Solution — Linked Lists",
    description: "Worked solution to assignment 2 on linked list operations.",
    type: "assignment", fileType: "pdf", fileSize: "0.9 MB", year: "2023",
    semester: "First", downloads: 143,
    uploader: { name: "Emeka J.", avatar: "EJ" }, uploadedAt: "2 weeks ago",
  },
];

export const questions = [
  {
    id: "1", courseId: "1",
    title: "How do you find the time complexity of a recursive Fibonacci function?",
    body: "I'm confused about how to calculate the time complexity of recursive algorithms, specifically Fibonacci. My lecturer said it's O(2^n) but I don't understand why.",
    tags: ["complexity", "recursion", "fibonacci"],
    author: { name: "Blessing O.", avatar: "BO" },
    views: 234, answerCount: 3, isAnswered: true, postedAt: "3 days ago",
  },
  {
    id: "2", courseId: "1",
    title: "Difference between a stack and a queue? When do you use each?",
    body: "I understand the basic LIFO and FIFO definitions but I'm struggling to know when to apply each in real problems.",
    tags: ["stack", "queue", "data-structures"],
    author: { name: "Kemi A.", avatar: "KA" },
    views: 189, answerCount: 5, isAnswered: true, postedAt: "1 week ago",
  },
  {
    id: "3", courseId: "1",
    title: "Will Dijkstra's algorithm appear in the exam?",
    body: "The lecturer mentioned it briefly. Has it appeared in past questions before?",
    tags: ["graphs", "exam", "dijkstra"],
    author: { name: "Seun M.", avatar: "SM" },
    views: 98, answerCount: 0, isAnswered: false, postedAt: "5 hours ago",
  },
];

export const currentUser = {
  id: "u1", name: "Adaeze Nwosu", email: "adaeze@student.ui.edu.ng",
  avatar: "AN", university: "University of Ibadan", department: "Computer Science",
  level: "300", joinedAt: "September 2023",
  stats: { uploads: 12, downloads: 1847, questions: 7, answers: 19, bookmarks: 23 },
};

export const recentActivity = [
  { type: "download", text: "Downloaded 2023 Final Exam Past Questions", time: "2h ago" },
  { type: "upload", text: "Uploaded Week 1-6 Lecture Notes", time: "1d ago" },
  { type: "answer", text: "Your question received a new answer", time: "2d ago" },
  { type: "bookmark", text: "Bookmarked Operating Systems Notes", time: "3d ago" },
];

export const testimonials = [
  {
    quote: "AcadEx saved me during exam season. I found 5 years of past questions for my toughest course in 10 minutes.",
    name: "Chukwuemeka", detail: "CSC 300L, UI",
  },
  {
    quote: "I used to beg seniors on WhatsApp for notes. Now I just search and download. Simple.",
    name: "Adaeze", detail: "EEE 200L, UNILAG",
  },
  {
    quote: "Our department WhatsApp group is calmer now. Everyone just shares the AcadEx link instead of files.",
    name: "Tunde", detail: "MED 400L, OAU",
  },
];

export type ResourceType = "past_question" | "lecture_note" | "assignment" | "textbook";

export const resourceTypeLabels: Record<ResourceType, string> = {
  past_question: "Past Question",
  lecture_note: "Lecture Note",
  assignment: "Assignment",
  textbook: "Textbook",
};

export const resourceTypeColors: Record<ResourceType, string> = {
  past_question: "green",
  lecture_note: "blue",
  assignment: "amber",
  textbook: "gray",
};

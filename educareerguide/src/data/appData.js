// src/data/appData.js

export const appData = {
  enrollmentTrends: {
    years: ["2018-19", "2019-20", "2020-21", "2021-22", "2022-23", "2023-24"],
    enrollment: [26.36, 26.38, 26.40, 26.42, 25.17, 24.80],
    decline: [0, 0.08, 0.08, 0.08, -4.73, -1.47],
  },
  stateDecline: {
    states: [
      "Uttar Pradesh",
      "Bihar",
      "West Bengal",
      "Karnataka",
      "Telangana",
      "Jharkhand",
      "Haryana",
      "Kerala",
    ],
    decline: [28.70, 44.88, 3.71, 2.82, 2.25, 2.24, 1.55, 1.33],
    percentage: [15.1, 20.4, 12.1, 8.9, 8.1, 10.2, 5.9, 2.9],
  },
  featureComparison: {
    features: [
      "Aptitude Assessment",
      "Career Path Mapping",
      "College Recommendations",
      "Real-time Job Market Data",
      "Personalized Learning",
      "Offline Access",
      "Multi-language Support",
      "Government College Database",
      "Scholarship Information",
      "Timeline Tracking",
    ],
    existing: [7, 6, 5, 4, 6, 3, 5, 2, 3, 2],
    ourSolution: [10, 10, 10, 9, 10, 8, 9, 10, 9, 10],
  },
  impactProjections: {
    metrics: [
      "Students Reached (Year 1)",
      "College Enrollment Increase (%)",
      "Dropout Reduction (%)",
      "Government College Applications (%)",
      "Career Clarity Improvement (%)",
    ],
    conservative: [500000, 15, 25, 30, 60],
    optimistic: [2000000, 35, 50, 60, 85],
  },
  colleges: [
    {
      name: "Jamia Millia Islamia",
      location: "New Delhi",
      courses: ["B.A.", "B.Sc.", "B.Com.", "B.Tech", "BBA"],
      cutoff: { General: 85, OBC: 80, SC: 75, ST: 70 },
      fees: 5000,
      hostel: true,
      placement: 75,
    },
    {
      name: "Delhi University",
      location: "New Delhi",
      courses: ["B.A.", "B.Sc.", "B.Com.", "B.El.Ed"],
      cutoff: { General: 95, OBC: 90, SC: 85, ST: 80 },
      fees: 8000,
      hostel: true,
      placement: 85,
    },
    {
      name: "Pune University",
      location: "Maharashtra",
      courses: ["B.A.", "B.Sc.", "B.Com.", "BCA", "BBA"],
      cutoff: { General: 88, OBC: 83, SC: 78, ST: 73 },
      fees: 6500,
      hostel: true,
      placement: 70,
    },
  ],
  careerPaths: {
    Science: {
      subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
      careers: [
        { title: "Software Engineer", salary: "8-15 LPA", growth: "High" },
        { title: "Doctor", salary: "10-25 LPA", growth: "Stable" },
        { title: "Research Scientist", salary: "6-12 LPA", growth: "Medium" },
      ],
    },
    Commerce: {
      subjects: ["Accountancy", "Economics", "Business Studies"],
      careers: [
        { title: "Chartered Accountant", salary: "12-25 LPA", growth: "High" },
        { title: "Financial Analyst", salary: "8-18 LPA", growth: "High" },
        { title: "Business Manager", salary: "10-20 LPA", growth: "Medium" },
      ],
    },
    Arts: {
      subjects: ["History", "Political Science", "Psychology", "Literature"],
      careers: [
        { title: "Civil Services", salary: "15-30 LPA", growth: "High" },
        { title: "Journalist", salary: "6-15 LPA", growth: "Medium" },
        { title: "Teacher", salary: "5-12 LPA", growth: "Stable" },
      ],
    },
  },
};

export const quizQuestions = [
  {
    question: "What type of subjects interest you the most?",
    options: [
      { text: "Mathematics and logical problem solving", stream: "Science", weight: 3 },
      { text: "Business, economics, and finance", stream: "Commerce", weight: 3 },
      { text: "History, literature, and social issues", stream: "Arts", weight: 3 },
      { text: "Mixed interests across different fields", stream: "All", weight: 1 },
    ],
  },
  {
    question: "How do you prefer to learn new concepts?",
    options: [
      { text: "Through experiments and practical work", stream: "Science", weight: 2 },
      { text: "By analyzing data and case studies", stream: "Commerce", weight: 2 },
      { text: "Through discussion and reading", stream: "Arts", weight: 2 },
      { text: "Combination of different methods", stream: "All", weight: 1 },
    ],
  },
  {
    question: "What kind of career environment appeals to you?",
    options: [
      { text: "Research labs, hospitals, or tech companies", stream: "Science", weight: 3 },
      { text: "Corporate offices, banks, or consulting firms", stream: "Commerce", weight: 3 },
      { text: "Schools, media houses, or government offices", stream: "Arts", weight: 3 },
      { text: "Flexible work environments", stream: "All", weight: 1 },
    ],
  },
  // Add remaining questions similarly
  {
    question: "How do you see yourself in 10 years?",
    options: [
      { text: "As a specialist in a technical field", stream: "Science", weight: 3 },
      { text: "As a business leader or entrepreneur", stream: "Commerce", weight: 3 },
      { text: "As an educator, writer, or public servant", stream: "Arts", weight: 3 },
      { text: "In a role that combines multiple interests", stream: "All", weight: 1 },
    ],
  },
];

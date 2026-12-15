// All text on the website lives here. Edit this file to change the content.

export const profile = {
  name: "İbrahim Erat",
  role: "Final-year computer science student",
  intro:
    "I build web and mobile applications and work with data in Python. This page shows four projects and what I did in each of them.",
  // Add an email address to show it in the Contact section and on the CV.
  email: "",
  github: "https://github.com/ibrahimErat",
  linkedin: "https://www.linkedin.com/in/ibrahim-e-bb48111a6/",
  cvFile: "/ibrahim-erat-cv.pdf",
};

export const about = [
  "I am in the final year of a computer science degree at VIZJA University in Warsaw. My current project is a library borrowing system that I am building in a team of five, using Scrum, code reviews and automated tests.",
  "I have worked as a freelance junior software engineer at Cesa Yazılım and as an AI developer intern at Moseiki App.",
  "In 2023 I also wrote an iOS app in Swift to learn how to work with external APIs and local storage, and two machine learning notebooks in Python that compare and evaluate classification models.",
];

export type Project = {
  title: string;
  period: string;
  summary: string;
  details: string[];
  tags: string[];
  link?: string;
  factor: 2 | 3 | 5 | 7;
};

export const projects: Project[] = [
  {
    title: "Library Borrowing System",
    period: "2026, team of five, in progress",
    summary:
      "A web application where students borrow and return books and librarians manage the collection.",
    details: [
      "I set up the repository, the automated test pipeline and the database, and built the feature for borrowing a book.",
      "I was Product Owner in Sprint 2.",
      "The rules, such as a limit of three active loans per member, are covered by automated tests that run on every change.",
    ],
    tags: ["Python", "Flask", "SQLite", "pytest", "GitHub Actions", "Scrum"],
    link: "https://github.com/ibrahimErat/library-borrowing-system",
    factor: 2,
  },
  {
    title: "Movie Browser for iOS",
    period: "2023, individual practice project",
    summary:
      "An iPhone app for browsing films and series, modelled on the Netflix interface.",
    details: [
      "It loads trending and upcoming titles from The Movie Database, has search, and plays trailers from YouTube.",
      "Saved titles are stored on the device with Core Data.",
    ],
    tags: ["Swift", "UIKit", "Core Data", "REST APIs"],
    factor: 3,
  },
  {
    title: "Credit Card Fraud Detection",
    period: "2023, individual",
    summary:
      "A Random Forest model that looks for fraud in 284,807 card transactions, of which only 492 are fraudulent.",
    details: [
      "On the test set, 97% of the transactions it flagged were really fraud, and it found 79% of all fraud cases.",
      "With so few fraud cases, accuracy alone says very little, so I also measured precision, recall and F1 (0.87).",
    ],
    tags: ["Python", "pandas", "scikit-learn", "seaborn"],
    link: "https://github.com/ibrahimErat/-CreditCardFraudDetection",
    factor: 5,
  },
  {
    title: "Wine Quality Prediction",
    period: "2023, individual",
    summary:
      "A comparison of three models that predict from chemical measurements whether a wine scores above 5 for quality.",
    details: [
      "I compared logistic regression, a support vector machine and XGBoost on 1,143 wines.",
      "XGBoost was best on the validation data (ROC AUC 0.79), but it fitted the training data perfectly, which is a sign of overfitting.",
    ],
    tags: ["Python", "scikit-learn", "XGBoost"],
    link: "https://github.com/ibrahimErat/WineQualityPredictionMachine-Learning",
    factor: 7,
  },
];

export const education = [
  { title: "Computer Science", note: "VIZJA University, Warsaw. Final year, 2026/2027" },
];

export const experience = [
  {
    title: "AI Developer Intern",
    company: "Moseiki App",
    note: "May 2024 to March 2025, internship, remote",
  },
  {
    title: "Junior Software Engineer",
    company: "Cesa Yazılım",
    note: "July 2022 to July 2024, freelance, Balıkesir, Türkiye",
  },
];

export const skills = [
  { group: "Languages", items: "Python, Swift, SQL, Java, C++" },
  { group: "Web and data", items: "Flask, SQLite, pandas, scikit-learn, XGBoost" },
  { group: "Mobile", items: "UIKit, Core Data" },
  { group: "Working in a team", items: "Git, GitHub Actions, pytest, code review, Scrum" },
];

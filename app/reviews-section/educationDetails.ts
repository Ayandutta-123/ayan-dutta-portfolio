export type educationProps = {
  degree: string;
  institution: string;
  location: string;
  score: string;
  year: string;
  summary?: string;
  points: string[];
  index: number;
};

export const educationDetails: Omit<educationProps, "index">[] = [
  {
    degree: "PGDM – Marketing",
    institution: "Jagdish Sheth School of Management",
    location: "Bengaluru",
    score: "7.35 CGPA",
    year: "2025",
    summary: "Post Graduate Diploma in Management with a Marketing focus.",
    points: [
      "Digital marketing, B2B marketing & customer acquisition",
      "Brand management, marketing communication & consumer behavior",
      "Product management — user stories, lifecycle & Agile",
      "Market research, negotiation & service operations",
      "Generative AI in business",
    ],
  },
  {
    degree: "B.C.A",
    institution: "Techno India, Kolkata",
    location: "MAKAUT University",
    score: "9.58 CGPA",
    year: "2022",
    summary: "Bachelor of Computer Applications — core computing foundation.",
    points: [
      "Programming & software development fundamentals",
      "Data structures, databases & SQL",
      "Web technologies & application systems",
      "Operating systems & computer networks",
      "Analytical problem-solving for digital products",
    ],
  },
];

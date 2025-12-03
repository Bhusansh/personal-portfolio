export const cv = {
  name: "Tara Prasad Sharma",
  email: "star2025@tamu.edu",
  phone: "+91-89060-53358",
  location: "Texas A&M University, USA",
  linkedin: "taraps",
  website: "",
  
  education: [
    { degree: "Ph.D. Mathematics", university: "Texas A&M University", years: "2025–Present", focus: "Data Science & Modeling" },
    { degree: "M.Sc. Mathematics", university: "Sikkim University", year: "2023", thesis: "Stone–Čech Compactification" },
    { degree: "B.Ed. Mathematics", university: "Sikkim University", year: "2021" },
    { degree: "B.Sc. (Hons) Mathematics", university: "Sikkim University", year: "2017" }
  ],
  
  skills: {
    languages: ["Python", "C", "MATLAB"],
    tools: ["LaTeX", "Mathematica", "Git"],
    software: ["MS Office", "Overleaf"]
  },
  
  research: [
    "Stone–Čech Compactification (Sikkim University, 2023)",
    "Compact spaces & topological applications",
    "Functional analysis & algebraic topology"
  ],
  
  experience: [
    { role: "Mathematics Educator", years: "2017–2022", details: "TGT/PGT-level: Algebra, Analysis, Calculus, Topology" },
    { role: "Private Tutor", years: "2014–Present", details: "Secondary to undergraduate students across India" }
  ],
  
  achievements: [
    "Outstanding Volunteer Award (2017–Present)",
    "Top B.Ed Performer, Sikkim University (2021)",
    "Student Leader, Mathematics Society (2021–2023)"
  ]
} as const;

// ✏️ EDIT THIS FILE. The whole site is generated from it.
//
// HOW DRAFT CONTENT WORKS
// Anything marked `draft: true` is a template placeholder. It is HIDDEN on the
// live site, so recruiters never see made-up projects or certificates.
// When you replace it with your real details, delete the `draft: true` line.
// To preview drafts in a deployed build, set `showDrafts: true` below.

export const profile = {
  name: "Vinodhini S",
  role: "AI Engineer",
  status: "Open to AI Engineer roles",
  tagline: "I build machine learning and LLM-powered applications, from data and models to working products.",
  lookingFor: "AI Engineer roles where I can build, evaluate and ship ML and LLM-based products.",
  location: "Tamil Nadu, India", // add your city if you like
  timezone: "IST (UTC+5:30)",
  languages: ["Tamil", "English"], // confirm
  email: "", // e.g. "name@gmail.com"
  github: "", // e.g. "https://github.com/your-username"
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-profile"
  resume: "", // put resume.pdf in /public, then set to "resume.pdf"
  photo: "profile.webp",
  aboutPhoto: "about.webp",
  formEndpoint: "", // optional Formspree URL for direct form delivery
  showDrafts: false,
  showGallery: false, // set true to show the photo gallery section
};

export const about = [
  "I'm an AI engineer who enjoys turning data and models into products people can use. My work covers machine learning, deep learning and applications built on large language models.",
  "I learn by building: I take an idea from a notebook to a working application, then measure it and improve it.",
];

export const skills = [
  { group: "AI and machine learning", items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "LLM applications", "RAG"] },
  { group: "Languages", items: ["Python", "SQL", "JavaScript"] },
  { group: "Libraries and frameworks", items: ["PyTorch", "TensorFlow", "scikit-learn", "Pandas", "NumPy", "LangChain", "OpenCV"] },
  { group: "Tools", items: ["Git and GitHub", "Jupyter", "Streamlit", "FastAPI", "Docker"] },
];

// Template projects. Replace with your real work, then remove `draft: true`.
export const projects = [
  {
    draft: true,
    title: "Project name",
    summary: "One sentence: what it does and who it helps.",
    stack: ["Python", "PyTorch"],
    details: [
      "Problem: what needed solving.",
      "Approach: data, model and method you used.",
      "Result: a measured outcome, such as accuracy, latency or time saved.",
    ],
    link: "https://github.com/your-username/project",
  },
];

export const experience = [
  {
    role: "AI Intern", // confirm your exact title
    org: "Maincrafts",
    period: "", // e.g. "Jun 2025 to Aug 2025"
    points: [], // real bullet points: what you built, tools used, result
    draftPoints: [
      "Describe the AI or ML work you did, in one line.",
      "Name the tools you used and the result you delivered.",
    ],
  },
];

export const education = [
  { draft: true, title: "Degree and department", place: "College name", period: "20XX to 20XX" },
];

export const certifications = [
  { draft: true, title: "Certification name", issuer: "Issuer", year: "20XX" },
];

export const rotaract = {
  title: "Rotaract",
  role: "", // your role, if any
  text: "", // one or two lines on service projects you have taken part in
  draftText: "Add one or two lines about service projects and events.",
};

export const gallery = [
  { src: "about.webp", alt: "Vinodhini smiling, wearing a black printed kurta", caption: "Portrait" },
  { src: "profile.webp", alt: "Vinodhini in a cream and gold saree", caption: "Portrait" },
  { src: "photo-pink.webp", alt: "Vinodhini in a pink saree", caption: "Portrait" },
];

const github = "https://github.com/TeeXueNi";

export const profile = {
  name: "Tee Xue Ni",
  firstLine: "TEE",
  secondLine: "XUE NI",
  initials: "TXN",
  location: "Malaysia",
  languages: "Chinese · English · Malay",
  status: "Open to work",
  email: "teexueni041206@gmail.com",
  resumeUrl: "", 
  avatar: "/me.jpg",
  intro:
    "Computer Science (AI) graduate from Multimedia University whose favourite algorithm is still sleep().",
  typingLines: [
    "detecting GPS spoofing with LSTM + XGBoost...",
    "classifying waste with MobileNetV2...",
    "exploring 27,000+ rows of data...",
    "shipping Flutter features...",
  ],
  highlights: [
    "B.CS (Hons) Artificial Intelligence, First Class",
    "Software Development, Machine learning, Computer Vision & Data Analysis",
    "Trilingual: Chinese, English & Malay",
  ],
  stats: [
    { value: 1, decimals: 0, suffix: "st", label: "Class Honours" },
    { value: 6, decimals: 0, suffix: "+", label: "Projects built" },
  ],
  socials: [
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: "" },
  ],
  github,
};

export const about = {
  paragraphs: [
    "Hi! I'm Tee Xue Ni, a fresh graduate from Multimedia University with a Bachelor of Computer Science (Hons) in Artificial Intelligence, awarded First Class Honours.",
    "I enjoy the whole journey, from exploring the data to getting a working product in front of people.",
  ],
};

export const education = {
  school: "Multimedia University",
  degree: "Bachelor of Computer Science (Hons) Artificial Intelligence",
  honours: "First Class Honours",
  period: "Nov 2024 — Oct 2026",
  notes: [
    "Coursework: Machine Learning, Data Analytics Fundamentals, Data Structures & Algorithms, Software Engineering Fundamentals and many more...",
    "Previously: Diploma in Information Technology, MMU., graduated with Distinction",
  ],
};

export const skills = [
  { name: "Python", level: 70 },
  { name: "Machine Learning", level: 70 },
  { name: "Java", level: 70 },
  { name: "Data Analysis & Viz", level: 60 },
  { name: "Computer Vision", level: 60 },
  { name: "Web (HTML/JS/PHP)", level: 80 },
  { name: "SQL", level: 75 },
  { name: "Flutter", level: 75 },
];

export const stack = [
  "Python",
  "TensorFlow / Keras",
  "scikit-learn",
  "XGBoost",
  "OpenCV",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Seaborn",
  "Flutter",
  "Java",
  "C / C++",
  "PHP",
  "MySQL",
  "JavaScript",
  "Git",
  "Power BI",
  "Postman",
  "Linux",
];

export type Project = {
  title: string;
  subtitle: string;
  badge: string;
  tone: "legendary" | "epic" | "rare";
  description: string;
  metrics?: { value: string; label: string }[];
  tags: string[];
  links: { label: string; href: string }[];
  art: "drone" | "vision" | "medical" | "data" | "web";
  image?: string;
  caption: string;
};

export const projects: Project[] = [
  {
    title: "GPS Spoofing Detection for Drones",
    subtitle: "UAV security · Hybrid DL + ML",
    badge: "Legendary",
    tone: "legendary",
    art: "drone",
    caption: "LSTM + XGBoost · PX4 / Gazebo",
    description:
      "A hybrid deep learning + machine learning pipeline that catches stealthy GPS \"hidden drift\" spoofing attacks on UAVs. An LSTM predicts the drone's motion, and an XGBoost classifier flags the prediction residuals. Trained on simulated PX4/Gazebo flight data and tested on held out attack configurations across three random seeds.",
    metrics: [
      { value: "99.7%", label: "F1-score" },
      { value: "99.9%", label: "ROC-AUC" },
      { value: "10×", label: "Fewer false alarms" },
    ],
    tags: ["Python", "TensorFlow/Keras", "LSTM", "XGBoost", "scikit-learn", "PX4 / Gazebo"],
    links: [{ label: "Code", href: "https://github.com/TeeXueNi/SECURING_DRONES_FROM_INTEGRITY_ATTACK" }],
  },
  {
    title: "Waste Classification with Computer Vision",
    subtitle: "Image classification · Transfer learning",
    badge: "Epic",
    tone: "epic",
    art: "vision",
    caption: "MobileNetV2 · OpenCV",
    description:
      "A MobileNetV2 classifier for waste sorting, with an OpenCV preprocessing pipeline and a controlled with/without comparison. Also evaluated on a custom 4 classes dataset the team collected and cropped.",
    metrics: [
      { value: "91.5%", label: "Acc · 10-class" },
      { value: "90.2%", label: "Acc · custom set" },
    ],
    tags: ["Python", "TensorFlow/Keras", "MobileNetV2", "OpenCV"],
    links: [{ label: "Code", href: "" }],
  },
  {
    title: "Medical Image Segmentation with PSO",
    subtitle: "Medical imaging · Optimisation",
    badge: "Epic",
    tone: "epic",
    art: "medical",
    caption: "Particle Swarm Optimization · CNN",
    description:
      "A .NET desktop app that segments medical images using Particle Swarm Optimization, with a trained CNN model integrated for brain tumour detection. The segmentation core is a separate project from the GUI.",
    tags: [".NET", "PSO", "CNN", "Image Segmentation"],
    links: [{ label: "Code", href: "https://github.com/swgoh108/tpc" }],
  },
  {
    title: "Student Depression Data Analysis",
    subtitle: "EDA · Statistical analysis",
    badge: "Rare",
    tone: "rare",
    art: "data",
    caption: "Kaggle dataset · 27,000+ rows",
    description:
      "Data wrangling, EDA and visualisation on a Kaggle student-depression dataset. It looks at how academic pressure, financial stress, CGPA and sleep relate to depression, using correlation analysis plus histograms, box, violin and heatmap plots.",
    metrics: [{ value: "27k+", label: "Records analysed" }],
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    links: [{ label: "Code", href: "" }],
  },
  {
    title: "Cat Supplier Website",
    subtitle: "Full-stack web",
    badge: "Rare",
    tone: "rare",
    art: "web",
    caption: "PHP · MySQL · AJAX",
    description:
      "A fully functional cat supplier website built from scratch: responsive front end in HTML, CSS, JavaScript and AJAX, with a PHP + MySQL back end for data handling and user interaction.",
    tags: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX"],
    links: [{ label: "Code", href: "" }],
  },
];

export type SavePoint = {
  world: string;
  date: string;
  title: string;
  org?: string;
  description?: string;
  points?: string[];
  current?: boolean;
};

export const timeline: SavePoint[] = [
  {
    world: "World 1-1",
    date: "Jun 2022 — Oct 2022",
    title: "Document Controller",
    org: "China Communications Construction Company (M) Sdn Bhd",
    description:
      "Maintained and updated technical documents in line with engineers' requirements, took on documentation tasks to share the team's workload, and translated between Chinese and local clients.",
  },
  {
    world: "World 1-2",
    date: "Oct 2022 — Oct 2024",
    title: "Diploma in Information Technology",
    org: "Multimedia University",
    description: "Graduated with Distinction",
  },
  {
    world: "World 1-3",
    date: "Jul 2024 — Oct 2024",
    title: "Diploma Intern",
    org: "Multimedia University",
    description:
      "Maintained the faculty website, created content in WordPress, and rewrote backend code to migrate the site from MySQL to MySQLi.",
  },
  {
    world: "World 2-1",
    date: "Nov 2024",
    title: "Started B.CS (Hons) Artificial Intelligence",
    org: "Multimedia University",
    description: "Machine learning, data analytics, algorithms and software engineering.",
  },
  {
    world: "World 2-2",
    date: "Jul 2026 — Oct 2026",
    title: "Developer Intern",
    org: "Cyber Village",
    points: [
      "Revamped the UI of an insurance mobile app and web app with Flutter & Android Studio",
      "Integrated the front end with backend services via RESTful APIs, tested with Postman",
      "Worked in a CI/CD workflow, fixing build failures quickly to keep the codebase stable",
      "Supported SIT: found and fixed defects across front end and back end with Business Analysts",
      "Validated approval data with SQL in DBeaver; debugged JBoss servers in Linux containers",
    ],
  },
  {
    world: "World 2-3",
    date: "Oct 2026",
    title: "Graduated with First Class Honours",
    org: "Multimedia University",
    description: "Completed my B.CS (Hons) Artificial Intelligence with a first class honours.",
  },
  {
    world: "World 3-1",
    date: "Now",
    title: "Next quest: loading…",
    current: true,
  },
];

export const timeUse = {
  ages: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22],
  series: [
    { name: "Study", values: [0, 5, 30, 50, 45, 40, 40, 40, 37, 30, 24, 24] },
    { name: "Music", values: [0, 0, 0, 0, 0, 0, 0, 0, 3, 8, 12, 12] },
    { name: "Game", values: [0, 0, 5, 10, 20, 25, 25, 20, 15, 12, 10, 8] },
    { name: "Coding", values: [0, 0, 0, 0, 0, 0, 2, 5, 10, 15, 22, 30] },
  ],
  rest: "Social & Family",
};

export const movies = [
  { label: "Drama", value: 410 },
  { label: "Comedy", value: 180 },
  { label: "Animation", value: 132 },
  { label: "Fantasy", value: 90 },
  { label: "Action", value: 85 },
  { label: "Science Fiction", value: 110 },
  { label: "Romance", value: 95 },
];

export const albums = [
  { label: "Rock", value: 120 },
  { label: "Pop", value: 30 },
  { label: "Folk", value: 20 },
  { label: "Electronic", value: 10 },
  { label: "R&B", value: 15 },
  { label: "Jazz", value: 12 },
];

export const contact = {
  blurb:
    "I'm looking for roles in AI / ML engineering, business analyst and software development. Have a role, a project, or just want to say hi? My inbox is open.",
};

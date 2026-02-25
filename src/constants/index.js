const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const caseStudies = [
  {
    id: 1,
    date: "Case Study 1",
    title: "Overcoming Data Entry Bottlenecks & API Latency in FinTech",
    problem: "Traditional finance apps require tedious manual data entry, leading to poor user retention. Furthermore, processing complex financial data queries across a standard database can cause significant latency.",
    solution: "Integrated the Gemini API for automated optical character recognition (OCR) via receipt scanning. Architected a highly optimized MERN stack backend with custom database indexing, ultimately improving data retrieval and response times by 30%.",
    techStack: ["MERN Stack", "Gemini API", "Clerk"],
    image: "/images/AI.png",
    link: "https://moneymaps.vercel.app/",
  },
  {
    id: 2,
    date: "Case Study 2",
    title: "Automating High-Traffic Restaurant Workflows",
    problem: "During peak hours, restaurants suffer from communication breakdowns between the front-of-house staff, kitchen, and billing—resulting in lost orders and delayed service.",
    solution: "Engineered a centralized, AI-powered order processing system using Next.js and Node.js. Designed scalable RESTful APIs to handle concurrent status updates in real-time, completely automating the workflow from order placement to final billing.",
    techStack: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    image: "/images/hp.png",
    link: "https://hotel-pro-eight.vercel.app/",
  },
  {
    id: 3,
    date: "Case Study 3",
    title: "Scaling Heavy AI Workloads for Real-Time DNA Analysis",
    problem: "DNA mutation prediction models (like predicting pathogenicity) are incredibly computationally expensive. Running these on standard CPU servers makes real-time analysis impossible for end-users.",
    solution: "Migrated the core computational engine to a GPU-accelerated FastAPI backend deployed on Modal GPU. Integrated the Evo2 LLM alongside live ClinVar data to deliver near-instantaneous confidence scoring and visual medical insights.",
    techStack: ["FastAPI", "Python", "Modal GPU", "Evo2 LLM"],
    image: "/images/pathoscope.png",
    link: "#",
  },
];

const techStack = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "C#", "Python", "HTML", "CSS"],
  },
  {
    category: "Frameworks",
    items: ["React.js", "Node.js", "Express.js", "Next.js", "FastAPI", "Tailwind CSS"],
  },
  {
    category: "Databases",
    items: ["MongoDB", "Supabase", "MySQL", "PostgreSQL"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    category: "AI & APIs",
    items: ["API", "LLM", "RESTful APIs"],
  },
  {
    category: "Design Tools",
    items: ["Figma", "Canva"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/AakashMedge/",
  },
  {
    id: 2,
    text: "Platform",
    icon: "/icons/atom.svg",
    bg: "#4bcb63",
    link: "",
  },
  {
    id: 3,
    text: "Twitter/X",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/aakash-medge",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/linkedin.jpg",
  },
  {
    id: 2,
    img: "/images/hackathon1.jpg",
  },
  {
    id: 3,
    img: "/images/mbs.jpg",
  },
  {
    id: 4,
    img: "/images/hackathon.jpg",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  caseStudies,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "AI Finance Platform Application",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5", // icon position inside Finder
      windowPosition: "top-[5vh] left-5", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "AI Finance Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Moneymaps is an AI-driven personal finance application designed for smart budgeting and intelligent tracking.",
            "Instead of manual entry, it delivers a smooth experience with automatic receipt scanning, smart insights, and seamless tracking powered by the Gemini API.",
            "Think of it as having a personal financial advisor—right from your phone or laptop.",
            "Built with a robust MERN stack (React, Node.js, MongoDB) and Clerk for secure authentication, offering lightning-fast performance and optimized data queries.",
          ],
        },
        {
          id: 2,
          name: "Moneymaps.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://moneymaps.vercel.app/",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "Moneymaps.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/AI.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://google.com",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "Hotel Pro",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 right-80",
      windowPosition: "top-[20vh] left-7",
      children: [
        {
          id: 1,
          name: "Hotel Pro Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "HotelPro is an AI-powered restaurant management system designed for intelligent order processing and smart workflow automation.",
            "Instead of manual operations, it streamlines the entire restaurant experience from order placement to final billing.",
            "Think of it as having an automated digital manager—optimizing operations and preventing communication bottlenecks.",
            "It's built with Next.js, Node.js, and MongoDB, featuring a Tailwind CSS frontend that delivers a highly responsive, performant user experience.",
          ],
        },
        {
          id: 2,
          name: "Hotelpro.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://hotel-pro-eight.vercel.app/",
          position: "top-20 left-20",
        },
        {
          id: 4,
          name: "hotelpro.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/hp.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://google.com",
          position: "top-60 left-5",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "Pathoscope AI Powered Genetic Mutation Platform",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[33vh] left-7",
      children: [
        {
          id: 1,
          name: "AI Powered Genetic Mutation Platform Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Pathoscope is a full-stack AI platform designed to predict DNA mutation pathogenicity.",
            "Instead of relying solely on traditional methods, it leverages the Evo2 LLM with a GPU-accelerated backend for real-time mutation analysis.",
            "Think of it as having a bioinformatics assistant—providing rapid insights by integrating ClinVar data and offering confidence scoring visualizations.",
            "It’s built using Next.js, FastAPI, and Python, running on Modal GPU for extremely scalable and performant computational tasks.",
          ],
        },
        {
          id: 2,
          name: "Pathoscope.com",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "Pathoscope.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/pathoscope.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://google.com",
          position: "top-60 right-20",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/dp4.jpeg",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/dp4.jpeg",
    },
    {
      id: 3,
      name: "hackathon-me.jpg",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/hackathon.jpg",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/dp4.jpeg",
      description: [
        "Hey! I’m Aakash 👋, a web developer who enjoys building sleek, interactive websites that actually work well.",
        "I specialize in JavaScript, React, and Next.js—and I love making things feel smooth, fast, and just a little bit delightful.",
        "I’m big on clean UI, good UX, and writing code that doesn’t need a search party to debug.",
        "Outside of dev work, you'll find me tweaking layouts at 2AM, sipping overpriced coffee, or impulse-buying gadgets I absolutely convinced myself I needed 😅",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "AakashResumeFinal.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
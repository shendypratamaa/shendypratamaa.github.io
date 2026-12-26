import type { StaticImageData } from "next/image";

import chatDark from "@/assets/chat-dark.webp";
import chatLight from "@/assets/chat-light.webp";
import chatMacbookDark from "@/assets/chat-macbook-dark.webp";
import chatMacbookLight from "@/assets/chat-macbook-light.webp";
import chatPhoneChartDark from "@/assets/chat-phone-chart-dark.webp";
import chatPhoneChartLight from "@/assets/chat-phone-chart-light.webp";
import chatPhoneIphoneDark from "@/assets/chat-phone-iphone-dark.webp";
import chatPhoneIphoneLight from "@/assets/chat-phone-iphone-light.webp";
import chatPicturesDark from "@/assets/chat-pictures-dark.webp";
import chatPicturesLight from "@/assets/chat-pictures-light.webp";
import chatTableDark from "@/assets/chat-table-dark.webp";
import chatTableLight from "@/assets/chat-table-light.webp";
import chatTabletDark from "@/assets/chat-tablet-dark.webp";
import chatTabletLight from "@/assets/chat-tablet-light.webp";
import dashboardAnalyticsDark from "@/assets/dashboard-analytics-dark.webp";
import dashboardAnalyticsLight from "@/assets/dashboard-analytics-light.webp";
import dashboardAndonDark from "@/assets/dashboard-andon-dark.webp";
import dashboardAndonLight from "@/assets/dashboard-andon-light.webp";
import dashboardOrdersDark from "@/assets/dashboard-orders-dark.webp";
import dashboardOrdersLight from "@/assets/dashboard-orders-light.webp";
import dashboardPhoneAndonDark from "@/assets/dashboard-phone-andon-dark.webp";
import dashboardPhoneAndonLight from "@/assets/dashboard-phone-andon-light.webp";
import dashboardPhoneSalesDark from "@/assets/dashboard-phone-sales-dark.webp";
import dashboardPhoneSalesLight from "@/assets/dashboard-phone-sales-light.webp";
import dashboardSalesDark from "@/assets/dashboard-sales-dark.webp";
import dashboardSalesLight from "@/assets/dashboard-sales-light.webp";
import dashboardTabletAnalyticsDark from "@/assets/dashboard-tablet-analytics-dark.webp";
import dashboardTabletAnalyticsLight from "@/assets/dashboard-tablet-analytics-light.webp";

export const profile = {
  name: "Shendy Pratama",
  title: "Senior Frontend Engineer",
  email: "shendypratamaa@gmail.com",
  location: "Cianjur, Indonesia",
  timeZone: "Asia/Jakarta",
  languages: "Indonesian, English",
  siteName: "shendy",
  url: "https://shendypratamaa.github.io",
  taglines: [
    "I build web apps in React and Next.js.",
    "Dashboards, admin portals, real-time screens.",
    "From the first plan to the last test.",
  ],
  linkedin: "https://www.linkedin.com/in/shendypratamaa",
  github: "https://github.com/shendypratamaa",
} as const;

export const about = [
  "I'm a Senior Frontend Engineer with 5+ years of experience in React.js, Next.js and TypeScript.",
  "I was a founding engineering team member at two US-based startups, building core product features from the ground up.",
  "I take features from technical planning through testing, make front-end technical decisions and support teammates through code review.",
] as const;

export const sections = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

/** Clients from the resume, all delivered at PT Ragdalion Revolusi Industri. */
export const clients = [
  "Advics Manufacturing",
  "Selamat Sempurna",
  "Honda Precision Parts",
  "Tenma Indonesia",
  "Astra Otoparts",
  "Pakoakuina",
  "Astra Juoku",
] as const;

export type Shot = { light: StaticImageData; dark: StaticImageData; alt: string };

/** Client screens are confidential, so client work is shown with a screen from a sample project. */
export type ProjectVisual =
  | {
      kind: "screenshots";
      desktop: readonly [Shot, ...Shot[]];
      tablet: Shot;
      phone: readonly [Shot, Shot];
      /** What changes on tablets and phones. */
      responsiveNote: string;
    }
  | { kind: "sample"; desktop: Shot; phone: Shot; demo: string };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  role: string;
  period: string;
  stack: readonly string[];
  visual: ProjectVisual;
  work: readonly string[];
  outcome: { title: string; text: string };
  links: readonly { label: string; href: string }[];
};

const andonDesktop: Shot = {
  light: dashboardAndonLight,
  dark: dashboardAndonDark,
  alt: "Andon dashboard with open calls and six production lines, one of them stopped",
};

const andonPhone: Shot = {
  light: dashboardPhoneAndonLight,
  dark: dashboardPhoneAndonDark,
  alt: "Andon dashboard on a phone, with the open calls first",
};

export const projects: readonly Project[] = [
  {
    slug: "dashboards",
    title: "Dashboards",
    summary: "Four dashboards for one made-up company: store sales, orders, website analytics and Andon monitoring.",
    description:
      "A set of dashboards for a made-up reseller of Apple products, from its shop and website to its repair workshop. I built it to show how I work. The company, its customers and all numbers are invented, and the project is not connected to Apple.",
    role: "Personal sample project",
    period: "Dec 2026",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "TanStack Table",
      "React Hook Form",
      "Zod",
      "Vitest",
      "React Testing Library",
    ],
    visual: {
      kind: "screenshots",
      desktop: [
        {
          light: dashboardSalesLight,
          dark: dashboardSalesDark,
          alt: "Store sales dashboard with four totals, a trend chart and the orders to ship",
        },
        {
          light: dashboardOrdersLight,
          dark: dashboardOrdersDark,
          alt: "Orders dashboard with a table and the chosen order beside it",
        },
        {
          light: dashboardAnalyticsLight,
          dark: dashboardAnalyticsDark,
          alt: "Analytics dashboard with a device donut and a stacked bar chart of visitors",
        },
        andonDesktop,
      ],
      tablet: {
        light: dashboardTabletAnalyticsLight,
        dark: dashboardTabletAnalyticsDark,
        alt: "Analytics dashboard on a tablet, with the cards below each other",
      },
      phone: [
        {
          light: dashboardPhoneSalesLight,
          dark: dashboardPhoneSalesDark,
          alt: "Store sales dashboard on a phone, with the totals in one column",
        },
        andonPhone,
      ],
      responsiveNote:
        "The sidebar becomes a menu on phones, the cards move into one column, and the tables keep only the columns that fit.",
    },
    work: [
      "Store sales: totals, trend chart, recent orders and channels that update together when you change the period or channel",
      "Orders: status tabs, search, sorting and CSV export, with a form to ship the chosen order",
      "Analytics: visitors, page views, bounce rate and average visit in one chart, plus the steps to an order",
      "Andon monitoring: open calls with running timers, and the state of every production line and station",
      "Filters kept in the address, so a shared link shows the same view",
      "Shimmer placeholders while data loads, and a button to try again when it fails",
      "Layouts for phones, tablets and large monitors, in light and dark mode",
      "Automated tests with Vitest and React Testing Library",
    ],
    outcome: {
      title: "Open for you to try",
      text: "The demo runs in your browser and resets when you reload it. The full source code is on GitHub.",
    },
    links: [
      { label: "Open live demo", href: "https://shendypratamaa.github.io/list-of-dashboards/" },
      { label: "Read the code", href: "https://github.com/shendypratamaa/list-of-dashboards" },
    ],
  },
  {
    slug: "ai-chat",
    title: "AI chat",
    summary: "A shop assistant that answers with animated 3D products, tables, charts, pictures and forms.",
    description:
      "An AI chat interface for a made-up online shop with Apple products, built to show how I work. The replies are scripted, so no AI model is connected. The demo is not connected to Apple.",
    role: "Personal sample project",
    period: "Dec 2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "three.js", "Recharts", "Vitest", "React Testing Library"],
    visual: {
      kind: "screenshots",
      desktop: [
        { light: chatLight, dark: chatDark, alt: "Chat with a 3D model of two phones and a choice of four colors" },
        { light: chatMacbookLight, dark: chatMacbookDark, alt: "Chat with a 3D model of an open laptop" },
        { light: chatTableLight, dark: chatTableDark, alt: "Chat with the finished steps and a table of five phones" },
        { light: chatPicturesLight, dark: chatPicturesDark, alt: "Chat with a row of product pictures that scrolls sideways" },
      ],
      tablet: {
        light: chatTabletLight,
        dark: chatTabletDark,
        alt: "Chat on a tablet, with an order that has shipped",
      },
      phone: [
        { light: chatPhoneIphoneLight, dark: chatPhoneIphoneDark, alt: "Chat on a phone, with a 3D product" },
        { light: chatPhoneChartLight, dark: chatPhoneChartDark, alt: "Chat on a phone, with a bar chart of battery life" },
      ],
      responsiveNote:
        "The list of chats becomes a menu on phones, the cards use the full width, and the chart columns get narrower.",
    },
    work: [
      "Replies that arrive word by word, with a button to stop them",
      "Animated 3D products, built in code with three.js, that you can turn and recolor",
      "Tool steps that show what the assistant is doing and what it found, folded to one line when done",
      "Tables and charts inside the chat, with sorting and a table view",
      "A row of pictures that scrolls sideways, with a large view to step through them",
      "Cards to fill a basket, follow an order or book a return",
      "Recommended questions on the start screen and after each reply",
      "A clear message when a reply fails, with a button to try again",
      "Several chats at once, so a reply keeps arriving while you read another",
      "Shimmer placeholders in the shape of the card that follows",
      "One file to change when a real AI model is connected",
    ],
    outcome: {
      title: "Open for you to try",
      text: "The demo runs in your browser and resets when you reload it. The full source code is on GitHub.",
    },
    links: [
      { label: "Open live demo", href: "https://shendypratamaa.github.io/ai-chat-demo/" },
      { label: "Read the code", href: "https://github.com/shendypratamaa/ai-chat-demo" },
    ],
  },
  {
    slug: "production-monitoring",
    title: "Production monitoring",
    summary: "Real-time Andon boards that show factory teams where a line needs help.",
    description:
      "Real-time Andon monitoring systems, dashboards and web administration portals for manufacturing clients, built at PT Ragdalion Revolusi Industri.",
    role: "Frontend Developer",
    period: "May 2023 - Jun 2024",
    stack: ["React.js 18", "Socket.IO", "Tailwind CSS", "React Hook Form"],
    visual: {
      kind: "sample",
      desktop: andonDesktop,
      phone: andonPhone,
      demo: "https://shendypratamaa.github.io/list-of-dashboards/andon/",
    },
    work: [
      "Built real-time Andon production monitoring systems and dashboards with Socket.IO",
      "Developed and maintained dashboards and web administration portals",
      "Applied OOP, DDD and MVVM standards to keep codebases consistent and maintainable",
    ],
    outcome: {
      title: "Used by seven manufacturers",
      text: "I delivered projects for seven manufacturing clients, helping production teams identify and respond to issues faster.",
    },
    links: [],
  },
];

export type Job = {
  company: string;
  mode: "Remote" | "On-site";
  title: string;
  period: string;
  location: string;
  points: readonly string[];
  /** Only tools the resume names for this job. */
  tags: readonly string[];
};

export const jobs: readonly Job[] = [
  {
    company: "Links AI",
    title: "Senior Frontend Engineer",
    period: "Apr 2025 - Present",
    location: "San Ramon, California",
    mode: "Remote",
    points: [
      "Build and scale core features of a financial and accounting platform from the ground up as a member of the founding engineering team, using Next.js, React.js, TypeScript, and GraphQL.",
      "Take features from technical planning through implementation and testing, including reconciliation, trial balance, journal previews, posting schedules, and approvals.",
      "Make front-end technical decisions and write technical plans for larger changes, such as multi-entity views and external system connections.",
      "Review code, provide feedback, and support teammates in resolving technical issues.",
      "Established shared table and filter components that replaced separate implementations and made list pages more consistent.",
      "Simplified data source setup by replacing multiple setup screens with one guided, AI-assisted conversation.",
      "Improved responsiveness by loading initial page data in parallel and removing a 2-4 second delay after approval decisions.",
      "Made file uploads more reliable by letting users retry failed files without stopping the rest of the batch.",
      "Write automated tests for key user flows, resolve defects, and refactor existing code to maintain quality.",
      "Expand into backend development by contributing to GraphQL API features with Node.js, TypeScript, and PostgreSQL.",
    ],
    tags: ["Next.js", "React.js", "TypeScript", "GraphQL", "Node.js", "PostgreSQL"],
  },
  {
    company: "Insightful Revenue",
    title: "Front End / User Interface Engineer",
    period: "Jul 2024 - Mar 2025",
    location: "San Francisco, California",
    mode: "Remote",
    points: [
      "Designed and developed customer-facing web applications as a founding engineering team member.",
      "Built intuitive interfaces and reusable UI components that helped the team deliver new features faster.",
      "Partnered with the product manager and engineers to analyze requirements and define system features.",
      "Analyzed and refactored existing front-end code to improve performance and scalability.",
      "Implemented automated testing procedures to improve software quality and reliability.",
      "Delivered features, bug fixes, and maintenance updates in Agile sprints, and participated in code reviews.",
    ],
    tags: ["UI Components", "Refactoring", "Automated Testing", "Agile"],
  },
  {
    company: "PT Ragdalion Revolusi Industri",
    title: "Frontend Developer",
    period: "May 2023 - Jun 2024",
    location: "Bekasi, Indonesia",
    mode: "On-site",
    points: [
      "Developed and maintained dashboards and web administration portals using React.js 18, Tailwind CSS, and React Hook Form.",
      "Built real-time Andon production monitoring systems and dashboards with Socket.IO, helping production teams identify and respond to issues faster.",
      "Applied OOP, DDD, and MVVM standards to keep codebases consistent and maintainable.",
      "Delivered projects for seven manufacturing clients: PT Advics Manufacturing Indonesia, PT Selamat Sempurna Tbk, PT Honda Precision Parts Manufacturing Indonesia, PT Tenma Indonesia, PT Astra Otoparts, PT Pakoakuina, and PT Astra Juoku Indonesia.",
    ],
    tags: ["React.js 18", "Tailwind CSS", "React Hook Form", "Socket.IO", "DDD", "MVVM"],
  },
  {
    company: "Directorate General of Customs and Excise (Bea dan Cukai)",
    title: "Frontend Developer",
    period: "Feb 2022 - Feb 2023",
    location: "Jakarta, Indonesia",
    mode: "On-site",
    points: [
      "Developed and maintained Portal CEISA 4.0, a customs service portal, using React.js 16.",
      "Delivered features across the web administration portal, dashboard, user authentication, and access reset modules.",
      "Integrated new APIs and resolved UI defects, reducing interface errors and improving portal stability.",
      "Rebuilt UI components to replace deprecated code and prevent breaking changes.",
    ],
    tags: ["React.js 16", "API Integration", "User Authentication"],
  },
  {
    company: "Freelance & Volunteer",
    title: "Frontend Developer",
    period: "Dec 2020 - Jan 2022",
    location: "Bandung, Indonesia",
    mode: "Remote",
    points: [
      "Built responsive websites, including projects for non-profit organizations, using HTML, CSS, JavaScript, React.js, and Next.js.",
      "Translated design mockups into functional, user-friendly web pages in collaboration with designers and developers.",
      "Managed source code and team collaboration with Git and GitHub.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Git"],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS", "Sass/SCSS", "Bash"] },
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "Zustand",
      "TanStack Table",
      "Redux",
      "Styled Components",
      "BEM",
    ],
  },
  { group: "APIs", items: ["GraphQL", "Apollo Client", "REST APIs", "Socket.IO", "Clerk"] },
  { group: "AI", items: ["AI chat interfaces", "Streaming responses", "Model API integration", "Tool calling"] },
  { group: "Testing", items: ["Vitest", "React Testing Library"] },
  { group: "Backend (foundational)", items: ["Node.js", "Express", "PostgreSQL", "Sequelize"] },
  {
    group: "Tools",
    items: ["Git", "GitHub", "GitLab", "Figma", "Postman", "Jira", "Notion", "Neovim", "Linux"],
  },
] as const;

export const education = {
  degree: "Bachelor of Informatics Engineering",
  school: "Universitas Pasundan, Bandung",
  year: "2018",
} as const;

export const faqs = [
  {
    question: "What technologies do you work with?",
    answer:
      "Mostly React.js, Next.js, TypeScript and Tailwind CSS, with GraphQL or REST APIs. I test with Vitest and React Testing Library, and I contribute to Node.js and PostgreSQL backends.",
  },
  {
    question: "Can you build an AI chat?",
    answer:
      "Yes. I have built the chat interface, streaming responses, the connection to the AI model's API, and interactive cards and actions inside the conversation.",
  },
  {
    question: "Can you work in an existing codebase?",
    answer:
      "Yes. I can add features, fix bugs, refactor or speed up slow pages, and I follow the style your project already has.",
  },
  {
    question: "Do you design the interface too?",
    answer:
      "No, I build from designs you provide. A finished Figma file works best, together with your images, fonts and text.",
  },
  {
    question: "How does a project start?",
    answer:
      "Send me your goal, your current stack and your deadline. I reply with questions and a suggested first step before you commit to anything.",
  },
  {
    question: "Can we work across time zones?",
    answer: "Yes. I'm in Cianjur, Indonesia (UTC+7), and I work remotely with teams in the United States.",
  },
  {
    question: "Can I see code from your client work?",
    answer:
      "Client code and screenshots are confidential, so the client project here shows a screen from my own sample dashboards. The dashboards and the AI chat are my own, and their code is public.",
  },
] as const;

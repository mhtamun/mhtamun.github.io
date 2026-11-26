export const portfolioData = {
  navItems: [
    { label: "Summary", href: "#summary" },
    { label: "Experiences", href: "#experiences" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Interests", href: "#interests" },
  ],

  hero: {
    name: "Maruf Hossain",
    title: "Business logic in. Production out. | Forward Deployed Engineer",
    description:
      "I take messy work from any field, figure out the business logic, and ship it to production. Cursor and Claude are how I move fast day to day.",
    ctaButtons: {
      primary: {
        text: "See experience",
        href: "#experiences",
        icon: "fa-briefcase",
      },
      secondary: {
        text: "See projects",
        href: "#projects",
        icon: "fa-project-diagram",
      },
    },
  },

  summary: {
    textBig:
      "I work like a Forward Deployed Engineer. Someone brings a messy problem from their field, I learn the business logic, I build the thing, and I get it into production. Sometimes alone. Sometimes as the person owning the technical side.\n\nAbout 12 years now. The early years were Android and Java on the phone. As the work got wider I grew into web and larger products, SaaS, ecommerce, government platforms, including USAID funded registration and civil registration watched by UNICEF and funded by ADB. Along the way Java Spring Boot fullstack stayed in the toolbox for the heavy server jobs. From 2019 Node.js opened the door to a lot of the web stack I use now, React, Next.js, Nest.js. At Mindnetik I am Founder and CTO. Our teams ship products like MindERP, and I lead the technical side with the business team. At TakeNow I am Partner and CTO and I did build the store, Next.js on cPanel with a small back office. And yeah, Cursor, Claude, prompts, agents, LLMs, local LLM gateways, that is just how I work now.",
    textSmall:
      "Forward Deployed Engineer and Senior Software Engineer. About 12 years, from Android and Java into web and larger systems. Founder and CTO at Mindnetik. Partner and CTO at TakeNow. Cursor, Claude, agents, and LLMs are how I move day to day.",
    contactInfo: {
      location: "Dhaka, Bangladesh",
      email: "mhtamun@gmail.com",
      phone: "+8801671010143",
      github: "https://github.com/mhtamun",
      portfolio: "https://mhtamun.github.io",
      linkedin: "https://linkedin.com/in/mhtamun",
    },
  },

  experiences: {
    items: [
      {
        title: "Senior Software Engineer L-III",
        company: "Vivasoft Limited",
        period: "March 2024 to Present",
        description: [
          "I handle frontend architecture for PiHr, an HR SaaS product, with React, micro frontends, and C# on the other side. Delivery got roughly 40% faster after we cleaned that up.",
          "Right now I am on Eniro, mapping UI in a Turborepo setup with Next.js and Tailwind, working with people on the actual map workflows.",
          "I keep the frontend maintainable and fast enough for real client use.",
        ],
      },
      {
        title: "Founder and CTO",
        company: "Mindnetik",
        period: "November 2026 to Present",
        description: [
          "I am Founder and CTO at Mindnetik (https://mindnetik.com) in Dhaka. We have development teams and a business team, not a one person shop.",
          "Our product line includes MindERP, CRM, POS, finance, inventory, HR, and projects, built and delivered by the teams.",
          "I stay close to client discovery, technical delivery, and where AI or automation actually helps the product.",
        ],
      },
      {
        title: "Partner and CTO",
        company: "TakeNow",
        period: "July 2026 to Present",
        description: [
          "I am Partner and CTO at TakeNow Store (https://takenow.store). Cash on delivery ecommerce for Bangladesh.",
          "I built the Next.js storefront and a small but complete back office, then got the whole thing running on cPanel.",
          "Requirements to live store, categories, checkout, the basic ops needed to actually sell.",
        ],
      },
      {
        title: "Consultant Advisor",
        company: "Ahsan Technologies Ltd.",
        period: "December 2020 to Present",
        description: [
          "I advise remotely on architecture and how to ship client software.",
          "React.js, NestJS, PostgreSQL, CI/CD when teams ask. I am not the day to day tech lead.",
          "Part time. Mostly guidance on backend patterns and keeping the code clean.",
        ],
      },
      {
        title: "Senior Software Engineer",
        company: "Dynamic Solution Innovators Ltd.",
        period: "November 2016 to March 2024",
        description: [
          "Built important apps for enterprise and government clients, from understanding the domain through production.",
          "Brought in TDD and cleaned up a lot of legacy code so things stopped breaking as often.",
          "Sat with product people on architecture and business logic.",
          "Pushed the team toward normal Agile habits that stuck.",
        ],
      },
      {
        title: "Junior Software Engineer",
        company: "Dcastalia Limited",
        period: "September 2016 to November 2016",
        description: [
          "Built Android apps for an education product using MVP.",
          "Used TDD with Dagger, Room, Retrofit, and RxJava so the code stayed testable.",
        ],
        isHidden: true,
      },
      {
        title: "Junior Software Engineer",
        company: "AB Software Limited",
        period: "October 2015 to August 2016",
        description: [
          "Made a restaurant review mobile app, PHP on the backend and Java on Android.",
          "Fixed UI issues and bugs as people used it.",
        ],
        isHidden: true,
      },
      {
        title: "Junior Web Developer (Intern)",
        company: "Aparajito Enabler Limited",
        period: "November 2014 to January 2016",
        description: [
          "Helped on client websites, mostly frontend.",
          "Worked with designers on layouts that held up on different screens.",
        ],
        isHidden: true,
      },
    ],
  },

  skills: {
    categories: [
      {
        title: "AI Engineering and Agent Tooling",
        mainSkills: [
          { name: "Cursor" },
          { name: "Claude as IDE" },
          { name: "Prompt engineering" },
          { name: "Agent harnesses" },
          { name: "LLM agents" },
          { name: "Local LLM deployment" },
          { name: "AI gateway patterns" },
        ],
        otherSkills: [{ name: "RAG and tool use" }, { name: "Simple eval loops" }],
      },
      {
        title: "Programming Languages",
        mainSkills: [
          { name: "JavaScript (TypeScript)" },
          { name: "PHP" },
          { name: "Java" },
          { name: "HTML" },
          { name: "CSS" },
        ],
        otherSkills: [
          { name: "Kotlin" },
          { name: "Svelte" },
          { name: "Vue.js" },
          { name: "Preact.js" },
        ],
      },
      {
        title: "Frontend",
        mainSkills: [
          { name: "React.js" },
          { name: "Next.js" },
          { name: "Vite" },
          { name: "Microfrontends" },
        ],
        otherSkills: [
          { name: "Redux" },
          { name: "Styled Components" },
          { name: "Formik" },
          { name: "Yup" },
          { name: "Lerna" },
          { name: "GraphQL" },
        ],
      },
      {
        title: "Backend and Server",
        mainSkills: [
          { name: "Node.js" },
          { name: "Hapi.js" },
          { name: "Nest.js" },
          { name: "Express.js" },
          { name: "Prisma" },
          { name: "Mongoose" },
          { name: "Bull (Node.js)" },
          { name: "Nginx" },
        ],
        otherSkills: [
          { name: "Fastify" },
          { name: "Django" },
          { name: "FastAPI" },
          { name: "Laravel" },
          { name: "Supabase" },
          { name: "Sequelize" },
          { name: "Hibernate" },
          { name: "Spring Boot" },
          { name: "Thymeleaf" },
          { name: "Spring Security" },
          { name: "Jersey" },
          { name: "REST API" },
        ],
      },
      {
        title: "Mobile",
        mainSkills: [
          { name: "Android (Java)" },
          { name: "MVP" },
          { name: "MVVM" },
          { name: "Retrofit" },
          { name: "RxJava" },
          { name: "Dependency Injection" },
        ],
        otherSkills: [{ name: "Cordova" }, { name: "WebView" }],
      },
      {
        title: "Databases",
        mainSkills: [
          { name: "MySQL" },
          { name: "PostgreSQL" },
          { name: "MongoDB" },
          { name: "ElasticSearch" },
          { name: "DynamoDB" },
          { name: "Firebase Realtime Database" },
        ],
        otherSkills: [{ name: "SQLite" }, { name: "MS SQL Server" }],
      },
      {
        title: "DevOps, Cloud, Deployment",
        mainSkills: [
          { name: "Linux" },
          { name: "Docker" },
          { name: "AWS (Cognito, Lambda, IAM, DynamoDB)" },
          { name: "Firebase (Hosting, Notifications, Database)" },
          { name: "CPanel" },
          { name: "phpMyAdmin" },
        ],
        otherSkills: [{ name: "Cloudflare" }, { name: "GCP" }],
      },
      {
        title: "Other Tools",
        mainSkills: [
          { name: "Openfire XMPP" },
          { name: "SIP (3CX)" },
          { name: "Bun" },
          { name: "Git" },
          { name: "GitHub" },
        ],
        otherSkills: [
          { name: "Electron" },
          { name: "WebSocket" },
          { name: "Artillery" },
          { name: "Team Management" },
          { name: "Windows Forms" },
          { name: "FlexBox" },
        ],
      },
      {
        title: "Architecture and Methods",
        mainSkills: [
          { name: "Microservices" },
          { name: "Micro frontends" },
          { name: "Load Balancing" },
          { name: "Agile" },
          { name: "Scrum" },
          { name: "TDD" },
          { name: "BDD" },
          { name: "Clean Code" },
          { name: "Refactoring" },
        ],
        otherSkills: [],
      },
    ],
  },

  projects: {
    categories: [
      { id: "all", name: "All" },
      { id: "frontend", name: "Frontend" },
      { id: "backend", name: "Backend" },
      { id: "mobile", name: "Mobile" },
      { id: "desktop", name: "Desktop" },
      { id: "fullstack", name: "Full Stack" },
    ],
    items: [
      {
        title: "TakeNow Store",
        description:
          "I built TakeNow as Partner and CTO. Next.js store, small back office, cash on delivery for Bangladesh, running on cPanel.",
        category: "fullstack",
        icon: "fa-store",
        tags: [
          "Next.js",
          "TypeScript",
          "Ecommerce",
          "Back Office",
          "cPanel",
          "Monolith",
          "COD",
        ],
        timeline: {
          start: "Jul 2026",
          end: "Present",
        },
        company: "TakeNow",
        url: "https://takenow.store",
      },
      {
        title: "Eniro",
        description:
          "React and Next.js frontend for Eniro maps, OpenStreetMap plus Valhalla and Turf.js for spatial offers.",
        category: "frontend",
        icon: "fa-globe",
        tags: [
          "Next.js",
          "TypeScript",
          "TurboRepo",
          "Tailwind",
          "Zustand",
          "OpenStreetMap",
          "Valhalla",
          "Turf.js",
          "Mapbox",
          "Maplibre",
        ],
        timeline: {
          start: "Apr 2025",
          end: "Present",
        },
        company: "Vivasoft Limited",
        url: "https://eniro.se",
      },
      {
        title: "PiHr",
        description:
          "Led the frontend side of PiHr HR SaaS. React, TypeScript, Vite, micro frontends so the team could ship modules faster.",
        category: "frontend",
        icon: "fa-users-cog",
        tags: [
          "React",
          "TypeScript",
          "Micro frontends",
          "Vite",
          "Tailwind",
          "React Query",
          "Zustand",
        ],
        timeline: {
          start: "Apr 2024",
          end: "Mar 2025",
        },
        company: "Vivasoft Limited",
        url: "https://mypihr.com",
      },
      {
        title: "RJSC",
        description:
          "Core modules for a USAID funded government registration platform in Spring Boot. Helped digitize business processes for people in Bangladesh.",
        category: "fullstack",
        icon: "fa-building",
        tags: [
          "Spring Boot",
          "Thymeleaf",
          "Java",
          "Spring Security",
          "PostgreSQL",
          "Microservices",
          "Docker",
          "CI/CD",
          "Load Testing",
          "MVC",
        ],
        timeline: {
          start: "Jun 2023",
          end: "Apr 2024",
        },
        company: "Dynamic Solution Innovators Ltd.",
        url: "https://roc.gov.bd",
      },
      {
        title: "SSF App",
        description:
          "Tech lead on a roster and communication app for Bangladesh SSF. SIP and XMPP, privacy mattered a lot here.",
        category: "fullstack",
        icon: "fa-phone",
        tags: [
          "Node.js",
          "PostgreSQL",
          "Android",
          "Java",
          "Team Management",
          "Openfire",
          "XMPP",
          "SIP",
          "MVP",
        ],
        timeline: {
          start: "May 2021",
          end: "Jun 2023",
        },
        company: "Dynamic Solution Innovators Ltd.",
      },
      {
        title: "DROBBOO",
        description:
          "Led a microservices ecommerce build with Next.js, Hapi.js, and PostgreSQL. Handled deploy and the admin tools too.",
        category: "fullstack",
        icon: "fa-cogs",
        tags: [
          "Node.js",
          "Next.js",
          "React",
          "PostgreSQL",
          "AWS Lambda",
          "Hapi.js",
          "Nest.js",
          "MongoDB",
          "Elasticsearch",
          "Artillery",
          "Microservices",
          "Docker",
          "CI/CD",
          "Load Testing",
        ],
        timeline: {
          start: "Dec 2020",
          end: "Aug 2022",
        },
        company: "Ahsan Technologies Ltd.",
      },
      {
        title: "Tapp Water App",
        description:
          "Android engineer and team lead for rural water apps with TU Delft. Mobile monitoring plus Laravel backend for communities in Bangladesh.",
        category: "mobile",
        icon: "fa-water",
        tags: ["Java", "Android", "PHP", "Laravel", "MVP", "Firebase", "Retrofit"],
        timeline: {
          start: "May 2020",
          end: "Sep 2022",
        },
        company: "TU Delft, Netherlands",
      },
      {
        title: "bKash Business App",
        description:
          "Reworked the bKash agent app in Java with MVVM and a cleaner UI so it stopped feeling so fragile.",
        category: "mobile",
        icon: "fa-mobile-alt",
        tags: ["Java", "Android", "MVVM", "Kotlin", "Coroutines"],
        timeline: {
          start: "Feb 2020",
          end: "Apr 2021",
        },
        company: "Dynamic Solution Innovators Ltd.",
      },
      {
        title: "OpenCRVS",
        description:
          "React and TypeScript UI for UNDP OpenCRVS. Civil registration platform watched by UNICEF and funded by ADB, birth and death registration across countries.",
        category: "fullstack",
        icon: "fa-id-card",
        tags: ["Node.js", "Hapi.js", "React", "PostgreSQL", "GraphQL", "Lerna"],
        timeline: {
          start: "Jun 2019",
          end: "Jan 2020",
        },
        company: "Dynamic Solution Innovators Ltd.",
      },
      {
        title: "REAMO",
        description:
          "Real estate management with Node.js, React, and Android. I led both the web and mobile sides.",
        category: "fullstack",
        icon: "fa-home",
        tags: ["React", "Next.js", "Node.js", "Java", "Android"],
        timeline: {
          start: "Jun 2018",
          end: "May 2019",
        },
        company: "Dynamic Solution Innovators Ltd.",
      },
      {
        title: "Twisker",
        description:
          "Document editing with version control. Node.js, GraphQL, React. People could edit together.",
        category: "fullstack",
        icon: "fa-file-alt",
        tags: ["Node.js", "GraphQL", "React", "MongoDB"],
        timeline: {
          start: "Apr 2019",
          end: "May 2019",
        },
        company: "Twisker",
      },
      {
        title: "Olwel",
        description:
          "Android and web apps for doctor home visits. Node.js, Hapi.js, RethinkDB for live data.",
        category: "fullstack",
        icon: "fa-user-md",
        tags: ["Java", "Android", "Node.js", "React", "WebSocket"],
        timeline: {
          start: "Jul 2017",
          end: "Dec 2018",
        },
        company: "Dynamic Solution Innovators Ltd.",
      },
      {
        title: "Shonchoy",
        description:
          "Android app and PHP backend for personal finance. Simple daily money tracking.",
        category: "fullstack",
        icon: "fa-wallet",
        tags: ["Java", "Android", "PHP API", "MVP", "Volley", "Firebase", "Retrofit"],
        timeline: {
          start: "May 2017",
          end: "Dec 2017",
        },
        company: "Other Projects",
      },
      {
        title: "DigiMoney",
        description: "E cash Android app in Java for digital payments.",
        category: "mobile",
        icon: "fa-money-bill-wave",
        tags: ["Java", "Android"],
        timeline: {
          start: "Jun 2017",
          end: "Sep 2017",
        },
        company: "Dynamic Solution Innovators Ltd.",
      },
      {
        title: "SocialCam",
        description:
          "Android app for sharing photos by location. Java, Firebase, Jersey API.",
        category: "mobile",
        icon: "fa-camera",
        tags: [
          "Java",
          "Android",
          "Firebase",
          "Jersey",
          "Google Maps SDK",
          "AWS SDK",
          "MVP",
          "Retrofit",
        ],
        timeline: {
          start: "Nov 2016",
          end: "Jun 2017",
        },
        company: "Dynamic Solution Innovators Ltd.",
      },
      {
        title: "Instant Location Share",
        description:
          "Android app to share where you are or where an event is. Geocoding and Google Maps SDK.",
        category: "mobile",
        icon: "fa-map-marker-alt",
        tags: [
          "Java",
          "Android",
          "Geocoding",
          "MVP",
          "Volley",
          "Firebase",
          "Scheduler",
          "Google Maps SDK",
        ],
        timeline: {
          start: "Jul 2016",
          end: "Dec 2016",
        },
        company: "Other Projects",
      },
      {
        title: "AUST Routine Automation",
        description:
          "C# desktop app and MySQL for university class routines.",
        category: "desktop",
        icon: "fa-calendar-alt",
        tags: ["C#", "MySQL", "Windows Forms"],
        timeline: {
          start: "Jul 2015",
          end: "Jun 2016",
        },
        company: "Ahsanullah University of Science and Technology",
      },
      {
        title: "Get Menu Card",
        description:
          "Android app to find restaurant menus and nearby places. Java, cloud data.",
        category: "mobile",
        icon: "fa-utensils",
        tags: [
          "Java",
          "Android",
          "Volley",
          "Google Maps SDK",
          "MVP",
          "Firebase",
          "Dependency Injection",
        ],
        timeline: {
          start: "Oct 2015",
          end: "Jun 2016",
        },
        company: "AB Software Limited",
      },
      {
        title: "Rent Management System",
        description:
          "C# desktop app for rents and tenants. MS SQL Server locally.",
        category: "desktop",
        icon: "fa-key",
        tags: ["C#", "MS SQL Server", "Windows Forms"],
        timeline: {
          start: "Jul 2015",
          end: "Jul 2015",
        },
        company: "Other Projects",
      },
      {
        title: "School Management System",
        description:
          "C# desktop app for school admin work. MySQL on the machine.",
        category: "desktop",
        icon: "fa-school",
        tags: ["C#", "MySQL", "Windows Forms"],
        timeline: {
          start: "Jun 2015",
          end: "Dec 2015",
        },
        company: "Other Projects",
      },
      {
        title: "Blood Mates",
        description:
          "Blood donor app with Android WebView, PHP, and JS. Matching in real time.",
        category: "fullstack",
        icon: "fa-heartbeat",
        tags: ["Java", "Android", "PHP", "HTML", "CSS", "Bootstrap", "WebView", "JavaScript"],
        timeline: {
          start: "Mar 2015",
          end: "Jun 2015",
        },
        company: "Other Projects",
      },
      {
        title: "Karbar",
        description:
          "Ecommerce site with PHP backend and jQuery Bootstrap frontend.",
        category: "fullstack",
        icon: "fa-shopping-cart",
        tags: ["PHP", "jQuery", "Bootstrap", "MySQL"],
        timeline: {
          start: "Jan 2015",
          end: "Jan 2016",
        },
        company: "Aparajito Enabler Limited",
      },
      {
        title: "Shasthjito",
        description:
          "Medical services web app in PHP, jQuery, Bootstrap for patient management.",
        category: "fullstack",
        icon: "fa-hospital",
        tags: ["PHP", "jQuery", "Bootstrap", "MySQL"],
        timeline: {
          start: "Nov 2014",
          end: "Dec 2015",
        },
        company: "Aparajito Enabler Limited",
      },
      {
        title: "Traffic Buddy",
        description:
          "Android app for sharing street conditions live. Java, Google Maps SDK, REST API.",
        category: "mobile",
        icon: "fa-traffic-light",
        tags: ["Java", "Android", "Google Maps SDK", "Volley", "MVP"],
        timeline: {
          start: "Oct 2014",
          end: "Nov 2014",
        },
        company: "Play It Solution",
      },
      {
        title: "AustLiMS",
        description: "PHP and MySQL library management for the university.",
        category: "fullstack",
        icon: "fa-book",
        tags: ["HTML", "CSS", "PHP", "MySQL", "Bootstrap", "CodeIgniter"],
        timeline: {
          start: "Apr 2014",
          end: "Jun 2014",
        },
        company: "Ahsanullah University of Science and Technology",
      },
      {
        title: "BlackCat Trip Organizer",
        description:
          "Android app for trip budgets and places. Java and SQLite.",
        category: "mobile",
        icon: "fa-suitcase",
        tags: ["Java", "Android", "SQLite", "MVP", "OKHTTP"],
        timeline: {
          start: "Oct 2013",
          end: "Jan 2014",
        },
        company: "Ahsanullah University of Science and Technology",
      },
    ],
  },

  education: {
    items: [
      {
        degree: "B.Sc. in Computer Science and Engineering",
        institution: "Ahsanullah University of Science and Technology",
        period: "June 2012 to May 2016",
        icon: "fa-university",
      },
      {
        degree: "Higher Secondary Certificate (HSC)",
        institution: "Dhaka College",
        period: "April 2009 to May 2011",
        icon: "fa-school",
      },
      {
        degree: "Secondary School Certificate (SSC)",
        institution: "Tanjimul Ummah Cadet Madrasah",
        period: "January 2007 to March 2009",
        icon: "fa-school",
      },
    ],
  },

  interests: {
    items: [
      {
        name: "Home Automation",
        icon: "fa-home",
      },
      {
        name: "Robotics",
        icon: "fa-robot",
      },
      {
        name: "Artificial Intelligence",
        icon: "fa-brain",
      },
      {
        name: "Video Games",
        icon: "fa-gamepad",
      },
      {
        name: "Traveling",
        icon: "fa-plane",
      },
    ],
  },

  // reference
  footer: {
    name: "Maruf Hossain",
    title: "Forward Deployed Engineer, Senior Software Engineer",
    social: {
      linkedin: "mhtamun",
      github: "mhtamun",
      email: "mhtamun@gmail.com",
    },
  },
};

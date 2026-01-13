import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, ExternalLinkIcon } from "lucide-react";

export const DATA = {
  name: "Ritesh",
  initials: "S",
  url: "https://riteshkumaran.dev",
  location: "Chennai, India",
  locationLink: "https://www.google.com/maps/place/chennai",
  description:
    "Tech Lead @DSC SRMIST | Frontend Developer | AI Enthusiast. I love building, learning, and helping others grow.",
  summary:
    "Leading a community of tech enthusiasts as the Technical Lead of the Developer Student Club (DSC). I am a 3rd-year B.Tech CSE student at SRMIST Ramapuram, driven by a deep curiosity for innovation. I focus on empowering my peers with practical skills in AI and web technologies through hands-on workshops and collaborative projects. Beyond my technical roles, I am passionate about exploring new ideas and experiences, always seeking opportunities to grow, collaborate, and create impactful solutions, both in technology and in life.",
  avatarUrl: "/profile-pic.png",
  skills: [
    "React",
    "Next.js",
    "Typescript",
    "Node.js",
    "Python",
    "Postgres",
    "Docker",
    "C++",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "riteshkumaran.dev@gmail.com",
    tel: "+91 6383458849",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/RiteshKumaran",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "hhttps://www.linkedin.com/in/riteshkumaran",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/i_riteshkumaran",
        icon: Icons.x,

        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Developer Students Club",
      href: "https://developerstudents.club",
      badges: [],
      location: "Chennai, India",
      title: "Technical Lead",
      logoUrl: "/dsc-logo.jpg",
      start: "June 2024",
      end: "Present",
      description:
        "Architected and deployed the club’s new website with optimized performance and scroll-based zoom animations. Mentored the technical team in building 3 key internal tools, including an accountability partner system and a certificate generator. Conducted a 4-week workshop on Building Your Modern Portfolio to 180+ students, enhancing their frontend skills. Headed weekly DSA sessions, strengthening peers’ problem-solving and competitive programming abilities.",
    },
    {
      company: "Ministry of Education",
      href: "https://sic.mic.gov.in/",
      badges: [],
      location: "Chennai, India",
      title: "Software Developer Intern",
      logoUrl: "/sic-logo.jpg",
      start: "June 2024",
      end: "October 2024",
      description:
        "Engineered core features for the School Innovation Council website, resulting in a 15% increase in user adoption. Collaborated with UI/UX designers to craft a modern, responsive interface that elevated accessibility and engagement. Implemented and deployed an intelligent alert system in the school dashboard, significantly enhancing real-time communication and user experience.",
    },
    {
      company: "Google Developer Students Club",
      href: "https://gdsc.community.dev/",
      badges: [],
      location: "Chennai, India",
      title: "Technical Team Member",
      logoUrl: "/gdsc-logo.png",
      start: "October 2023",
      end: "Present",
      description:
        "Built multiple key products including the club’s official website and national-level hackathon and event platforms like Cyberthon and Season of Solutions, handling full-stack development, UI/UX, and registration workflows end-to-end. I also delivered technical talks, including a session on Building Sleek and Modern UI, mentored peers, and collaborated across management and content teams to execute large-scale online and offline tech events.",
    },
    {
      company: "TechPro Club",
      href: "#",
      badges: [],
      location: "Chennai, India",
      title: "Technical Team Member",
      logoUrl: "/techpro-logo.jpg",
      start: "September 2022",
      end: "October 2023",
      description:
        "Engaged deeply with data structures and algorithms, enhancing problem-solving skills. Actively participated in numerous HackerRank and LeetCode contests, demonstrating proficiency in competitive programming.",
    },
  ],
  education: [
    {
      school: "SRMIST Ramapuram",
      href: "https://srmrmp.edu.in/",
      degree: "Bachelor's Degree in Computer Science",
      logoUrl: "/srmist-logo.png",
      start: "August 2023",
      end: "Present",
    },
    {
      school: "New Prince Matriculation Higher Secondary School",
      href: "https://npsb.edu.in/",
      degree: "High School Graduate",
      logoUrl: "/newprince-logo.png",
      start: "June 2009",
      end: "June 2023",
    },
  ],
  projects: [
    {
      title: "DSC Website",
      href: "#",
      dates: "2025",
      active: true,
      description:
        "Architected and deployed the club’s new website featuring high-performance 3D visuals and fluid scroll-based zoom animations using Next.js, Three.js, and Framer Motion. The platform serves as a dynamic central hub found at developerstudents.club, organizing events and showcasing student projects with a premium, responsive design that boosted engagement.",
      technologies: [
        "Three.js",
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "Framer Motion",
      ],
      links: [
        {
          type: "Website",
          href: "https://developerstudents.club",
          icon: <ExternalLinkIcon className="size-3" />,
        },
      ],
      image: "/projects/dsc-website.png",
      video: "",
    },
    {
      title: "SmartMate",
      href: "#",
      dates: "2024",
      active: true,
      description:
        "Engineered a web application enabling users to draw or write math/physics problems for instant AI recognition and solutions, optimized for tablets and stylus-based input, improving accessibility. Incorporated a Math Chatbot for interactive problem-solving and introduced a note-taking feature to support learning and practice within the app.",
      technologies: [
        "Canvas API",
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "AI/ML",
        
      ],
      links: [
        {
          type: "Github",
          href: "https://github.com/RiteshKumaran/SmartMate",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/smartmate.png",
      video: "",
    },
    {
      title: "ChatSync",
      href: "#",
      dates: "2024",
      active: true,
      description:
        "Built a real-time chat platform with Supabase, achieving message delivery under 150ms. Integrated an AI-powered assistant capable of answering user queries directly in chat. Implemented features for group chats, file sharing, and typing indicators to enhance collaboration, and integrated video calling for face-to-face interactions.",
      technologies: [
        "PostgreSQL",
        "Next.js",
        "Supabase",
        "WebRTC",
        "Typescript",
        "TailwindCSS",
        "AI",
      ],
      links: [
        {
          type: "Github",
          href: "https://github.com/RiteshKumaran/Chatsync",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/chatsync.png",
      video: "",
    },
    {
      title: "SheEvolves",
      href: "#",
      dates: "2025",
      active: true,
      description:
        "Developed an AI-powered health platform with predictive insights for breast cancer, cervical cancer, and PCOS. Built a smart menstrual tracking system with cycle predictions, symptom logging, and health reminders. Integrated an emotional AI chatbot and community connect feature for mental health support and engagement.",
      technologies: [
        "Next.js",
        "Python",
        "TensorFlow",
        "AI/ML",
        "Node.js",
        "React",
        "PostgreSQL",
      ],
      links: [
        {
          type: "Github",
          href: "https://github.com/RiteshKumaran/SheEvolves",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/sheevolves.png",
      video: "",
    },
    {
      title: "Brain Tumor Detection",
      href: "#",
      dates: "2025",
      active: true,
      description:
        "Built an AI-powered brain tumor detection system that classifies MRI scans into four categories (glioma, meningioma, pituitary, no tumor) with 95% accuracy using transfer learning with VGG16. Implemented medical-specific data augmentation, custom batch generators, and comprehensive evaluation metrics (confusion matrix, ROC curves).",
      technologies: [
        "Python",
        "VGG16",
        "TensorFlow",
        "Flask",
        "OpenCV",
        "NumPy",
        "Keras",
      ],
      links: [
        {
          type: "Github",
          href: "https://github.com/RiteshKumaran/brain-tumor-detection",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/tumor-detection.png",
      video: "",
    },
  ],

  events: [
    {
      tag: "Conference",
      date: {
        month: "Nov",
        day: 8,
      },
      title: "DevFest'25 Chennai",
      description:
        "DevFest is a community-led, developer event hosted by GDG Chennai.",
      imageUrl: "/events/devfest25.JPG",
      imageAlt: "DevFest'25 Chennai",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Nov",
        day: 2,
      },
      title: "Build your own agentic AI",
      description:
        "Attended a workshop at Ford office on building agentic AI systems, focusing on practical applications and hands-on experience with AI tools and frameworks.",
      imageUrl: "/events/agentic-ai.jpg",
      imageAlt: "Build your own agentic AI",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Oct",
        day: 22,
      },
      title: "D3 community event 2",
      description:
        "Attended the second D3 community event organized by the D3 Chennai community, featuring talks related to Full-stack development and AI.",
      imageUrl: "/events/d3-2.JPG",
      imageAlt: "D3 community event 2",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Sep",
        day: 27,
      },
      title: "Techno Rally",
      description:
        "Organized Techno Rally, a tech event at SRMIST Ramapuram, consisting of 3 rounds with over 100 participants, focusing on problem-solving and technical skills.",
      imageUrl: "/events/technorally.jpg",
      imageAlt: "Techno Rally",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Sep",
        day: 20,
      },
      title: "Tech Nexus Event",
      description:
        "Attended an AI event organized by Tech Nexus, featuring talks and networking opportunities focused on Artificial Intelligence advancements.",
      imageUrl: "/events/technexus.png",
      imageAlt: "Tech Nexus",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Sep",
        day: 17,
      },
      title: "D3 community event 1",
      description:
        "Attended the D3 community event organized by the D3 Chennai community, featuring talks related to Full-stack development and AI.",
      imageUrl: "/events/d3.jpeg",
      imageAlt: "D3 community event",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Aug",
        day: 5,
      },
      title: "Chennai React event 2",
      description:
        "Volunteered at tech meetup organized by the Chennai React community, featuring talks and networking opportunities for React developers.",
      imageUrl: "/events/chennai-react-2.jpeg",
      imageAlt: "Chennai React event",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Conference",
      date: {
        month: "July",
        day: 20,
      },
      title: "React Nexus 2025",
      description:
        "Attended React Nexus 2025, a 2 day premier conference for React developers, featuring industry leaders discussing the latest trends and advancements in React and React Native development.",
      imageUrl: "/events/nexus-25.jpg",
      imageAlt: "React Nexus 2025",
      location: {
        city: "Banglore",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "May",
        day: 18,
      },
      title: "Chennai React event 1",
      description:
        "Attended the first Chennai React event, a tech meetup organized by the Chennai React community, featuring talks and networking opportunities for React developers.",
      imageUrl: "/events/chennai-react-1.jpg",
      imageAlt: "Chennai React event",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Mar",
        day: 1,
      },
      title: "DevSummit'25",
      description:
        "Organized DevSummit'25, a national-level panel discussion for the students.",
      imageUrl: "/events/devsummit.jpg",
      imageAlt: "DevSummit'25",
      location: {
        city: "Chennai",
        country: "India",
      },
    },

    {
      tag: "Conference",
      date: {
        month: "Oct",
        day: 5,
      },
      title: "DevFest'24 Chennai",
      description:
        "DevFest is a community-led, developer event hosted by GDG Chennai.",
      imageUrl: "/events/devfest.jpg",
      imageAlt: "DevFest'24 Chennai",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Sep",
        day: 30,
      },
      title: "Townhall",
      description:
        "Represented the Developer Student Clubs at the Townhall event, discussing the club's initiatives and future plans with the university administration.",
      imageUrl: "/events/townhall.jpg",
      imageAlt: "Townhall",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Hackathon",
      date: {
        month: "Sep",
        day: 25,
      },
      title: "Smart India Hackathon",
      description:
        "Participated in the Internal Smart India Hackathon and got shortlisted among 120+ teams.",
      imageUrl: "/events/sih.webp",
      imageAlt: "Smart India Hackathon",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Ideathon",
      date: {
        month: "June",
        day: 15,
      },
      title: "Idea forge",
      description:
        "Organized an inter-college ideathon to encourage innovative solutions among students.",
      imageUrl: "/events/ideaforge.svg",
      imageAlt: "Idea forge",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Workshop",
      date: {
        month: "Sep",
        day: 12,
      },
      title: "Stealth Craft",
      description:
        "Hosted a cybersecurity workshop for students interested in cybersecurity.",
      imageUrl: "/events/stealthcraft.svg",
      imageAlt: "Stealth Craft",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Hackathon",
      date: {
        month: "Aug",
        day: 5,
      },
      title: "Hack The Horizon",
      description:
        "24-hour hackathon at VIT Chennai. Got an invite from the panel judge to discuss the project further.",
      imageUrl: "/events/hth.jpeg",
      imageAlt: "Hack The Horizon",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Competition",
      date: {
        month: "Mar",
        day: 8,
      },
      title: "Interface-off",
      description:
        "Participated in a UI/UX design competition at SNU Chennai. Given an on-spot topic to design.",
      imageUrl: "/events/interface-off.png",
      imageAlt: "Interface-off",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Conference",
      date: {
        month: "Mar",
        day: 2,
      },
      title: "GDSC Summit Up",
      description:
        "Hosted a panel discussion on Navigating the Startup Journey as a key part of the GDSC Chennai Summit Up.",
      imageUrl: "/events/summit.jpg",
      imageAlt: "GDSC Summit Up",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
    {
      tag: "Conference",
      date: {
        month: "Jul",
        day: 7,
      },
      title: "React Nexus'23",
      description:
        "Attended React Nexus, a 2-day conference packed with talks and panel discussions by industry leaders on React and React Native development.",
      imageUrl: "/events/react-nexus.png",
      imageAlt: "React Nexus'23",
      location: {
        city: "Bangalore",
        country: "India",
      },
    },
    {
      tag: "Conference",
      date: {
        month: "Jun",
        day: 2,
      },
      title: "JSConf India",
      description:
        "Attended JS Conference, focused on JavaScript and its ecosystem, part of a global event series.",
      imageUrl: "/events/jsconf.png",
      imageAlt: "JSConf India",
      location: {
        city: "Bangalore",
        country: "India",
      },
    },
    {
      tag: "Event",
      date: {
        month: "Apr",
        day: 8,
      },
      title: "GDSC Wow",
      description:
        "Attendee at GDSC Wow, an annual event celebrating and showcasing student-led tech communities.",
      imageUrl: "/events/gdsc-wow.png",
      imageAlt: "GDSC Wow",
      location: {
        city: "Chennai",
        country: "India",
      },
    },
  ],
} as const;

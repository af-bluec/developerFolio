/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Alex Cipher",
  title: "Hi all, I'm Alex",
  subTitle: emoji(
    "A passionate Cybersecurity Engineer 🔒 specializing in Penetration Testing, Network Security, and Threat Intelligence. Experienced in securing enterprise systems, conducting vulnerability assessments, and implementing robust security solutions to protect against evolving cyber threats."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1ofFdKF_mqscH8WvXkSObnVvC9kK7Ldlu/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/alexcipher",
  linkedin: "https://www.linkedin.com/in/alexcipher/",
  gmail: "alex.cipher@securemail.com",
  gitlab: "https://gitlab.com/alexcipher",
  twitter: "https://twitter.com/alexcipher",
  medium: "https://medium.com/@alexcipher",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CYBERSECURITY SPECIALIST PROTECTING SYSTEMS AND HUNTING THREATS",
  skills: [
    emoji(
      "⚡ Conduct comprehensive penetration testing and vulnerability assessments on web applications, networks, and infrastructure"
    ),
    emoji("⚡ Implement security monitoring solutions using SIEM platforms and threat intelligence feeds"),
    emoji(
      "⚡ Perform incident response, digital forensics, and malware analysis to identify and mitigate security breaches"
    ),
    emoji(
      "⚡ Design and deploy secure network architectures with firewalls, IDS/IPS, and zero-trust principles"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "linux",
      fontAwesomeClassname: "fab fa-linux"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "security",
      fontAwesomeClassname: "fas fa-shield-alt"
    },
    {
      skillName: "network",
      fontAwesomeClassname: "fas fa-network-wired"
    },
    {
      skillName: "terminal",
      fontAwesomeClassname: "fas fa-terminal"
    },
    {
      skillName: "lock",
      fontAwesomeClassname: "fas fa-lock"
    },
    {
      skillName: "bug",
      fontAwesomeClassname: "fas fa-bug"
    },
    {
      skillName: "server",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "fingerprint",
      fontAwesomeClassname: "fas fa-fingerprint"
    },
    {
      skillName: "user-secret",
      fontAwesomeClassname: "fas fa-user-secret"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "MIT",
      logo: require("./assets/images/harvardLogo.png"),
      subHeader: "Master of Science in Cybersecurity",
      duration: "September 2018 - May 2020",
      desc: "Specialized in Advanced Network Security, Cryptography, and Cyber Threat Intelligence. Conducted research on zero-day vulnerability detection using machine learning.",
      descBullets: [
        "Published research on AI-driven threat detection systems",
        "Led cybersecurity competition team to national finals",
        "GPA: 3.9/4.0"
      ]
    },
    {
      schoolName: "Carnegie Mellon University",
      logo: require("./assets/images/stanfordLogo.png"),
      subHeader: "Bachelor of Science in Information Security",
      duration: "September 2014 - May 2018",
      desc: "Graduated with honors. Focused on Network Security, Ethical Hacking, Digital Forensics, and Secure Software Development.",
      descBullets: [
        "Dean's List all semesters",
        "Captain of CTF (Capture The Flag) competition team",
        "Completed advanced courses in Malware Analysis and Reverse Engineering"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Penetration Testing", //Insert stack or technology you have experience in
      progressPercentage: "95%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Network Security",
      progressPercentage: "90%"
    },
    {
      Stack: "Threat Intelligence",
      progressPercentage: "85%"
    },
    {
      Stack: "Incident Response",
      progressPercentage: "88%"
    },
    {
      Stack: "Security Automation",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Senior Security Engineer",
      company: "CyberDefense Corp",
      companylogo: require("./assets/images/facebookLogo.png"),
      date: "January 2021 – Present",
      desc: "Leading security operations and penetration testing initiatives for Fortune 500 clients. Architecting enterprise security solutions and managing incident response team.",
      descBullets: [
        "Conducted 50+ penetration tests identifying critical vulnerabilities and reducing security risks by 85%",
        "Implemented SIEM solution (Splunk) monitoring 10M+ events daily, reducing incident response time by 60%",
        "Led red team exercises simulating advanced persistent threats (APT) to test organizational defenses",
        "Mentored junior security analysts and developed security training programs"
      ]
    },
    {
      role: "Penetration Tester",
      company: "SecureNet Solutions",
      companylogo: require("./assets/images/quoraLogo.png"),
      date: "June 2019 – December 2020",
      desc: "Performed comprehensive security assessments including web application testing, network penetration testing, and social engineering campaigns for diverse clients across finance, healthcare, and technology sectors."
    },
    {
      role: "Security Analyst Intern",
      company: "TechGuard Inc",
      companylogo: require("./assets/images/airbnbLogo.png"),
      date: "May 2018 – August 2018",
      desc: "Assisted in vulnerability assessments, security monitoring, and incident response activities. Developed Python scripts for automating security tasks and threat detection."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Major Security Projects",
  subtitle: "ENTERPRISE SECURITY IMPLEMENTATIONS AND CRITICAL INFRASTRUCTURE PROTECTION",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"),
      projectName: "Healthcare Security Overhaul",
      projectDesc: "Led comprehensive security assessment and remediation for a major healthcare provider, securing patient data for 2M+ users and achieving HIPAA compliance. Implemented zero-trust architecture and advanced threat detection.",
      footerLink: [
        {
          name: "Case Study",
          url: "#"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "Financial Services Penetration Testing",
      projectDesc: "Conducted extensive penetration testing for a fintech company, identifying 47 vulnerabilities including 8 critical issues. Provided detailed remediation guidance resulting in PCI-DSS compliance certification.",
      footerLink: [
        {
          name: "View Report",
          url: "#"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Certifications & Achievements 🏆 "),
  subtitle:
    "Professional Security Certifications, Bug Bounties, and Recognition in the Cybersecurity Community",

  achievementsCards: [
    {
      title: "OSCP - Offensive Security Certified Professional",
      subtitle:
        "Earned the prestigious OSCP certification after completing the rigorous 24-hour practical penetration testing exam. Demonstrated advanced exploitation techniques and privilege escalation skills.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "OSCP Logo",
      footerLink: [
        {
          name: "Verify Certification",
          url: "#"
        },
        {
          name: "Exam Experience",
          url: "#"
        }
      ]
    },
    {
      title: "CISSP - Certified Information Systems Security Professional",
      subtitle:
        "Achieved CISSP certification demonstrating expertise across 8 security domains including Security Operations, Asset Security, and Security Architecture.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "CISSP Logo",
      footerLink: [
        {
          name: "View Certification",
          url: "#"
        }
      ]
    },
    {
      title: "CEH - Certified Ethical Hacker",
      subtitle: "Certified Ethical Hacker with expertise in penetration testing methodologies, vulnerability assessment, and security auditing techniques.",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "CEH Logo",
      footerLink: [
        {name: "Certification", url: "#"}
      ]
    },
    {
      title: "Bug Bounty Hunter - Hall of Fame",
      subtitle: "Recognized by Google, Microsoft, and Facebook for discovering critical security vulnerabilities. Earned $50K+ in bug bounty rewards.",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "Bug Bounty Logo",
      footerLink: [
        {name: "HackerOne Profile", url: "#"},
        {name: "Bugcrowd Profile", url: "#"}
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Security Blog & Research",
  subtitle:
    "Sharing knowledge about cybersecurity, vulnerability research, and defensive strategies to help secure the digital world.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "#",
      title: "Advanced Techniques for Bypassing Web Application Firewalls",
      description:
        "Deep dive into WAF evasion techniques including encoding methods, protocol manipulation, and timing attacks. Learn how attackers bypass security controls and how to defend against these techniques."
    },
    {
      url: "#",
      title: "Building a Threat Intelligence Platform with Open Source Tools",
      description:
        "Complete guide to setting up your own threat intelligence platform using MISP, TheHive, and Cortex. Automate threat hunting and incident response workflows."
    },
    {
      url: "#",
      title: "Zero-Day Vulnerability Discovery: My Journey to Finding Critical Bugs",
      description:
        "Personal experience and methodology for discovering zero-day vulnerabilities in enterprise software. Includes fuzzing techniques, code review strategies, and responsible disclosure practices."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "CONFERENCE TALKS & WORKSHOPS",
  subtitle: emoji(
    "SHARING CYBERSECURITY KNOWLEDGE AT INDUSTRY CONFERENCES AND SECURITY MEETUPS 🎤"
  ),

  talks: [
    {
      title: "Advanced Penetration Testing Techniques",
      subtitle: "Black Hat USA 2023 - Arsenal Session",
      slides_url: "#",
      event_url: "#"
    },
    {
      title: "Building a Security Operations Center from Scratch",
      subtitle: "DEF CON 31 - Blue Team Village",
      slides_url: "#",
      event_url: "#"
    },
    {
      title: "Web Application Security: Beyond OWASP Top 10",
      subtitle: "BSides San Francisco 2023",
      slides_url: "#",
      event_url: "#"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Security Podcast 🎙️"),
  subtitle: "DISCUSSING CYBERSECURITY TRENDS, THREAT LANDSCAPE, AND DEFENSE STRATEGIES",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: true // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Need a security assessment or want to discuss cybersecurity? Let's connect and secure your infrastructure.",
  number: "+1-555-SECURE-1",
  email_address: "alex.cipher@securemail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "alexcipher", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};

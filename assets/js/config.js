/* MOHRIX — central configuration. Edit this file only; leave a url as "" to hide it. */
window.MOHRIX_CONFIG = {
  name: "MOHRIX",
  role: { en: "Penetration Tester · Security Researcher", ar: "مختبر اختراق · باحث أمن سيبراني" },
  siteUrl: "https://mohrix.github.io/",
  email: "",                       // e.g. "hello@example.com" — shown only when set
  languages: { default: "en" },    // "en" or "ar"
  socials: [
    { id: "instagram", name: "Instagram", url: "https://www.instagram.com/moh.x.dev" },
    { id: "telegram",  name: "Telegram",  url: "https://t.me/b_u_dj" },
    { id: "discord",   name: "Discord",   url: "https://discord.gg/TBzUjJRV" },
    { id: "github",    name: "GitHub",    url: "https://github.com/mohrix" },
    { id: "youtube",   name: "YouTube",   url: "" },
    { id: "linkedin",  name: "LinkedIn",  url: "" }
  ],
  /* Projects: leave empty for the empty state. Example:
     { title:"My Tool", description:{en:"...",ar:"..."}, tags:["Python","Linux"],
       repo:"https://github.com/you/tool", demo:"https://...", image:"assets/images/tool.webp" } */
  projects: [],
  i18n: {
    en: {
      dir: "ltr", htmlLang: "en", switchTo: "العربية",
      title: "MOHRIX — Penetration Tester & Security Researcher",
      meta: "MOHRIX — cybersecurity specialist focused on penetration testing, web and network security, Linux and offensive research.",
      nav: { about: "About", skills: "Skills", arsenal: "Arsenal", projects: "Projects", connect: "Connect" },
      hero: {
        label: "AVAILABLE FOR WORK", h1a: "Breaking systems", h1b: "to build them stronger.",
        type: ["Penetration Testing", "Web Security", "Network Security", "Linux Internals", "Bug Hunting", "CTF Challenges", "Python & Bash"],
        p: "Cybersecurity specialist focused on penetration testing — finding the crack before someone else does, then showing you how to close it.",
        cta1: "View My Skills", cta2: "Get In Touch", scroll: "Scroll"
      },
      stats: [
        { n: 100, suffix: "+", label: "Labs & machines completed" },
        { n: 30,  suffix: "+", label: "Security tools mastered" },
        { n: 15,  suffix: "+", label: "Vulnerabilities found & reported" },
        { n: 3,   suffix: "",  label: "Years in the field" }
      ],
      about: {
        h: "About", kicker: "01",
        p1: "I'm a cybersecurity specialist focused on penetration testing. I think like an attacker so I can defend like one — mapping attack surfaces, chaining weaknesses, and turning theory into proof.",
        p2: "Offense is my teacher: every system I break teaches me how to build one that holds. When I'm not in a lab, I'm writing tools, hunting bugs, and documenting everything I learn.",
        chips: ["Offensive Security", "Web & API Testing", "Network Pentesting", "OSINT & Recon", "Report Writing"]
      },
      skills: {
        h: "Skills", kicker: "02", sub: "The disciplines I train every day.",
        items: [
          ["Penetration Testing", "End-to-end assessments: recon, exploitation, privilege escalation, reporting.", 90],
          ["Web Application Security", "OWASP Top 10, injection, auth flaws, business-logic abuse, API testing.", 85],
          ["Network Security", "Scanning, enumeration, MITM, protocol abuse and segmentation weaknesses.", 80],
          ["Linux & Scripting", "Daily driver: Kali, hardening, automation in Python and Bash.", 88],
          ["OSINT & Recon", "Footprinting, open-source intelligence, attack-surface mapping.", 82],
          ["AI in Security", "Using models to accelerate recon, fuzzing and analysis workflows.", 70]
        ]
      },
      arsenal: { h: "Arsenal", kicker: "03", sub: "Tools I run on a daily basis." },
      projects: {
        h: "Projects", kicker: "04",
        empty: "Something is loading in the lab.",
        emptyHint: "Tools and write-ups are being polished — follow me on the links below to catch them first.",
        repo: "Repository", demo: "Live demo"
      },
      connect: {
        h: "Connect", kicker: "05",
        p: "Anyone can reach me — collaborations, CTF teams, questions or just to talk security. Pick a door, they're all open.",
        d: { instagram: "Updates and daily content.", github: "Code and open projects.", telegram: "Fastest direct messages.", discord: "Community and live chat.", youtube: "Videos and walkthroughs.", linkedin: "Professional profile." },
        copy: "Copy invite", copied: "Invite copied!",
        note: "Usually replies within a day."
      },
      footer: { tag: "Breaking to build.", top: "Back to top" },
      menu: "Menu", skip: "Skip to content", loading: "Loading"
    },
    ar: {
      dir: "rtl", htmlLang: "ar", switchTo: "English",
      title: "MOHRIX — مختبر اختراق وباحث أمن سيبراني",
      meta: "MOHRIX — مختص في الأمن السيبراني متخصص في اختبار الاختراق وأمن الويب والشبكات ولينكس والبحث الهجومي.",
      nav: { about: "نبذة", skills: "المهارات", arsenal: "الترسانة", projects: "المشاريع", connect: "تواصل" },
      hero: {
        label: "متاح للعمل", h1a: "أكسر الأنظمة", h1b: "لأبنيها أقوى.",
        type: ["اختبار الاختراق", "أمن الويب", "أمن الشبكات", "درونات لينكس", "صيد الثغرات", "تحديات CTF", "بايثون وباش"],
        p: "مختص في الأمن السيبراني واختبار الاختراق — أجد الثغرة قبل أن يجدها غيري، ثم أريك كيف تغلقها.",
        cta1: "شاهد مهاراتي", cta2: "تواصل معي", scroll: "مرّر"
      },
      stats: [
        { n: 100, suffix: "+", label: "معمل وجهاز مكتمل" },
        { n: 30,  suffix: "+", label: "أداة أمنية متقنة" },
        { n: 15,  suffix: "+", label: "ثغرة مكتشفة ومُبلَّغة" },
        { n: 3,   suffix: "",  label: "سنوات في المجال" }
      ],
      about: {
        h: "نبذة", kicker: "٠١",
        p1: "أنا مختص في الأمن السيبراني واختبار الاختراق. أفكر كمهاجم لأدافع كمهاجم — أرسم سطح الهجوم، أربط الثغرات ببعضها، وأحوّل النظرية إلى إثبات عملي.",
        p2: "الهجوم هو معلمي: كل نظام أكسره يعلّمني كيف أبني نظامًا يصمد. وعندما لست في المعمل، أكتب أدوات وأصطاد الثغرات وأوثّق كل ما أتعلمه.",
        chips: ["الأمن الهجومي", "اختبار الويب و APIs", "اختراق الشبكات", "المعلومات المفتوحة OSINT", "كتابة التقارير"]
      },
      skills: {
        h: "المهارات", kicker: "٠٢", sub: "التخصصات التي أتدرّب عليها يوميًا.",
        items: [
          ["اختبار الاختراق", "تقييمات كاملة: استطلاع، استغلال، تصعيد صلاحيات، وتقرير نهائي.", 90],
          ["أمن تطبيقات الويب", "أخطر 10 في OWASP، الحقن، عيوب المصادقة، واختبار الـ APIs.", 85],
          ["أمن الشبكات", "الفحص والتعداد، هجمات MITM، وإساءة استخدام البروتوكولات.", 80],
          ["لينكس والسكربتات", "نظامي اليومي: كالي، تحصين الأنظمة، وأتمتة ببايثون وباش.", 88],
          ["الاستطلاع والمعلومات المفتوحة", "جمع البصمة الرقمية ورسم سطح الهجوم من مصادر مفتوحة.", 82],
          ["الذكاء الاصطناعي في الأمن", "تسريع الاستطلاع والتحليل وأتمتة الفحص باستخدام النماذج.", 70]
        ]
      },
      arsenal: { h: "الترسانة", kicker: "٠٣", sub: "أدوات أستخدمها يوميًا." },
      projects: {
        h: "المشاريع", kicker: "٠٤",
        empty: "شيء يُحضَّر في المعمل الآن.",
        emptyHint: "الأدوات والشروحات قيد الصقل — تابعني عبر الروابط بالأسفل لتكون أول من يعرف.",
        repo: "المستودع", demo: "نسخة حية"
      },
      connect: {
        h: "تواصل", kicker: "٠٥",
        p: "أي شخص يمكنه الوصول إليّ — تعاون، فرق CTF، أسئلة أو مجرد الحديث عن الأمن. اختر بابًا، كلها مفتوحة.",
        d: { instagram: "تحديثات ومحتوى يومي.", github: "الشيفرة والمشاريع المفتوحة.", telegram: "أسرع طريقة للرسائل.", discord: "مجتمع ودردشة مباشرة.", youtube: "فيديوهات وشروحات.", linkedin: "الملف المهني." },
        copy: "نسخ الدعوة", copied: "تم نسخ الدعوة!",
        note: "أرد عادةً خلال يوم واحد."
      },
      footer: { tag: "أكسر لأبني.", top: "العودة للأعلى" },
      menu: "القائمة", skip: "انتقل إلى المحتوى", loading: "جارٍ التحميل"
    }
  },
  tools: ["Kali Linux", "Burp Suite", "Nmap", "Metasploit", "Wireshark", "sqlmap", "Gobuster", "FFUF", "Hydra", "OWASP ZAP", "Nikto", "JohnTheRipper", "Aircrack-ng", "Shodan", "Python", "Bash", "Git", "Docker"]
};

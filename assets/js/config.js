/* MOHRIX — central configuration. Edit this file only; leave a url as "" to hide it. */
window.MOHRIX_CONFIG = {
  name: "MOHRIX",
  siteUrl: "https://YOUR-GITHUB-USERNAME.github.io/",
  email: "",                       // e.g. "hello@example.com" — shown only when set
  languages: { default: "en" },    // "en" or "ar"
  socials: [
    { id: "instagram", name: "Instagram", url: "https://www.instagram.com/moh.x.dev" },
    { id: "github",    name: "GitHub",    url: "" },
    { id: "telegram",  name: "Telegram",  url: "" },
    { id: "discord",   name: "Discord",   url: "" },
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
      title: "MOHRIX — Digital Identity",
      meta: "MOHRIX is a personal digital identity about technology, programming, cybersecurity learning, Linux and AI.",
      nav: { about: "About", interests: "Interests", connect: "Connect", projects: "Projects", contact: "Contact" },
      hero: { label: "DIGITAL IDENTITY", h1: "Building Beyond The Digital.",
        p: "Technology, development, cybersecurity learning and digital creativity — explored one build at a time.",
        cta1: "Explore My World", cta2: "Connect With Me", scroll: "Scroll" },
      about: { h: "About", p: "Welcome to my digital space. I'm passionate about technology, programming, cybersecurity, Linux, and exploring the possibilities of artificial intelligence. Always learning, building, and creating." },
      interests: { h: "Interests & technologies", items: [
        ["Cybersecurity", "Learning how systems are attacked, so I can learn how to defend them."],
        ["Programming", "Writing clean code and turning ideas into working software."],
        ["Linux", "Living in the terminal and understanding the system underneath."],
        ["Artificial Intelligence", "Exploring what models can do and how to build with them."],
        ["Technology", "Following new tools, hardware and ideas as they emerge."],
        ["Digital Projects", "Designing and shipping things people can use."] ] },
      social: { h: "Connect", p: "Find me where I'm active.",
        d: { instagram: "Updates and daily content.", github: "Code and open projects.", telegram: "Direct messages and channels.", discord: "Community and conversations.", youtube: "Videos and walkthroughs.", linkedin: "Professional profile." },
        open: "Opens in a new tab" },
      projects: { h: "Projects", empty: "No projects published yet.", emptyHint: "Add your first project in assets/js/config.js and it will appear here.", repo: "Repository", demo: "Live demo" },
      contact: { h: "Contact", p: "The fastest way to reach me is a message.", email: "Email" },
      footer: { tag: "Designed with purpose.", top: "Back to top" },
      menu: "Menu", skip: "Skip to content"
    },
    ar: {
      dir: "rtl", htmlLang: "ar", switchTo: "English",
      title: "MOHRIX — هوية رقمية",
      meta: "MOHRIX هوية رقمية شخصية عن التقنية والبرمجة وتعلّم الأمن السيبراني ولينكس والذكاء الاصطناعي.",
      nav: { about: "نبذة", interests: "الاهتمامات", connect: "تواصل", projects: "المشاريع", contact: "اتصال" },
      hero: { label: "هوية رقمية", h1: "نبني ما وراء الرقمي.",
        p: "التقنية والتطوير وتعلّم الأمن السيبراني والإبداع الرقمي — نستكشفها خطوة بخطوة.",
        cta1: "استكشف عالمي", cta2: "تواصل معي", scroll: "مرّر" },
      about: { h: "نبذة", p: "مرحبًا بك في مساحتي الرقمية. أنا شغوف بالتقنية والبرمجة والأمن السيبراني ولينكس واستكشاف إمكانات الذكاء الاصطناعي. أتعلّم وأبني وأبدع دائمًا." },
      interests: { h: "الاهتمامات والتقنيات", items: [
        ["الأمن السيبراني", "أتعلّم كيف تُهاجَم الأنظمة لأتعلّم كيف أحميها."],
        ["البرمجة", "كتابة شيفرة نظيفة وتحويل الأفكار إلى برامج تعمل."],
        ["لينكس", "العمل في الطرفية وفهم النظام من الداخل."],
        ["الذكاء الاصطناعي", "استكشاف قدرات النماذج وكيفية البناء بها."],
        ["التقنية", "متابعة الأدوات والأجهزة والأفكار الجديدة."],
        ["المشاريع الرقمية", "تصميم وإطلاق منتجات يستخدمها الناس."] ] },
      social: { h: "تواصل", p: "ستجدني حيث أنشط.",
        d: { instagram: "تحديثات ومحتوى يومي.", github: "الشيفرة والمشاريع المفتوحة.", telegram: "رسائل مباشرة وقنوات.", discord: "مجتمع ونقاشات.", youtube: "فيديوهات وشروحات.", linkedin: "الملف المهني." },
        open: "يفتح في تبويب جديد" },
      projects: { h: "المشاريع", empty: "لا توجد مشاريع منشورة بعد.", emptyHint: "أضف مشروعك الأول في assets/js/config.js وسيظهر هنا.", repo: "المستودع", demo: "نسخة حية" },
      contact: { h: "اتصال", p: "أسرع طريقة للوصول إليّ هي رسالة.", email: "البريد" },
      footer: { tag: "صُمّم بهدف.", top: "العودة للأعلى" },
      menu: "القائمة", skip: "انتقل إلى المحتوى"
    }
  }
};

(() => {
  const config = window.MOHRIX_CONFIG || {};
  const translations = {
    en: {
      navAbout:"About",navFocus:"Focus",navConnect:"Connect",navCta:"Let's connect",
      eyebrow:"DIGITAL IDENTITY / 001",heroLine1:"Building",heroLine2:"Beyond The",heroLine3:"Digital.",
      heroDesc:"Exploring technology, building ideas, and learning how the digital world works — one project at a time.",
      explore:"Explore my world",moreAbout:"More about me",scroll:"SCROLL TO EXPLORE",
      aboutKicker:"A LITTLE INTRODUCTION",aboutTitle:'Curiosity is<br>the <span class="accent">starting point.</span>',
      aboutText:"Welcome to my digital space. I'm passionate about technology, programming, cybersecurity learning, Linux, and exploring the possibilities of artificial intelligence. Always learning, building, and creating.",
      aboutNote:"Not here to follow the noise. Here to build with purpose.",focusKicker:"WHAT I'M INTO",
      focusTitle:'Areas of <span class="accent">curiosity.</span>',focusDesc:"The fields and tools that keep me experimenting, learning, and moving forward.",
      cyberDesc:"Understanding digital security and learning responsible security practices.",
      devDesc:"Turning ideas into useful experiences through code and experimentation.",
      linuxDesc:"Exploring open systems, command-line tools, and how things work.",
      aiDesc:"Discovering new ways to create, automate, and solve problems with AI.",
      connectKicker:"FIND ME ONLINE",connectTitle:'Let\\'s make a<br><span class="accent">connection.</span>',
      connectDesc:"Have an idea, want to collaborate, or simply want to say hello? Choose your platform and reach out.",
      openLine:"OPEN TO CONNECTIONS",contactTitle:"Good conversations start somewhere.",messageMe:"Message me",
      footerLine:"Designed with purpose. Built with curiosity."
    },
    ar: {
      navAbout:"نبذة",navFocus:"اهتماماتي",navConnect:"تواصل",navCta:"تواصل معي",
      eyebrow:"هويتي الرقمية / 001",heroLine1:"نبني",heroLine2:"ما وراء",heroLine3:"العالم الرقمي.",
      heroDesc:"أستكشف التكنولوجيا، وأطوّر الأفكار، وأتعلّم كيف يعمل العالم الرقمي — مشروعاً بعد مشروع.",
      explore:"اكتشف عالمي",moreAbout:"المزيد عني",scroll:"مرّر لاكتشاف المزيد",
      aboutKicker:"تعريف بسيط",aboutTitle:'الفضول هو<br><span class="accent">نقطة البداية.</span>',
      aboutText:"مرحباً بك في مساحتي الرقمية. أهتم بالتكنولوجيا والبرمجة وتعلّم الأمن السيبراني ولينكس واستكشاف إمكانيات الذكاء الاصطناعي. أتعلم وأبني وأبدع باستمرار.",
      aboutNote:"لست هنا لمجاراة الضجيج، بل للبناء بهدف واضح.",focusKicker:"اهتماماتي",
      focusTitle:'مجالات <span class="accent">أستكشفها.</span>',focusDesc:"مجالات وأدوات تدفعني للتجربة والتعلّم والتقدّم.",
      cyberDesc:"فهم الأمن الرقمي وتعلّم الممارسات الأمنية المسؤولة.",
      devDesc:"تحويل الأفكار إلى تجارب مفيدة عبر البرمجة والتجربة.",
      linuxDesc:"استكشاف الأنظمة المفتوحة وأدوات سطر الأوامر وكيفية عملها.",
      aiDesc:"اكتشاف طرق جديدة للإبداع والأتمتة وحل المشكلات بالذكاء الاصطناعي.",
      connectKicker:"تجدني هنا",connectTitle:'خلّينا <br><span class="accent">نتواصل.</span>',
      connectDesc:"عندك فكرة، حاب تتعاون، أو غير حاب تقول سلام؟ اختار المنصة وتواصل معايا.",
      openLine:"مفتوح للتواصل",contactTitle:"كل محادثة جميلة تبدأ بخطوة.",messageMe:"راسلني",
      footerLine:"تصميم بهدف. وبناء بدافع الفضول."
    }
  };
  const socials = [
    {key:"instagram",name:"Instagram",handle:"@moh.x.dev",icon:"◎",desc:{en:"Follow my digital journey and updates.",ar:"تابع رحلتي الرقمية وآخر التحديثات."}},
    {key:"telegram",name:"Telegram",handle:"@b_u_dj",icon:"➤",desc:{en:"Connect with me directly on Telegram.",ar:"تواصل معي مباشرة عبر تلغرام."}},
    {key:"discord",name:"Discord",handle:"MOHRIX Community",icon:"◈",desc:{en:"Join my Discord community and connect.",ar:"انضم إلى مجتمعي على ديسكورد وتواصل معي."}},
    {key:"github",name:"GitHub",handle:"github.com/mohrix",icon:"⌘",desc:{en:"Explore my projects and development work.",ar:"اكتشف مشاريعي وأعمالي البرمجية."}}
  ];
  const grid = document.getElementById("socialGrid");
  const t = (key,lang) => translations[lang][key] ?? key;
  let lang = localStorage.getItem("mohrix-language") || "en";
  function renderSocials() {
    grid.innerHTML = socials.filter(s => config[s.key]).map(s => `
      <a class="social-card reveal visible" href="${config[s.key]}" target="_blank" rel="noopener noreferrer" aria-label="${s.name} — ${s.handle}">
        <div class="social-top"><span class="social-icon" aria-hidden="true">${s.icon}</span><span class="social-arrow">↗</span></div>
        <span class="social-name">${s.name}</span><span class="social-handle">${s.handle}</span>
        <span class="social-desc">${s.desc[lang]}</span>
      </a>`).join("");
  }
  function applyLanguage(next) {
    lang = next;
    localStorage.setItem("mohrix-language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("langToggle").textContent = lang === "en" ? "عربي" : "EN";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = t(el.dataset.i18n,lang);
      if (value.includes("<")) el.innerHTML = value; else el.textContent = value;
    });
    renderSocials();
  }
  document.getElementById("langToggle").addEventListener("click",()=>applyLanguage(lang === "en" ? "ar" : "en"));
  const menu = document.querySelector(".desktop-nav"), menuBtn = document.getElementById("menuToggle");
  menuBtn.addEventListener("click",()=>{const open=menu.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(open));});
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");}));
  document.getElementById("year").textContent = new Date().getFullYear();
  const progress = document.getElementById("progress");
  window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%";},{passive:true});
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
  } else document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
  applyLanguage(lang);
})();

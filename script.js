/**
 * Lenalyn M. Dacuma | Portfolio v2.1
 * Vanilla JavaScript: Lavender/Dark theme toggle, mobile navigation,
 * scroll spy, interactive skill filters, project & Figma modals with
 * Before/After comparisons and interactive demo previews, and contact form.
 */

const THEME_STORAGE_KEY = "lena-portfolio-theme";

const SKILL_CONTEXT = {
  HTML: "Used to structure semantic web pages including Offgrid Photobooth and this portfolio website.",
  CSS: "Used to craft responsive layouts, visual styling, and interactive states in Offgrid Photobooth and portfolio builds.",
  Figma: "Used to wireframe LearnHive and design academic UI/UX projects including BULSU Site Redesign and IIDD activities.",
  "C++": "Practiced core programming logic and problem-solving; earned Sololearn Introduction to C++ certification (March 2025).",
  Kotlin: "Used in Android Studio to develop LearnHive, our offline Android learning application for kindergarten pupils.",
  SQL: "Practiced relational database queries; earned Sololearn Introduction to SQL (August 2025) and SQL Intermediate (October 2025).",
  "Arduino / ESP32": "Applied in Computer Technology hardware and electronics coursework with microcontroller prototyping.",
  Troubleshooting: "Applied practical computer hardware and software diagnostics across academic lab and technical tasks.",
  "Android Studio": "Primary IDE used to build and test our native Kotlin Android capstone application, LearnHive.",
  "Microsoft Office": "Used for documentation, academic reports, and organized record-keeping.",
  phpMyAdmin: "Used to inspect and manage local relational databases during Computer Technology coursework.",
  Communication: "Strengthened through customer service as McDonald's SPES Service Crew and group project presentations.",
  Teamwork: "Practiced collaboratively building WeatherTracker (CP4) and LearnHive (Capstone) with classmates.",
  Organization: "Applied during Municipal Agriculture Office work immersion encoding farmers' names and voucher records.",
  "Time Management": "Balanced 4th-year Computer Technology coursework, Dean's Lister academics, and SPES employment."
};

const PROJECTS = {
  learnhive: {
    kicker: "Featured Project · Capstone",
    title: "LearnHive – Customizable Android Learning Application",
    role: "UI Designer and Android Developer",
    image: "/assets/img/projects/project1.png",
    imageAlt: "Screenshots of the LearnHive Android learning application",
    description:
      "A customizable native Android offline learning application developed for kindergarten pupils at Malolos Christian School. It aims to improve engagement and foundational skills through an approachable, kid-friendly interface.",
    demoSteps: [
      {
        tab: "01 · Home & Modules",
        title: "Kid-Friendly Module Selection",
        detail:
          "Pupils open the offline home screen featuring clear, oversized learning cards designed in Figma for easy tapping.",
        screenLabel: "Screen 01 / Home",
        bars: ["accent", "sky", "default"]
      },
      {
        tab: "02 · Offline Practice",
        title: "Interactive Foundational Activities",
        detail:
          "Customizable exercises run completely offline inside the native Kotlin Android application without requiring classroom Wi-Fi.",
        screenLabel: "Screen 02 / Activity",
        bars: ["sky", "accent", "default"]
      },
      {
        tab: "03 · Feedback Loop",
        title: "Encouraging Visual Feedback",
        detail:
          "Simple, friendly response cues help kindergarten learners stay engaged while building early recognition and motor confidence.",
        screenLabel: "Screen 03 / Feedback",
        bars: ["accent", "default", "sky"]
      }
    ],
    contributions: [
      "Wireframed and designed the user interface screens in Figma tailored for young kindergarten learners.",
      "Built native Android screens and interactive learning activities in Android Studio using Kotlin.",
      "Structured customizable offline learning modules so teachers and pupils can use the app without an internet connection."
    ],
    features: [
      "Works fully offline for classroom and home accessibility",
      "Customizable learning activities focused on foundational kindergarten skills",
      "Bright, friendly visual hierarchy designed for young learners"
    ],
    learning:
      "Designing for kindergarten pupils taught me to keep navigation intuitive, buttons large and clear, and visual feedback encouraging while applying Kotlin and Android Studio in a real capstone project.",
    technologies: ["Kotlin", "Android Studio", "Figma"],
    links: [
      {
        label: "Demo Video / App Files",
        url: "https://drive.google.com/drive/folders/19wHzmo2LV6h9oRf9MYph3tMaqoU5iXZu?usp=drive_link",
        primary: true
      }
    ]
  },
  weathertracker: {
    kicker: "Featured Project · Computer Programming 4",
    title: "WeatherTracker – Weather Application",
    role: "Group Member / Web Application Developer",
    image: "/assets/img/projects/project2.png",
    imageAlt: "Screenshot of the WeatherTracker Streamlit web application",
    description:
      "A group-developed weather application created as a final project for Computer Programming 4. It provides real-time weather information, heat index and safety advice, rainfall and flood warnings, air quality information, and a five-day forecast for any city.",
    demoSteps: [
      {
        tab: "01 · City Lookup",
        title: "Real-Time City Weather Search",
        detail:
          "Users type any city name to fetch live temperature, humidity, and atmospheric readings from the OpenWeather API.",
        screenLabel: "View 01 / Search",
        bars: ["sky", "default", "accent"]
      },
      {
        tab: "02 · Safety Advisories",
        title: "Heat Index & Flood Warnings",
        detail:
          "Computed heat index alerts, rainfall/flood warnings, and air quality status appear clearly so users can plan safely.",
        screenLabel: "View 02 / Warnings",
        bars: ["accent", "sky", "default"]
      },
      {
        tab: "03 · 5-Day Chart",
        title: "Interactive Forecast Visualization",
        detail:
          "Structured pandas dataframes power a 5-day Plotly trend chart showing upcoming temperature shifts at a glance.",
        screenLabel: "View 03 / Forecast",
        bars: ["sky", "accent", "sky"]
      }
    ],
    contributions: [
      "Collaborated with groupmates to design and build the web application interface in Streamlit.",
      "Integrated weather metrics, safety advisories, and forecast outputs into a clear, readable layout.",
      "Tested city lookups and verified data display across weather conditions."
    ],
    features: [
      "Real-time weather lookup for any city",
      "Heat index calculation paired with practical safety advice",
      "Rainfall and flood warning indicators plus air quality status",
      "Interactive 5-day forecast visualization built with Plotly and pandas"
    ],
    learning:
      "Working on this group project strengthened my experience collaborating with classmates, connecting live data from the OpenWeather API, and organizing data cleanly for everyday users.",
    technologies: ["Python", "Streamlit", "OpenWeather API", "Plotly", "pandas"],
    links: [
      {
        label: "Open Live App",
        url: "https://bsu-weather-tracker-app.streamlit.app/",
        primary: true
      },
      {
        label: "View Source Code",
        url: "https://github.com/anderei1213/bsu-weather-tracker-app",
        primary: false
      }
    ]
  },
  offgrid: {
    kicker: "Featured Project · Web Development",
    title: "Offgrid – Photobooth Website",
    role: "Web Developer",
    image: "/assets/img/projects/project3.png",
    imageAlt: "Screenshot of the Offgrid photobooth website",
    description:
      "A simple photobooth website developed using HTML and CSS. It demonstrates my experience designing, coding, and publishing a functional website online.",
    demoSteps: [
      {
        tab: "01 · Landing",
        title: "Minimalist Photobooth Welcome",
        detail:
          "Opens with a crisp headline and focused call to action styled purely with semantic HTML and CSS.",
        screenLabel: "Page 01 / Intro",
        bars: ["accent", "default", "sky"]
      },
      {
        tab: "02 · Layout",
        title: "Responsive Grid & Framing",
        detail:
          "Clean spacing and centered proportions keep the photobooth interface readable across desktop and mobile viewports.",
        screenLabel: "Page 02 / Layout",
        bars: ["sky", "accent", "default"]
      },
      {
        tab: "03 · Live Site",
        title: "Published on Vercel",
        detail:
          "Deployed from repository code to a fast, shareable live URL on Vercel.",
        screenLabel: "Page 03 / Live",
        bars: ["accent", "sky", "accent"]
      }
    ],
    contributions: [
      "Structured the page layout and typography using semantic HTML and CSS.",
      "Styled the minimalist photobooth aesthetic and responsive layout.",
      "Published and verified the live deployment on Vercel."
    ],
    features: [
      "Clean, minimalist photobooth interface built with HTML and CSS",
      "Responsive layout that adapts across desktop and mobile screens",
      "Deployed and accessible online via Vercel"
    ],
    learning:
      "Building Offgrid reinforced core HTML and CSS layout fundamentals and gave me hands-on confidence taking a personal web project from code to a live published URL.",
    technologies: ["HTML", "CSS", "Vercel"],
    links: [
      {
        label: "Visit Live Website",
        url: "https://offgrid-b.vercel.app",
        primary: true
      },
      {
        label: "View Source Code",
        url: "https://github.com/lenadacuma/offgrid",
        primary: false
      }
    ]
  }
};

const DESIGNS = {
  "bulsu-redesign": {
    kicker: "Figma Design Portfolio · IIDD Activity",
    title: "BULSU Site Redesign",
    image: null,
    wireframeType: "web",
    supportsComparison: true,
    beforeSummary:
      "Before: Dense multi-link navigation and stacked text blocks made key university sections harder to scan quickly.",
    afterSummary:
      "After: Streamlined top navigation, focused hero announcement block, and balanced 3-column information cards.",
    description:
      "Redesigned the Bulacan State University website as an activity for IIDD, focusing on giving the university site a cleaner visual hierarchy and a more user-friendly browsing experience.",
    demoSteps: [
      {
        tab: "01 · Navigation",
        title: "Simplified Header Architecture",
        detail:
          "Grouped scattered links into a clean, single-row navigation bar so students find academic portals faster.",
        screenLabel: "Frame 01 / Header",
        bars: ["accent", "sky", "default"]
      },
      {
        tab: "02 · Hero Focus",
        title: "Clear Campus Hero & Primary CTA",
        detail:
          "Replaced crowded banners with a structured headline area and high-contrast announcement highlight.",
        screenLabel: "Frame 02 / Hero",
        bars: ["sky", "accent", "default"]
      },
      {
        tab: "03 · Card Grid",
        title: "Scannable Announcements & Programs",
        detail:
          "Organized university updates into consistent cards with generous whitespace and clear hierarchy.",
        screenLabel: "Frame 03 / Grid",
        bars: ["default", "sky", "accent"]
      }
    ],
    objectives: [
      "Simplify page layout so students and visitors can locate key university information faster.",
      "Create a cleaner, more cohesive visual structure with clearer spacing and typography.",
      "Improve overall readability across primary landing sections."
    ],
    contributions: [
      "Audited the existing university layout to identify cluttered navigation and dense content blocks.",
      "Designed refreshed page wireframes and UI mockups in Figma.",
      "Organized sections around clear visual hierarchy and approachable student-focused navigation."
    ],
    figmaNote: "Figma file and full prototype preview are available upon request."
  },
  "learnhive-figma": {
    kicker: "Figma Design Portfolio · Capstone Wireframe",
    title: "LearnHive",
    image: "/assets/img/projects/project1.png",
    imageAlt: "LearnHive Figma wireframe and mobile interface screens",
    wireframeType: null,
    supportsComparison: false,
    description:
      "Wireframe of our capstone project—a customizable offline Android learning application built for kindergarten pupils at Malolos Christian School.",
    demoSteps: [
      {
        tab: "01 · Wireframe",
        title: "Low-Friction Navigation Grid",
        detail:
          "Mapped large icon-led tiles in Figma so 5-year-old pupils can navigate without reading dense menus.",
        screenLabel: "Wireframe 01 / Grid",
        bars: ["accent", "sky", "default"]
      },
      {
        tab: "02 · Visual Polish",
        title: "Playful Color & Contrast System",
        detail:
          "Applied high-contrast borders and gentle pastel surfaces to keep focus on learning prompts.",
        screenLabel: "Wireframe 02 / UI",
        bars: ["sky", "accent", "default"]
      },
      {
        tab: "03 · Handoff",
        title: "Implemented in Kotlin",
        detail:
          "Translated the approved Figma screens directly into native Android layouts in Android Studio.",
        screenLabel: "Wireframe 03 / Build",
        bars: ["accent", "default", "sky"]
      }
    ],
    objectives: [
      "Design an inviting, distraction-free interface tailored for kindergarten pupils.",
      "Ensure touch targets, icons, and text hierarchy are easy for young learners to recognize.",
      "Support customizable offline learning modules cleanly within mobile screen dimensions."
    ],
    contributions: [
      "Created the mobile wireframes and visual interface flow in Figma prior to Android development.",
      "Selected friendly color contrast, playful icons, and clear card layouts for learning categories.",
      "Collaborated with teammates to translate the Figma layouts into native Kotlin screens."
    ],
    figmaNote: "Figma wireframe file is available upon request alongside the capstone demo."
  },
  "iidd-final": {
    kicker: "Figma Design Portfolio · IIDD 1 Final Project",
    title: "IIDD Final Project",
    image: null,
    wireframeType: "system",
    supportsComparison: false,
    description:
      "Designed a user interface for a computer laboratory system as my final project for IIDD 1, focusing on clarity, structured workflows, and ease of use.",
    demoSteps: [
      {
        tab: "01 · Sidebar",
        title: "Structured Lab Sidebar Navigation",
        detail:
          "Organized lab rooms, schedules, and equipment records into a persistent sidebar layout.",
        screenLabel: "UI 01 / Navigation",
        bars: ["sky", "default", "accent"]
      },
      {
        tab: "02 · Overview",
        title: "At-a-Glance Station Status",
        detail:
          "Paired summary cards with a clean status table for quick scanning during lab sessions.",
        screenLabel: "UI 02 / Status",
        bars: ["accent", "sky", "default"]
      },
      {
        tab: "03 · Records",
        title: "Consistent Form & Table Spacing",
        detail:
          "Applied repeatable alignment grids across screens to keep data entry clear and approachable.",
        screenLabel: "UI 03 / Records",
        bars: ["default", "accent", "sky"]
      }
    ],
    objectives: [
      "Design a practical interface for managing computer laboratory activities and records.",
      "Keep navigation and primary actions straightforward for student and faculty users.",
      "Apply consistent spacing, grid alignment, and component reuse across screens."
    ],
    contributions: [
      "Planned user flows and core screen layouts for the laboratory system in Figma.",
      "Designed dashboard, status, and record views using structured visual components.",
      "Refined layout consistency and readability for final course presentation."
    ],
    figmaNote: "Figma file and project screens are available upon request."
  },
  "iidd-activity": {
    kicker: "Figma Design Portfolio · IIDD 1 Activity",
    title: "IIDD Activity",
    image: null,
    wireframeType: "mobile-social",
    supportsComparison: true,
    beforeSummary:
      "Before: Tight story strip and busy action bars crowded the mobile viewport.",
    afterSummary:
      "After: Refreshed story spacing, cleaner post card framing, and a simplified bottom navigation bar.",
    description:
      "My first mobile app redesign—a fresh take on the Instagram app interface completed as an introductory UI/UX activity for IIDD 1.",
    demoSteps: [
      {
        tab: "01 · Stories",
        title: "Balanced Story Bar Spacing",
        detail:
          "Adjusted avatar spacing and header icons so the top of the screen feels open and uncluttered.",
        screenLabel: "Mobile 01 / Stories",
        bars: ["accent", "default", "sky"]
      },
      {
        tab: "02 · Feed Card",
        title: "Focused Media & Caption Area",
        detail:
          "Framed post cards with cleaner margins so photography and actions read effortlessly.",
        screenLabel: "Mobile 02 / Feed",
        bars: ["sky", "accent", "default"]
      },
      {
        tab: "03 · Bottom Bar",
        title: "Streamlined Thumb Navigation",
        detail:
          "Kept primary navigation destinations easy to reach at the bottom of the mobile frame.",
        screenLabel: "Mobile 03 / Nav",
        bars: ["default", "sky", "accent"]
      }
    ],
    objectives: [
      "Practice mobile interface anatomy, spacing, and visual balance in Figma.",
      "Reimagine familiar social feed and story interactions with a cleaner layout.",
      "Build confidence using Figma frames, alignment grids, and UI components."
    ],
    contributions: [
      "Studied existing mobile navigation patterns and feed hierarchy.",
      "Designed custom mobile screens in Figma exploring refreshed spacing and visual framing.",
      "Applied foundational UI/UX feedback from my first redesign exercise."
    ],
    figmaNote: "Figma file is available upon request."
  },
  "iidd2-activity1": {
    kicker: "Figma Design Portfolio · IIDD II Activity 1",
    title: "IIDD II Activity 1",
    image: null,
    wireframeType: "mobile-app",
    supportsComparison: true,
    beforeSummary:
      "Before: Earlier activity screens relied on repetitive stacked blocks with tighter hierarchy.",
    afterSummary:
      "After: Stronger visual hierarchy, modular content cards, and cleaner component consistency.",
    description:
      "Redesigned another application as an activity for IIDD II, building directly on the layout, component, and usability lessons learned from my first redesign.",
    demoSteps: [
      {
        tab: "01 · Hierarchy",
        title: "Clear Primary Content Card",
        detail:
          "Established one clear focal area per mobile screen instead of competing visual blocks.",
        screenLabel: "Mobile 01 / Focus",
        bars: ["sky", "accent", "default"]
      },
      {
        tab: "02 · Components",
        title: "Reusable Split Action Tiles",
        detail:
          "Created balanced two-column action modules using consistent Figma auto-layout spacing.",
        screenLabel: "Mobile 02 / Modules",
        bars: ["accent", "sky", "default"]
      },
      {
        tab: "03 · Polish",
        title: "Refined Screen Transitions",
        detail:
          "Aligned typography weights and bottom navigation polish based on IIDD I lessons.",
        screenLabel: "Mobile 03 / Polish",
        bars: ["default", "accent", "sky"]
      }
    ],
    objectives: [
      "Apply stronger visual consistency and component structure than my first redesign.",
      "Streamline content cards and screen-to-screen flow for mobile usability.",
      "Demonstrate measurable growth in layout polish and design thinking."
    ],
    contributions: [
      "Iterated on mobile interface screens in Figma with cleaner typography and alignment.",
      "Refined card spacing, button hierarchy, and screen transitions.",
      "Completed the redesign as part of IIDD II coursework."
    ],
    figmaNote: "Figma file is available upon request."
  }
};

function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (typeof text === "string") el.textContent = text;
  return el;
}

function buildWireframeMarkup(type, mode = "after") {
  const artboard = createElement("div", "wireframe-artboard");

  if (mode === "before") {
    if (type === "web") {
      artboard.classList.add("wf-before-dense");
      const denseNav = createElement("div", "wf-nav-dense");
      for (let i = 0; i < 5; i += 1) {
        denseNav.append(createElement("span"));
      }
      const stack = createElement("div", "wf-before-stack");
      for (let c = 0; c < 2; c += 1) {
        const col = createElement("div");
        for (let l = 0; l < 4; l += 1) {
          col.append(createElement("i"));
        }
        stack.append(col);
      }
      artboard.append(denseNav, stack);
    } else {
      artboard.classList.add("wf-mobile-frame");
      const phone = createElement("div", "wf-phone wf-before-dense");
      const denseBar = createElement("div", "wf-nav-dense");
      for (let i = 0; i < 4; i += 1) {
        denseBar.append(createElement("span"));
      }
      const stack = createElement("div", "wf-before-stack");
      for (let c = 0; c < 2; c += 1) {
        const col = createElement("div");
        for (let l = 0; l < 4; l += 1) {
          col.append(createElement("i"));
        }
        stack.append(col);
      }
      phone.append(denseBar, stack, createElement("div", "wf-bar"));
      artboard.append(phone);
    }
    return artboard;
  }

  if (type === "web") {
    const nav = createElement("div", "wf-nav");
    const links = createElement("span", "wf-links");
    links.append(createElement("i"), createElement("i"), createElement("i"));
    nav.append(createElement("span", "wf-logo"), links);
    const hero = createElement("div", "wf-hero");
    const wide = createElement("div", "wf-block wf-wide");
    wide.append(
      createElement("span", "wf-line lg"),
      createElement("span", "wf-line md"),
      createElement("span", "wf-pill-btn")
    );
    hero.append(wide, createElement("div", "wf-block wf-narrow"));
    const row = createElement("div", "wf-row");
    row.append(createElement("div", "wf-box"), createElement("div", "wf-box"), createElement("div", "wf-box"));
    artboard.append(nav, hero, row);
  } else if (type === "system") {
    const split = createElement("div", "wf-split");
    const sidebar = createElement("div", "wf-sidebar");
    for (let i = 0; i < 4; i += 1) {
      sidebar.append(createElement("span"));
    }
    const main = createElement("div", "wf-main");
    const row = createElement("div", "wf-row");
    row.append(createElement("div", "wf-box"), createElement("div", "wf-box wf-box-alt"));
    const table = createElement("div", "wf-table");
    for (let i = 0; i < 3; i += 1) {
      table.append(createElement("span"));
    }
    main.append(createElement("div", "wf-bar"), row, table);
    split.append(sidebar, main);
    artboard.append(split);
  } else {
    artboard.classList.add("wf-mobile-frame");
    const phone = createElement("div", "wf-phone");
    phone.append(createElement("div", "wf-bar"));
    if (type === "mobile-social") {
      const stories = createElement("div", "wf-stories");
      for (let i = 0; i < 4; i += 1) {
        stories.append(createElement("span"));
      }
      phone.append(
        stories,
        createElement("div", "wf-feed-card"),
        createElement("div", "wf-bar wf-bar-bottom")
      );
    } else {
      const row = createElement("div", "wf-row wf-row-compact");
      row.append(createElement("div", "wf-box"), createElement("div", "wf-box wf-box-alt"));
      phone.append(
        createElement("div", "wf-feed-card wf-feed-accent"),
        row,
        createElement("div", "wf-bar wf-bar-bottom")
      );
    }
    artboard.append(phone);
  }

  return artboard;
}

function buildInteractiveDemoSection(demoSteps) {
  if (!demoSteps || demoSteps.length === 0) return null;

  const box = createElement("div", "demo-preview-box");
  const head = createElement("div", "demo-preview-head");
  head.appendChild(createElement("h3", "", "Interactive Demo Preview"));

  const tabs = createElement("div", "demo-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Demo preview steps");

  const stage = createElement("div", "demo-stage");
  const mockup = createElement("div", "demo-screen-mockup");
  const topRow = createElement("div", "demo-screen-top");
  const screenLabelEl = createElement("span", "", demoSteps[0].screenLabel);
  const stepBadgeEl = createElement("span", "tabular", `1 / ${demoSteps.length}`);
  topRow.append(screenLabelEl, stepBadgeEl);

  const barsEl = createElement("div", "demo-screen-bars");
  const copyWrap = createElement("div", "demo-stage-copy");
  const stepTitleEl = createElement("h4", "", demoSteps[0].title);
  const stepDetailEl = createElement("p", "", demoSteps[0].detail);
  copyWrap.append(stepTitleEl, stepDetailEl);

  mockup.append(topRow, barsEl);
  stage.append(mockup, copyWrap);

  const renderStep = (index) => {
    const step = demoSteps[index];
    screenLabelEl.textContent = step.screenLabel;
    stepBadgeEl.textContent = `${index + 1} / ${demoSteps.length}`;
    stepTitleEl.textContent = step.title;
    stepDetailEl.textContent = step.detail;

    barsEl.innerHTML = "";
    step.bars.forEach((variant) => {
      const bar = createElement("span", variant === "default" ? "" : variant);
      barsEl.appendChild(bar);
    });

    Array.from(tabs.querySelectorAll(".demo-tab-btn")).forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  };

  demoSteps.forEach((step, idx) => {
    const tabBtn = createElement("button", "demo-tab-btn", step.tab);
    tabBtn.type = "button";
    tabBtn.setAttribute("role", "tab");
    tabBtn.addEventListener("click", () => renderStep(idx));
    tabs.appendChild(tabBtn);
  });

  renderStep(0);
  head.appendChild(tabs);
  box.append(head, stage);
  return box;
}

document.addEventListener("DOMContentLoaded", () => {
  // 0. Lavender / Dark Theme Toggle
  const themeButtons = Array.from(document.querySelectorAll("[data-theme-option]"));

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("theme-dark", isDark);

    themeButtons.forEach((btn) => {
      const active = btn.getAttribute("data-theme-option") === (isDark ? "dark" : "lavender");
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "lavender");
    } catch {
      // Ignore storage errors
    }
  };

  let initialTheme = "lavender";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "lavender") {
      initialTheme = saved;
    }
  } catch {
    initialTheme = "lavender";
  }
  applyTheme(initialTheme);

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextTheme = btn.getAttribute("data-theme-option") || "lavender";
      applyTheme(nextTheme);
    });
  });

  // 1. Image fallback handler (Zero-Broken-Image policy)
  document.querySelectorAll("img").forEach((img) => {
    const markBroken = () => img.classList.add("is-broken");
    img.addEventListener("error", markBroken);
    if (img.complete && img.naturalWidth === 0) {
      markBroken();
    }
  });

  // 2. Mobile navigation drawer
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const closeMobileNav = () => {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) {
        closeMobileNav();
      }
    });
  }

  // 3. Sticky header subtle state + floating back-to-top + scroll progress bar
  const siteHeader = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  const scrollProgress = document.getElementById("scroll-progress");

  const handleScroll = () => {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", y > 420);
    }
    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    });
  }

  // 4. Active navigation indicator (Scroll Spy)
  const observedSectionIds = ["about", "skills", "projects", "designs", "experience", "contact"];
  const observedSections = observedSectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-nav") === id;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  if ("IntersectionObserver" in window && observedSections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0.01
      }
    );

    observedSections.forEach((section) => spyObserver.observe(section));
  }

  // 5. Scroll-triggered reveal animations
  const revealItems = document.querySelectorAll(".reveal");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // 6. Interactive Skill Categories & Skill Context Inspector
  const filterButtons = Array.from(document.querySelectorAll("[data-skill-filter]"));
  const skillCards = Array.from(document.querySelectorAll("[data-skill-category]"));
  const skillChips = Array.from(document.querySelectorAll("[data-skill]"));
  const skillInspectorText = document.getElementById("skill-inspector-text");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-skill-filter");

      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-skill-category");
        const show = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !show);
        card.classList.toggle("is-highlighted", selected !== "all" && show);
      });
    });
  });

  skillChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-skill");
      skillChips.forEach((item) => item.classList.toggle("is-selected", item === chip));
      if (skillInspectorText && key && SKILL_CONTEXT[key]) {
        skillInspectorText.textContent = `${chip.textContent}: ${SKILL_CONTEXT[key]}`;
      }
    });
  });

  // 6b. Interactive Figma Design Category Filter
  const designFilterButtons = Array.from(document.querySelectorAll("[data-design-filter]"));
  const designCards = Array.from(document.querySelectorAll("[data-design-category]"));

  designFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-design-filter");
      designFilterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      designCards.forEach((card) => {
        const cat = card.getAttribute("data-design-category");
        card.classList.toggle("is-hidden", selected !== "all" && cat !== selected);
      });
    });
  });

  // 7. Accessible Project & Figma Design Modal with Previous/Next browsing
  const modalBackdrop = document.getElementById("detail-modal");
  const modalDialog = document.getElementById("modal-dialog");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalPrevBtn = document.getElementById("modal-prev");
  const modalNextBtn = document.getElementById("modal-next");
  const modalCounter = document.getElementById("modal-counter");

  const PROJECT_IDS = Object.keys(PROJECTS);
  const DESIGN_IDS = Object.keys(DESIGNS);

  let lastFocusedTrigger = null;
  let activeModalState = { type: null, id: null };

  const closeModal = () => {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    activeModalState = { type: null, id: null };

    const finishClose = () => {
      modalBackdrop.hidden = true;
      modalBody.innerHTML = "";
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
      lastFocusedTrigger = null;
    };

    if (prefersReduced) {
      finishClose();
    } else {
      window.setTimeout(finishClose, 200);
    }
  };

  const openModal = (kicker, title, bodyFragment, triggerEl, state) => {
    if (!modalBackdrop || !modalBody) return;
    if (modalBackdrop.hidden) {
      lastFocusedTrigger = triggerEl || document.activeElement;
    }
    activeModalState = state;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalBody.innerHTML = "";
    modalBody.appendChild(bodyFragment);
    modalBody.scrollTop = 0;

    if (modalCounter) {
      const list = state.type === "project" ? PROJECT_IDS : DESIGN_IDS;
      const idx = list.indexOf(state.id) + 1;
      modalCounter.textContent = `${idx} / ${list.length}`;
    }

    if (modalBackdrop.hidden) {
      modalBackdrop.hidden = false;
      document.body.classList.add("modal-open");
      requestAnimationFrame(() => {
        modalBackdrop.classList.add("is-open");
        if (modalCloseBtn) {
          modalCloseBtn.focus();
        } else if (modalDialog) {
          modalDialog.focus();
        }
      });
    }
  };

  const renderProjectModal = (projectId, triggerEl) => {
    const project = PROJECTS[projectId];
    if (!project) return;

    const fragment = document.createDocumentFragment();

    // Media frame
    const media = createElement("div", "modal-media");
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt;
    img.setAttribute("referrerpolicy", "no-referrer");
    const fallback = createElement("div", "img-fallback");
    fallback.append(
      createElement("span", "img-fallback-title", project.title),
      createElement("span", "img-fallback-sub", project.role)
    );
    img.addEventListener("error", () => img.classList.add("is-broken"));
    media.append(img, fallback);
    fragment.appendChild(media);

    // Role + Description
    const roleText = createElement("p", "project-kicker", `Role: ${project.role}`);
    const desc = createElement("p", "modal-description", project.description);
    fragment.append(roleText, desc);

    // Short Interactive Demo Preview
    const demoSection = buildInteractiveDemoSection(project.demoSteps);
    if (demoSection) {
      fragment.appendChild(demoSection);
    }

    // Two-column contributions & key features
    const twoCol = createElement("div", "modal-two-col");

    const contribBox = createElement("div", "modal-box");
    contribBox.appendChild(createElement("h3", "", "My Role & Contributions"));
    const contribList = document.createElement("ul");
    project.contributions.forEach((item) => {
      contribList.appendChild(createElement("li", "", item));
    });
    contribBox.appendChild(contribList);

    const featBox = createElement("div", "modal-box");
    featBox.appendChild(createElement("h3", "", "Key Features"));
    const featList = document.createElement("ul");
    project.features.forEach((item) => {
      featList.appendChild(createElement("li", "", item));
    });
    featBox.appendChild(featList);

    twoCol.append(contribBox, featBox);
    fragment.appendChild(twoCol);

    // Challenges & Learning Experience
    const learnSection = createElement("div", "modal-section");
    learnSection.append(
      createElement("h3", "", "Challenges & Learning Experience"),
      createElement("p", "", project.learning)
    );
    fragment.appendChild(learnSection);

    // Technologies
    const techSection = createElement("div", "modal-section");
    techSection.appendChild(createElement("h3", "", "Technologies Used"));
    const techList = createElement("ul", "modal-tech-list");
    project.technologies.forEach((tech) => {
      techList.appendChild(createElement("li", "", tech));
    });
    techSection.appendChild(techList);
    fragment.appendChild(techSection);

    // External Links
    if (project.links && project.links.length > 0) {
      const linksRow = createElement("div", "modal-links");
      project.links.forEach((link) => {
        const anchor = createElement(
          "a",
          link.primary ? "btn btn-primary" : "btn btn-ghost",
          `${link.label} ↗`
        );
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        linksRow.appendChild(anchor);
      });
      fragment.appendChild(linksRow);
    }

    openModal(project.kicker, project.title, fragment, triggerEl, {
      type: "project",
      id: projectId
    });
  };

  const renderDesignModal = (designId, triggerEl) => {
    const design = DESIGNS[designId];
    if (!design) return;

    const fragment = document.createDocumentFragment();

    const media = createElement("div", "modal-media");
    if (design.image) {
      const img = document.createElement("img");
      img.src = design.image;
      img.alt = design.imageAlt || design.title;
      img.setAttribute("referrerpolicy", "no-referrer");
      const fallback = createElement("div", "img-fallback");
      fallback.append(
        createElement("span", "img-fallback-title", design.title),
        createElement("span", "img-fallback-sub", "Figma Design")
      );
      img.addEventListener("error", () => img.classList.add("is-broken"));
      media.append(img, fallback);
    } else {
      const wfBox = createElement("div", "modal-wireframe-box");

      if (design.supportsComparison) {
        const compareBar = createElement("div", "compare-bar");
        compareBar.appendChild(createElement("span", "compare-label", "Before & After Comparison"));

        const toggleGroup = createElement("div", "compare-toggle");
        toggleGroup.setAttribute("role", "group");
        toggleGroup.setAttribute("aria-label", "Compare before and after redesign");

        const beforeBtn = createElement("button", "compare-btn", "Before");
        beforeBtn.type = "button";
        const afterBtn = createElement("button", "compare-btn is-active", "After (Redesign)");
        afterBtn.type = "button";
        toggleGroup.append(beforeBtn, afterBtn);
        compareBar.appendChild(toggleGroup);

        const artboardHost = createElement("div");
        const captionEl = createElement("p", "compare-caption", design.afterSummary);

        const setMode = (mode) => {
          const isBefore = mode === "before";
          beforeBtn.classList.toggle("is-active", isBefore);
          beforeBtn.setAttribute("aria-pressed", String(isBefore));
          afterBtn.classList.toggle("is-active", !isBefore);
          afterBtn.setAttribute("aria-pressed", String(!isBefore));

          artboardHost.innerHTML = "";
          artboardHost.appendChild(buildWireframeMarkup(design.wireframeType, mode));
          captionEl.textContent = isBefore ? design.beforeSummary : design.afterSummary;
        };

        beforeBtn.addEventListener("click", () => setMode("before"));
        afterBtn.addEventListener("click", () => setMode("after"));
        setMode("after");

        wfBox.append(compareBar, artboardHost, captionEl);
      } else {
        wfBox.appendChild(buildWireframeMarkup(design.wireframeType, "after"));
      }

      wfBox.appendChild(
        createElement(
          "p",
          "preview-placeholder-note",
          "Wireframe preview placeholder · Original Figma screens available upon request"
        )
      );
      media.appendChild(wfBox);
    }
    fragment.appendChild(media);

    fragment.appendChild(createElement("p", "modal-description", design.description));

    // Short Interactive Demo Preview
    const demoSection = buildInteractiveDemoSection(design.demoSteps);
    if (demoSection) {
      fragment.appendChild(demoSection);
    }

    const twoCol = createElement("div", "modal-two-col");

    const objBox = createElement("div", "modal-box");
    objBox.appendChild(createElement("h3", "", "Design Objectives"));
    const objList = document.createElement("ul");
    design.objectives.forEach((item) => {
      objList.appendChild(createElement("li", "", item));
    });
    objBox.appendChild(objList);

    const contribBox = createElement("div", "modal-box");
    contribBox.appendChild(createElement("h3", "", "My Design Contributions"));
    const contribList = document.createElement("ul");
    design.contributions.forEach((item) => {
      contribList.appendChild(createElement("li", "", item));
    });
    contribBox.appendChild(contribList);

    twoCol.append(objBox, contribBox);
    fragment.appendChild(twoCol);

    const footerNote = createElement("div", "modal-links");
    footerNote.appendChild(createElement("p", "modal-note", design.figmaNote));
    fragment.appendChild(footerNote);

    openModal(design.kicker, design.title, fragment, triggerEl, {
      type: "design",
      id: designId
    });
  };

  const stepModal = (direction) => {
    if (!activeModalState.type || !activeModalState.id) return;
    const list = activeModalState.type === "project" ? PROJECT_IDS : DESIGN_IDS;
    const currentIndex = list.indexOf(activeModalState.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + list.length) % list.length;
    const nextId = list[nextIndex];
    if (activeModalState.type === "project") {
      renderProjectModal(nextId, lastFocusedTrigger);
    } else {
      renderDesignModal(nextId, lastFocusedTrigger);
    }
  };

  if (modalPrevBtn) {
    modalPrevBtn.addEventListener("click", () => stepModal(-1));
  }
  if (modalNextBtn) {
    modalNextBtn.addEventListener("click", () => stepModal(1));
  }

  // Attach Project Card clicks (without redirecting away)
  document.querySelectorAll("[data-project-id]").forEach((card) => {
    const projectId = card.getAttribute("data-project-id");
    const btn = card.querySelector("[data-open-project]");

    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      renderProjectModal(projectId, btn || card);
    });
  });

  // Attach Figma Design Card clicks
  document.querySelectorAll("[data-design-id]").forEach((card) => {
    const designId = card.getAttribute("data-design-id");
    const btn = card.querySelector("[data-open-design]");

    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      renderDesignModal(designId, btn || card);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (modalBackdrop && !modalBackdrop.hidden) {
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "ArrowLeft") {
        stepModal(-1);
      } else if (event.key === "ArrowRight") {
        stepModal(1);
      }
      return;
    }

    if (event.key === "Escape" && primaryNav && primaryNav.classList.contains("is-open")) {
      closeMobileNav();
      navToggle?.focus();
    }
  });

  // 8. Toast Helper & Interactive Copy Email Button
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add("is-visible"));
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
      window.setTimeout(() => {
        if (!toastEl.classList.contains("is-visible")) {
          toastEl.hidden = true;
        }
      }, 200);
    }, 2800);
  };

  const copyEmailToClipboard = async () => {
    const email = "lenadacuma1829@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
      return true;
    } catch {
      showToast(`Email: ${email}`);
      return false;
    }
  };

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyEmailBtn && copyFeedback) {
    let feedbackTimer = null;
    copyEmailBtn.addEventListener("click", async () => {
      const ok = await copyEmailToClipboard();
      copyFeedback.textContent = ok
        ? "Copied lenadacuma1829@gmail.com to clipboard!"
        : "Email address: lenadacuma1829@gmail.com";

      if (feedbackTimer) window.clearTimeout(feedbackTimer);
      feedbackTimer = window.setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3200);
    });
  }

  const copyPortfolioLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Portfolio link copied to clipboard");
    } catch {
      showToast(`Portfolio URL: ${url}`);
    }
  };

  const shareButtons = [
    document.getElementById("share-portfolio-btn"),
    document.getElementById("footer-share-btn")
  ].filter(Boolean);

  shareButtons.forEach((btn) => {
    btn.addEventListener("click", copyPortfolioLink);
  });

  // 8b. Subtle Cursor-style pointer spotlight on project & design cards
  if (!prefersReduced) {
    document.querySelectorAll(".project, .design-card").forEach((card) => {
      let rafId = null;
      card.addEventListener("pointermove", (event) => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = Math.round(event.clientX - rect.left);
          const y = Math.round(event.clientY - rect.top);
          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);
          rafId = null;
        });
      });
    });
  }

  // 9. Quick Message Contact Form
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorMessage = document.getElementById("error-message");
  const formStatus = document.getElementById("form-status");
  const copyMessageBtn = document.getElementById("copy-message-btn");

  let lastFormattedMessage = "";

  const clearFieldError = (input, errorEl) => {
    if (!input || !errorEl) return;
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
  };

  if (nameInput) nameInput.addEventListener("input", () => clearFieldError(nameInput, errorName));
  if (emailInput) emailInput.addEventListener("input", () => clearFieldError(emailInput, errorEmail));
  if (messageInput) messageInput.addEventListener("input", () => clearFieldError(messageInput, errorMessage));

  if (contactForm && nameInput && emailInput && messageInput && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = messageInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let valid = true;

      if (!nameVal) {
        nameInput.setAttribute("aria-invalid", "true");
        if (errorName) errorName.textContent = "Please enter your name.";
        valid = false;
      }

      if (!emailVal || !emailPattern.test(emailVal)) {
        emailInput.setAttribute("aria-invalid", "true");
        if (errorEmail) errorEmail.textContent = "Please enter a valid email address.";
        valid = false;
      }

      if (!msgVal || msgVal.length < 5) {
        messageInput.setAttribute("aria-invalid", "true");
        if (errorMessage) errorMessage.textContent = "Please write a brief message.";
        valid = false;
      }

      if (!valid) {
        formStatus.hidden = true;
        return;
      }

      const subject = encodeURIComponent(`Portfolio Message from ${nameVal}`);
      const bodyText = `Hi Lenalyn,\n\n${msgVal}\n\nFrom: ${nameVal}\nReply-to: ${emailVal}`;
      lastFormattedMessage = `To: lenadacuma1829@gmail.com\nSubject: Portfolio Message from ${nameVal}\n\n${bodyText}`;

      const mailtoUrl = `mailto:lenadacuma1829@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;

      formStatus.hidden = false;
      formStatus.textContent =
        "Your email draft is ready! Your default mail app should open shortly, or you can copy your message below.";

      if (copyMessageBtn) {
        copyMessageBtn.hidden = false;
      }
    });
  }

  if (copyMessageBtn && formStatus) {
    copyMessageBtn.addEventListener("click", async () => {
      if (!lastFormattedMessage) return;
      try {
        await navigator.clipboard.writeText(lastFormattedMessage);
        formStatus.textContent =
          "Message copied to clipboard! Paste it into any email to lenadacuma1829@gmail.com.";
        showToast("Message text copied to clipboard");
      } catch {
        formStatus.textContent = "Please email lenadacuma1829@gmail.com directly with your message.";
      }
    });
  }

  // 10. Cursor-Style Quick Jump Command Palette (Ctrl+K / Cmd+K)
  const cmdBackdrop = document.getElementById("command-palette");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");
  const cmdCloseBtn = document.getElementById("cmd-close");
  const cmdOpenBtns = [
    document.getElementById("cmd-open-btn"),
    document.getElementById("footer-cmd-btn")
  ].filter(Boolean);

  const COMMANDS = [
    { label: "About Me", tag: "Section", run: () => document.getElementById("about")?.scrollIntoView() },
    { label: "Technical Skills", tag: "Section", run: () => document.getElementById("skills")?.scrollIntoView() },
    { label: "Featured Projects", tag: "Section", run: () => document.getElementById("projects")?.scrollIntoView() },
    { label: "Figma Design Portfolio", tag: "Section", run: () => document.getElementById("designs")?.scrollIntoView() },
    { label: "Experience & Certifications", tag: "Section", run: () => document.getElementById("experience")?.scrollIntoView() },
    { label: "Contact & Quick Message", tag: "Section", run: () => document.getElementById("contact")?.scrollIntoView() },
    { label: "Project: LearnHive (Android App)", tag: "Open Modal", run: () => renderProjectModal("learnhive", cmdOpenBtns[0]) },
    { label: "Project: WeatherTracker", tag: "Open Modal", run: () => renderProjectModal("weathertracker", cmdOpenBtns[0]) },
    { label: "Project: Offgrid Photobooth", tag: "Open Modal", run: () => renderProjectModal("offgrid", cmdOpenBtns[0]) },
    { label: "Figma: BULSU Site Redesign", tag: "Open Design", run: () => renderDesignModal("bulsu-redesign", cmdOpenBtns[0]) },
    { label: "Figma: LearnHive Wireframe", tag: "Open Design", run: () => renderDesignModal("learnhive-figma", cmdOpenBtns[0]) },
    { label: "Figma: IIDD Final Project", tag: "Open Design", run: () => renderDesignModal("iidd-final", cmdOpenBtns[0]) },
    { label: "Figma: IIDD Activity (Instagram Redesign)", tag: "Open Design", run: () => renderDesignModal("iidd-activity", cmdOpenBtns[0]) },
    { label: "Figma: IIDD II Activity 1", tag: "Open Design", run: () => renderDesignModal("iidd2-activity1", cmdOpenBtns[0]) },
    {
      label: "Toggle Lavender / Dark Theme",
      tag: "Action",
      run: () => {
        const next = document.documentElement.classList.contains("theme-dark") ? "lavender" : "dark";
        applyTheme(next);
        showToast(`Switched to ${next === "dark" ? "Dark" : "Lavender"} theme`);
      }
    },
    { label: "Copy Email (lenadacuma1829@gmail.com)", tag: "Action", run: copyEmailToClipboard },
    { label: "Copy Portfolio Link", tag: "Action", run: copyPortfolioLink }
  ];

  let cmdSelectedIndex = 0;
  let filteredCommands = [...COMMANDS];
  let lastCmdTrigger = null;

  const closeCommandPalette = (restoreFocus = true) => {
    if (!cmdBackdrop || cmdBackdrop.hidden) return;
    cmdBackdrop.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    const finish = () => {
      cmdBackdrop.hidden = true;
      if (restoreFocus && lastCmdTrigger && typeof lastCmdTrigger.focus === "function") {
        lastCmdTrigger.focus();
      }
      lastCmdTrigger = null;
    };
    if (prefersReduced) {
      finish();
    } else {
      window.setTimeout(finish, 180);
    }
  };

  const renderCommandList = () => {
    if (!cmdResults) return;
    cmdResults.innerHTML = "";
    if (filteredCommands.length === 0) {
      cmdResults.appendChild(createElement("li", "cmd-empty", "No matching sections, projects, or actions."));
      return;
    }

    filteredCommands.forEach((item, index) => {
      const li = document.createElement("li");
      const btn = createElement("button", `cmd-item${index === cmdSelectedIndex ? " is-selected" : ""}`);
      btn.type = "button";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(index === cmdSelectedIndex));
      btn.append(createElement("span", "", item.label), createElement("span", "cmd-item-tag", item.tag));
      btn.addEventListener("click", () => {
        closeCommandPalette(false);
        item.run();
      });
      li.appendChild(btn);
      cmdResults.appendChild(li);
    });
  };

  const openCommandPalette = (triggerEl) => {
    if (!cmdBackdrop || !cmdInput) return;
    if (modalBackdrop && !modalBackdrop.hidden) closeModal();
    lastCmdTrigger = triggerEl || document.activeElement;
    cmdInput.value = "";
    filteredCommands = [...COMMANDS];
    cmdSelectedIndex = 0;
    renderCommandList();

    cmdBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      cmdBackdrop.classList.add("is-open");
      cmdInput.focus();
    });
  };

  cmdOpenBtns.forEach((btn) => {
    btn.addEventListener("click", () => openCommandPalette(btn));
  });

  if (cmdCloseBtn) {
    cmdCloseBtn.addEventListener("click", () => closeCommandPalette(true));
  }

  if (cmdBackdrop) {
    cmdBackdrop.addEventListener("click", (event) => {
      if (event.target === cmdBackdrop) {
        closeCommandPalette(true);
      }
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCommands = q
        ? COMMANDS.filter(
            (item) => item.label.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
          )
        : [...COMMANDS];
      cmdSelectedIndex = 0;
      renderCommandList();
    });

    cmdInput.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (filteredCommands.length > 0) {
          cmdSelectedIndex = (cmdSelectedIndex + 1) % filteredCommands.length;
          renderCommandList();
        }
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (filteredCommands.length > 0) {
          cmdSelectedIndex = (cmdSelectedIndex - 1 + filteredCommands.length) % filteredCommands.length;
          renderCommandList();
        }
      } else if (event.key === "Enter") {
        event.preventDefault();
        const selected = filteredCommands[cmdSelectedIndex];
        if (selected) {
          closeCommandPalette(false);
          selected.run();
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeCommandPalette(true);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (cmdBackdrop && !cmdBackdrop.hidden) {
        closeCommandPalette();
      } else {
        openCommandPalette(document.activeElement);
      }
    }
  });

  // 11. Custom Desktop Pointer Cursor
  const cursorRing = document.getElementById("custom-cursor-ring");
  const cursorDot = document.getElementById("custom-cursor-dot");
  const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;

  if (cursorRing && cursorDot && finePointer && !prefersReduced) {
    document.body.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let currentScale = 1;
    let targetScale = 1;
    let isPressed = false;
    let isVisible = false;
    let cursorRaf = null;

    const updateCursorFrame = () => {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      const desiredScale = isPressed ? targetScale * 0.84 : targetScale;
      currentScale += (desiredScale - currentScale) * 0.24;

      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${currentScale.toFixed(3)})`;

      const settled =
        Math.abs(targetX - ringX) < 0.2 &&
        Math.abs(targetY - ringY) < 0.2 &&
        Math.abs(desiredScale - currentScale) < 0.005;

      if (settled) {
        cursorRaf = null;
      } else {
        cursorRaf = window.requestAnimationFrame(updateCursorFrame);
      }
    };

    const scheduleCursorLoop = () => {
      if (!cursorRaf) {
        cursorRaf = window.requestAnimationFrame(updateCursorFrame);
      }
    };

    document.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
          return;
        }
        targetX = event.clientX;
        targetY = event.clientY;

        if (!isVisible) {
          ringX = targetX;
          ringY = targetY;
          isVisible = true;
          cursorRing.classList.add("is-visible");
          cursorDot.classList.add("is-visible");
        }

        cursorDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) rotate(45deg)`;

        const el = event.target instanceof Element ? event.target : null;
        const onInput = Boolean(el && el.closest("input, textarea, select"));
        const onAction = Boolean(
          el && el.closest("a, button, [role='tab'], .skill-chip, .cmd-item")
        );
        const onCard = Boolean(el && el.closest(".project, .design-card, .frame"));

        cursorRing.classList.toggle("is-input", onInput);
        cursorDot.classList.toggle("is-input", onInput);
        cursorRing.classList.toggle("is-hover", onAction);
        cursorDot.classList.toggle("is-hover", onAction || onCard);
        cursorRing.classList.toggle("is-card", !onAction && onCard);

        if (onAction) {
          targetScale = 1.32;
        } else if (onCard) {
          targetScale = 1.48;
        } else {
          targetScale = 1;
        }

        scheduleCursorLoop();
      },
      { passive: true }
    );

    document.addEventListener("pointerdown", () => {
      isPressed = true;
      scheduleCursorLoop();
    });

    document.addEventListener("pointerup", () => {
      isPressed = false;
      scheduleCursorLoop();
    });

    document.documentElement.addEventListener("mouseleave", () => {
      isVisible = false;
      cursorRing.classList.remove("is-visible");
      cursorDot.classList.remove("is-visible");
    });

    window.addEventListener("blur", () => {
      isVisible = false;
      cursorRing.classList.remove("is-visible");
      cursorDot.classList.remove("is-visible");
    });
  }
});

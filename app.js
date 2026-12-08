const I18N = {
  en: {
    "nav.projects": "Projects",
    "nav.stack": "Tech Stack",
    "nav.contact": "Contact",
    "hero.eyebrow": "Sichuan, China · Open Source Developer",
    "hero.title": "Hi 👋, I'm hujiayucc",
    "hero.subtitle":
      "Full-Stack Developer building native Android apps, cross-platform Flutter tools, LSPosed modules, and on-device AI workflows.",
    "hero.website": "Personal Site",
    "hero.email": "Email",
    "focus.clientTitle": "Client & System Layer",
    "focus.clientDesc":
      "Native Android (Jetpack Compose / NDK), cross-platform Flutter (Android / Windows / Linux), and LSPosed modules using libxposed, Shizuku, and KernelSU.",
    "focus.aiTitle": "On-Device AI & Tooling",
    "focus.aiDesc":
      "Edge inference with ONNX Runtime, reverse-engineering workflows, low-token AI Agent Skills, and Model Context Protocol (MCP) plugins.",
    "focus.orgs": "Organizations",
    "projects.title": "Featured Original Projects",
    "projects.subtitle": "Selected open-source repositories built from scratch.",
    "filter.all": "All",
    "filter.app": "Apps & Modules",
    "filter.ai": "AI & Tooling",
    "filter.more": "More",
    "stack.title": "Tech Stack & Environment",
    "stack.subtitle": "Languages, frameworks, and tools used in daily development.",
    "stack.languages": "Languages",
    "stack.mobile": "Mobile & System",
    "stack.ai": "AI & Infrastructure",
    "stack.env": "Workspace",
    "contact.title": "Get in Touch",
    "contact.desc":
      "Open to discussions on Android internals, LSPosed modules, audio DSP, and AI developer tooling.",
    "footer.source": "View Source on GitHub",
  },
  zh: {
    "nav.projects": "精选项目",
    "nav.stack": "技术栈",
    "nav.contact": "联系我",
    "hero.eyebrow": "中国 · 四川 · 开源开发者",
    "hero.title": "你好 👋，我是 hujiayucc",
    "hero.subtitle":
      "全栈开发者，专注 Android 原生应用、Flutter 跨平台工具、LSPosed 模块以及端侧 AI 工具链研发。",
    "hero.website": "个人主页",
    "hero.email": "发送邮件",
    "focus.clientTitle": "客户端与系统层开发",
    "focus.clientDesc":
      "深耕 Android 原生应用（Jetpack Compose / NDK）、Flutter 三端跨平台应用（Android / Windows / Linux），以及基于 libxposed / Shizuku / KernelSU 的 LSPosed 模块。",
    "focus.aiTitle": "端侧 AI 与开发工具链",
    "focus.aiDesc":
      "探索端侧推理（ONNX Runtime）、逆向分析工程化，以及面向开发场景的低 Token AI Agent Skills 与 MCP（Model Context Protocol）插件。",
    "focus.orgs": "开源组织",
    "projects.title": "精选原创项目",
    "projects.subtitle": "从零构建的原创开源仓库（不含 Fork）。",
    "filter.all": "全部",
    "filter.app": "应用与系统模块",
    "filter.ai": "AI 工具链",
    "filter.more": "更多项目",
    "stack.title": "技术栈与开发环境",
    "stack.subtitle": "日常研发中使用的编程语言、框架与系统环境。",
    "stack.languages": "编程语言",
    "stack.mobile": "移动端与系统层",
    "stack.ai": "AI 与工程基础设施",
    "stack.env": "IDE 与操作系统",
    "contact.title": "联系方式",
    "contact.desc":
      "欢迎交流 Android 底层与逆向、LSPosed 模块、音频 DSP 以及 AI 工程工具链相关话题。",
    "footer.source": "在 GitHub 查看本站源码",
  },
};

const PROJECTS = [
  {
    name: "Fuck-AD",
    category: "app",
    url: "https://github.com/hujiayucc/Fuck-AD",
    stars: 505,
    tags: ["Kotlin", "libxposed", "LSPosed", "Shizuku"],
    desc: {
      en: "Ad-blocking Xposed module integrating libxposed, LSPosed, Shizuku, and KernelSU.",
      zh: "基于 libxposed / LSPosed / Shizuku / KernelSU 的去广告模块。",
    },
  },
  {
    name: "FretLogic",
    category: "app",
    url: "https://github.com/hujiayucc/FretLogic",
    stars: 1,
    tags: ["Kotlin", "Compose", "ONNX", "C++"],
    desc: {
      en: "Offline-first Android guitar workbench for chord fingerings, harmony analysis, transposition, on-device Audio-to-TAB, and interactive TAB editing.",
      zh: "离线优先的 Android 吉他工作台，集成和弦和声分析、移调编配、端侧 ONNX 音频转六线谱与交互式打谱。",
    },
  },
  {
    name: "XY-Crypto",
    category: "app",
    url: "https://github.com/hujiayucc/XY-Crypto",
    stars: 0,
    tags: ["Dart", "Flutter", "Android", "Desktop"],
    desc: {
      en: "Cross-platform text encoding and encryption/decryption utility for Android, Windows, and Linux.",
      zh: "XY 加密：支持 Android、Windows 与 Linux 的三端文本编码与加解密工具。",
    },
  },
  {
    name: "NoTask",
    category: "app",
    url: "https://github.com/hujiayucc/NoTask",
    stars: 22,
    tags: ["Java", "Modern Xposed API"],
    desc: {
      en: "Recent tasks manager built on Modern Xposed API 101/102 with per-app task card visibility control.",
      zh: "基于 Modern Xposed API 101/102 的最近任务管理模块，按应用精细控制任务卡片可见性。",
    },
  },
  {
    name: "LSPosed-Mod-Dev.skill",
    category: "ai",
    url: "https://github.com/hujiayucc/LSPosed-Mod-Dev.skill",
    stars: 59,
    tags: ["AI Skill", "Markdown", "libxposed"],
    desc: {
      en: "Low-token AI skill pack for LSPosed module development and Android reverse engineering with on-demand knowledge shards and templates.",
      zh: "面向 LSPosed 模块开发与 Android 逆向的低 Token AI Skill 包（启动版 + 按需知识库 + 模板 + 案例索引）。",
    },
  },
  {
    name: "guitar-tab-to-audio.skill",
    category: "ai",
    url: "https://github.com/hujiayucc/guitar-tab-to-audio.skill",
    stars: 1,
    tags: ["Python", "C++", "DSP", "MIDI"],
    desc: {
      en: "End-to-end AI skill toolkit that transcribes 5 guitar tab formats into physically modeled stereo WAV/MP3 audio and standard MIDI.",
      zh: "将 5 大类吉他曲谱图片转写并物理建模合成为立体声 WAV/MP3 与标准 MIDI 的全流程 AI Skill 工具包。",
    },
  },
  {
    name: "r2ai-mcp",
    category: "ai",
    url: "https://github.com/hujiayucc/r2ai-mcp",
    stars: 8,
    tags: ["TypeScript", "MCP", "Radare2"],
    desc: {
      en: "MCP plugin (@hujiayucc/r2ai-mcp) proxying reverse-engineering tools to the R2AIBridge API.",
      zh: "将逆向分析工具代理至 R2AIBridge API 的 MCP 插件（@hujiayucc/r2ai-mcp）。",
    },
  },
  {
    name: "R-Pointer",
    category: "more",
    url: "https://github.com/hujiayucc/R-Pointer",
    stars: 7,
    tags: ["Kotlin", "YukiHookAPI", "LSPosed"],
    desc: {
      en: "Custom mouse pointer icon module built with YukiHookAPI and LSPosed.",
      zh: "基于 YukiHookAPI / LSPosed 的自定义鼠标指针图标模块。",
    },
  },
  {
    name: "ChatNio-SDK-Java",
    category: "more",
    url: "https://github.com/hujiayucc/ChatNio-SDK-Java",
    stars: 3,
    tags: ["Java", "Maven Central"],
    desc: {
      en: "Java SDK for ChatNio supporting sync/async chat and model management, published on Maven Central.",
      zh: "ChatNio 的 Java 平台 SDK，支持同步/异步对话与模型管理，已发布至 Maven Central。",
    },
  },
];

const STAR_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25Z"/></svg>`;
const SUN_SVG = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>`;
const MOON_SVG = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>`;

let currentLang = getInitialLang();
let currentFilter = "all";

function getInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "zh" || urlLang === "en") return urlLang;
  const saved = localStorage.getItem("lang");
  return saved === "zh" ? "zh" : "en";
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const langBtn = document.getElementById("lang-toggle");
  langBtn.textContent = lang === "en" ? "中文" : "EN";
  renderProjects();
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const filtered =
    currentFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === currentFilter);

  grid.innerHTML = filtered
    .map(
      (project) => `
      <a class="card project-card" href="${project.url}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="project-top">
            <h3 class="project-name">${project.name}</h3>
            <span class="project-stars" title="GitHub Stars">${STAR_SVG}<span>${project.stars}</span></span>
          </div>
          <p class="project-desc">${project.desc[currentLang]}</p>
        </div>
        <div class="tag-list">
          ${project.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </a>`
    )
    .join("");
}

function updateThemeIcon() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.getElementById("theme-icon").innerHTML = isDark ? SUN_SVG : MOON_SVG;
}

async function hydrateLiveStars() {
  const CACHE_KEY = "hujiayucc_stars_cache";
  const CACHE_TTL = 10 * 60 * 1000;

  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    let starMap = null;

    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.ts < CACHE_TTL) starMap = cached.data;
    }

    if (!starMap) {
      const res = await fetch("https://api.github.com/users/hujiayucc/repos?per_page=100");
      if (!res.ok) return;
      const repos = await res.json();
      starMap = {};
      repos.forEach((r) => {
        starMap[r.name] = r.stargazers_count;
      });
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: starMap }));
    }

    let changed = false;
    PROJECTS.forEach((p) => {
      if (typeof starMap[p.name] === "number" && p.stars !== starMap[p.name]) {
        p.stars = starMap[p.name];
        changed = true;
      }
    });
    if (changed) renderProjects();
  } catch {
    // Keep static fallback star counts if API is unreachable or rate-limited.
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "zh" : "en");
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateThemeIcon();
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderProjects();
    });
  });

  updateThemeIcon();
  applyLanguage(currentLang);
  hydrateLiveStars();
});

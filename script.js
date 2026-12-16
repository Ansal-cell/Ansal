/* ============================================================
   每道题的独立配置：改这里就够了
   ------------------------------------------------------------
   下面 CHALLENGES 里每一个键（entry1 / web1 …）对应 index.html
   里一张卡片上的 data-id，两者必须一模一样。

   title : 弹窗标题
   tag   : 标题旁边的小标签
   env   : 【跳转环境】按钮的目标地址，留 "" 就变灰显示“暂无环境”；
           写成 null 则整行隐藏（适合没有线上环境的题目，比如逆向附件题）
   flag  : ★ 本题正确答案就写这一行，改引号里的内容 ★
   files : 题目附件（可选）。写成一个数组，每项一个下载按钮：
           [{ name: "re1_check", href: "./files/re1_check", size: "14 KB" }]
           文件放到站点的 files/ 目录下即可，href 用相对路径
   desc  : 弹窗里的题目信息，可以写任意 HTML：
           <p>段落</p>  <a href="./files/x.zip">附件下载</a>
           <img src="./img/a.png">  <pre>代码/命令</pre>
   ============================================================ */
const CHALLENGES = {
  entry1: {
    title: "入门题目 · 签到",
    tag: "入门",
    env: "./entry1.html",
    flag: "flag{entry_1_pass}",
    desc: `
      <p>提示：浏览器按 F12 看源码；</p>
    `,
  },

  web1: {
    title: "网站渗透 · SQL 注入",
    tag: "WEB",
    env: "./web1.html",
    flag: "flag{web_1_sqli}", // ★ 改这里
    desc: `
      <p>提示：万能密码注入</p>
    `,
  },

  re1: {
    title: "逆向分析 · 反编译",
    tag: "REVERSE",
    env: null,
    flag: "flag{reverse_1_ok}",
    files: [
      {
        name: "re1_check",
        href: "./files/re1_check",
      },
    ],
    desc: `
      <p>提示：用 010 Editor或其他工具 以十六进制方式打开附件</p>
    `,
  },

  crypto1: {
    title: "密码学 · Base64",
    tag: "CRYPTO",
    env: null,
    flag: "flag{crypto_1_base64}",
    files: [
      {
        name: "Crypto1.txt",
        href: "./files/Crypto1.txt",
      },
    ],
    desc: `
      <p>提示：使用base64解码</p>
    `,
  },

  misc1: {
    title: "杂项取证 · 图片隐写",
    tag: "MISC",
    env: null,
    flag: "flag{misc_1_hidden}",
    files: [
      {
        name: "misc1.png",
        href: "./files/misc1.png",
      },
    ],
    desc: `
      <p>flag 被藏在图片里，工具不限</p>
    `,
  },

  pwn1: {
    title: "入门PWN",
    tag: "PWN",
    env: null,
    flag: "flag{pwn_1_ret2text}",
    files: [
      {
        name: "pwn1",
        href: "./files/pwn1",
      },
    ],
    desc: `
      <p>程序没有开启 PIE，存在栈溢出，目标是拿到 shell</p>
    `,
  },

  mobile1: {
    title: "移动安全 · APK 分析",
    tag: "MOBILE",
    env: null,
    flag: "flag{mobile_1_apk}",
    files: [
      {
        name: "mobile1.apk",
        href: "./files/mobile1.apk",
      },
    ],
    desc: `
      <p>反编译 APK，找到校验 flag 的那段逻辑。</p>
    `,
  },

  pcap1: {
    title: "流量分析 · 抓包还原",
    tag: "MISC",
    env: null,
    flag: "flag{pcap_1_http}",
    files: [
      {
        name: "pcap1.pcap",
        href: "./files/pcap1.pcap",
      },
    ],
    desc: `
      <p>抓包文件里有一条 HTTP 请求带着flag</p>
    `,
  },
};

const LEADERBOARD = [
  {
    name: "郭宇翔",
    school: "电子科技大学",
    solved: 8,
    score: 4820,
    active: "2 小时前",
  },
  {
    name: "pwn_master",
    school: "四川大学",
    solved: 7,
    score: 4350,
    active: "今天",
  },
  {
    name: "M1sc_King",
    school: "西安电子科技大学",
    solved: 7,
    score: 4180,
    active: "今天",
  },
  {
    name: "crypto_cat",
    school: "武汉大学",
    solved: 6,
    score: 3720,
    active: "昨天",
  },
  {
    name: "web_wolf",
    school: "华中科技大学",
    solved: 6,
    score: 3560,
    active: "昨天",
  },
  {
    name: "re_newbie",
    school: "南京大学",
    solved: 5,
    score: 3050,
    active: "2 天前",
  },
  {
    name: "flag_hunter",
    school: "北京邮电大学",
    solved: 5,
    score: 2980,
    active: "2 天前",
  },
  {
    name: "stack_0ver",
    school: "同济大学",
    solved: 4,
    score: 2440,
    active: "3 天前",
  },
  {
    name: "base64_boy",
    school: "中山大学",
    solved: 4,
    score: 2310,
    active: "4 天前",
  },
  {
    name: "packet_ms",
    school: "哈尔滨工业大学",
    solved: 3,
    score: 1860,
    active: "5 天前",
  },
  {
    name: "apk_lover",
    school: "东南大学",
    solved: 3,
    score: 1740,
    active: "1 周前",
  },
  {
    name: "签到选手",
    school: "未知院校",
    solved: 1,
    score: 600,
    active: "1 周前",
  },
];

(function () {
  const globeC = document.getElementById("globe");
  const trailC = document.getElementById("trail");
  const ctx = globeC.getContext("2d");
  const pctx = trailC.getContext("2d");
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const INK = "#111312";
  let W = 0,
    H = 0,
    R = 0,
    CX = 0,
    CY = 0,
    SPREAD = 1;
  function resize() {
    const rect = globeC.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    if (!W || !H) return;
    [globeC, trailC].forEach((c) => {
      c.width = W * DPR;
      c.height = H * DPR;
    });
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    pctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    pctx.clearRect(0, 0, W, H);
    CX = W / 2;
    CY = H / 2;
    R = Math.min(H * 0.3, 230);
    SPREAD = Math.min(Math.max((W / 2 - 12) / (R * 1.6), 1), 3.4);
  }
  window.addEventListener("resize", resize);
  const CHAR_COUNT = 220;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const globe = [];
  for (let i = 0; i < CHAR_COUNT; i++) {
    const y = 1 - (i / (CHAR_COUNT - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = goldenAngle * i;
    globe.push({
      x: Math.cos(th) * rad,
      y: y,
      z: Math.sin(th) * rad,
      ch: Math.random() < 0.5 ? "0" : "1",
      size: 0.85 + Math.random() * 0.35,
    });
  }
  const PARTICLE_COUNT = 100;
  const TAIL_SAMPLES = 26;
  const TAIL_STEP = 0.03;
  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      orbit: 1.02 + Math.random() * 0.58,
      incl: Math.random() * Math.PI,
      speed: (0.25 + Math.random() * 0.45) * (Math.random() < 0.5 ? -1 : 1),
      phase: Math.random() * Math.PI * 2,
      size: 0.6 + Math.random() * 1.6,
      tw: Math.random() * Math.PI * 2,
    });
  }
  resize();
  const FOV = 2.6;
  function rotatePoint(x, y, z, ry, rx) {
    const cosY = Math.cos(ry),
      sinY = Math.sin(ry);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const cosX = Math.cos(rx),
      sinX = Math.sin(rx);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    return { x: x1, y: y2, z: z2 };
  }

  function particleAt(p, time, ry, rx) {
    const a = p.phase + time * p.speed;
    const u = Math.cos(a),
      w = Math.sin(a);
    const yL = -w * Math.sin(p.incl);
    const zL = w * Math.cos(p.incl);
    const vec = rotatePoint(u * p.orbit, yL * p.orbit, zL * p.orbit, ry, rx);
    const persp = FOV / (FOV - vec.z);
    return {
      x: CX + vec.x * R * persp * SPREAD,
      y: CY - vec.y * R * persp,
      persp: persp,
      depth: vec.z,
    };
  }
  function project(p) {
    const persp = FOV / (FOV - p.z);
    return {
      sx: CX + p.x * R * persp,
      sy: CY - p.y * R * persp,
      persp: persp,
      depth: p.z,
    };
  }
  let t = 0;
  let visible = true;
  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;
    if (!visible) {
      requestAnimationFrame(frame);
      return;
    }
    const ry = t * 0.28;
    const rx = Math.sin(t * 0.4) * 0.35;
    pctx.clearRect(0, 0, W, H);
    pctx.fillStyle = "#111312";
    pctx.lineCap = "round";
    pctx.lineJoin = "round";
    for (const p of particles) {
      const head = particleAt(p, t, ry, rx);
      const near = (head.depth + 1) / 2;
      const flicker = 0.5 + 0.25 * Math.sin(t * 2 + p.tw);
      const base = flicker * (0.35 + near * 0.65);
      const headR = Math.max(1.1, p.size * head.persp * 1.0);
      const pts = [];
      for (let i = 0; i <= TAIL_SAMPLES; i++) {
        const q = particleAt(p, t - i * TAIL_STEP, ry, rx);
        pts.push(q);
        if (i > 6 && Math.hypot(q.x - head.x, q.y - head.y) > headR * 46) break; // 控制尾长
      }
      const tail = pts[pts.length - 1];
      const grad = pctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
      grad.addColorStop(0, "rgba(17,19,18,1)");
      grad.addColorStop(0.4, "rgba(17,19,18,0.5)");
      grad.addColorStop(1, "rgba(17,19,18,0)");
      pctx.globalAlpha = base;
      pctx.strokeStyle = grad;
      pctx.lineWidth = Math.max(0.8, headR * 1.5);
      pctx.beginPath();
      pctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        pctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      const lastPt = pts[pts.length - 1];
      pctx.lineTo(lastPt.x, lastPt.y);
      pctx.stroke();
      pctx.globalAlpha = base;
      pctx.beginPath();
      pctx.arc(head.x, head.y, headR, 0, Math.PI * 2);
      pctx.fill();
    }
    pctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    const rotated = globe.map((g) => {
      const v = rotatePoint(g.x, g.y, g.z, ry, rx);
      return { g, pr: project(v) };
    });
    rotated.sort((a, b) => a.pr.depth - b.pr.depth);
    for (const { g, pr } of rotated) {
      const near = (pr.depth + 1) / 2; // 0 远 → 1 近
      const alpha = 0.22 + near * 0.78;
      const fontSize = 12 * pr.persp * g.size;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = INK;
      ctx.font = "500 " + fontSize.toFixed(1) + "px " + MONO;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(g.ch, pr.sx, pr.sy);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  const MONO =
    getComputedStyle(document.body).getPropertyValue("--mono") || "monospace";
  requestAnimationFrame(frame);
  document.getElementById("startBtn").addEventListener("click", function () {
    this.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.96)" },
        { transform: "scale(1.05)" },
      ],
      { duration: 220, easing: "ease-out" },
    );
  });
  const homeView = document.getElementById("view-home");
  const typesView = document.getElementById("view-types");
  const rankView = document.getElementById("view-rank");
  let rankReady = false;
  function route() {
    const hash = location.hash;
    const isTypes = hash === "#/types";
    const isRank = hash === "#/rank";
    homeView.hidden = isTypes || isRank;
    typesView.hidden = !isTypes;
    rankView.hidden = !isRank;
    visible = !(isTypes || isRank);
    if (!(isTypes || isRank)) resize();
    if (isRank && rankReady) renderRank();
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === hash);
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();

  const grid = document.getElementById("typesGrid");
  if (grid) {
    const cards = Array.from(grid.querySelectorAll(".type-card"));
    const empty = document.getElementById("typesEmpty");
    const search = document.getElementById("typeSearch");
    let currentType = "all";
    function apply() {
      const q = (search && search.value ? search.value : "")
        .trim()
        .toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const okType =
          currentType === "all" || card.dataset.type === currentType;
        const okQuery = !q || (card.dataset.keywords || "").indexOf(q) > -1;
        const ok = okType && okQuery;
        card.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    }
    document.querySelectorAll(".filter-row").forEach((row) => {
      row.addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        row
          .querySelectorAll(".chip")
          .forEach((c) => c.classList.toggle("is-active", c === chip));
        currentType = chip.dataset.value;
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
    apply();
    const overlay = document.getElementById("modalOverlay");
    const closeBtn = document.getElementById("modalClose");
    const titleEl = document.getElementById("modalTitle");
    const tagEl = document.getElementById("modalTag");
    const solvedEl = document.getElementById("modalSolved");
    const infoEl = document.getElementById("modalInfo");
    const envRow = document.getElementById("modalEnvRow");
    const envBtn = document.getElementById("envLinkBtn");
    const filesRow = document.getElementById("modalFilesRow");
    const filesList = document.getElementById("modalFilesList");
    const flagInput = document.getElementById("flagInput");
    const submitBtn = document.getElementById("flagSubmitBtn");
    const submitMsg = document.getElementById("submitMsg");

    let activeId = null;
    const SOLVED_KEY = "ctfgo_solved";

    function getSolved() {
      try {
        return JSON.parse(localStorage.getItem(SOLVED_KEY) || "[]");
      } catch (e) {
        return [];
      }
    }
    function paintSolved() {
      const list = getSolved();
      document.querySelectorAll(".type-card").forEach(function (card) {
        card.classList.toggle("is-solved", list.indexOf(card.dataset.id) > -1);
      });
    }
    function markSolved(id) {
      const list = getSolved();
      if (list.indexOf(id) === -1) {
        list.push(id);
        try {
          localStorage.setItem(SOLVED_KEY, JSON.stringify(list));
        } catch (e) {}
      }
      paintSolved();
    }
    paintSolved();

    function openModal(card) {
      const id = card.dataset.id;
      const ch = CHALLENGES[id] || {};
      activeId = id;

      titleEl.textContent = ch.title || card.dataset.title || "题目";
      const tagText = ch.tag || card.dataset.type || "";
      tagEl.textContent = tagText;
      tagEl.hidden = !tagText;

      infoEl.innerHTML = ch.desc || "<p>暂无题目信息。</p>";
      solvedEl.hidden = getSolved().indexOf(id) === -1;

      if (ch.env === null) {
        envRow.hidden = true;
      } else {
        envRow.hidden = false;
        const env = ch.env || card.dataset.envLink || "";
        if (env && env !== "#") {
          envBtn.href = env;
          envBtn.classList.remove("is-disabled");
          envBtn.textContent = "跳转环境";
        } else {
          envBtn.href = "javascript:void(0);";
          envBtn.classList.add("is-disabled");
          envBtn.textContent = "暂无环境";
        }
      }

      filesList.innerHTML = "";
      const files = Array.isArray(ch.files) ? ch.files : [];
      filesRow.hidden = files.length === 0;
      files.forEach(function (f) {
        const a = document.createElement("a");
        a.className = "file-btn";
        a.href = f.href || "#";
        a.setAttribute("download", f.fileName || f.name || "");
        a.title = "点击下载附件";
        a.innerHTML =
          '<svg class="file-btn__icon" viewBox="0 0 24 24" fill="none" ' +
          'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
          'stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M12 4v11"></path>' +
          '<path d="M7.5 10.5 12 15l4.5-4.5"></path>' +
          '<path d="M5 19h14"></path></svg>';
        const name = document.createElement("span");
        name.className = "file-btn__name";
        name.textContent = f.name || "附件";
        a.appendChild(name);
        if (f.size) {
          const size = document.createElement("span");
          size.className = "file-btn__size";
          size.textContent = f.size;
          a.appendChild(size);
        }
        filesList.appendChild(a);
      });

      flagInput.value = "";
      submitMsg.textContent = "";
      submitMsg.className = "submit-msg";

      overlay.hidden = false;
      document.body.classList.add("modal-open");
      setTimeout(function () {
        flagInput.focus();
      }, 30);
    }

    function closeModal() {
      overlay.hidden = true;
      document.body.classList.remove("modal-open");
      activeId = null;
    }

    grid.addEventListener("click", function (e) {
      const card = e.target.closest(".type-card");
      if (!card) return;
      e.preventDefault();
      openModal(card);
    });

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !overlay.hidden) closeModal();
      if (e.key === "Escape" && !loginOverlay.hidden) closeLogin();
    });

    function checkFlag() {
      const val = flagInput.value.trim();
      const ch = CHALLENGES[activeId] || {};
      submitMsg.className = "submit-msg";

      if (!val) {
        submitMsg.textContent = "请输入 flag";
        submitMsg.classList.add("is-error");
        return;
      }
      if (!ch.flag) {
        submitMsg.textContent =
          "这道题还没配置答案，去 script.js 顶部 CHALLENGES 里补上 flag";
        submitMsg.classList.add("is-error");
        return;
      }

      const ok =
        val === ch.flag || val.toLowerCase() === String(ch.flag).toLowerCase();

      if (ok) {
        submitMsg.textContent = "✓ 答案正确";
        submitMsg.classList.add("is-ok");
        markSolved(activeId);
        solvedEl.hidden = false;
        if (rankReady) renderRank();
      } else {
        submitMsg.textContent = "✗ 答案错误";
        submitMsg.classList.add("is-error");
      }
    }

    submitBtn.addEventListener("click", checkFlag);
    flagInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        checkFlag();
      }
    });
  }

  const SESSION_KEY = "ctfgo_session";
  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch (e) {
      return null;
    }
  }
  function setSession(user) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } catch (e) {}
  }
  function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }
  function readSolved() {
    try {
      return JSON.parse(localStorage.getItem("ctfgo_solved") || "[]");
    } catch (e) {
      return [];
    }
  }

  const loginOverlay = document.getElementById("loginOverlay");
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const loginClose = document.getElementById("loginClose");
  const loginTitle = document.getElementById("loginTitle");
  const loginUser = document.getElementById("loginUser");
  const loginPass = document.getElementById("loginPass");
  const loginMsg = document.getElementById("loginMsg");
  const loginSubmit = document.getElementById("loginSubmit");
  const loginTabs = Array.from(document.querySelectorAll(".login-tab"));
  let loginMode = "login";

  function updateAuthUI() {
    const s = getSession();
    if (s && s.name) {
      loginBtn.textContent = s.name;
      loginBtn.classList.add("is-user");
      logoutBtn.hidden = false;
    } else {
      loginBtn.textContent = "登录";
      loginBtn.classList.remove("is-user");
      logoutBtn.hidden = true;
    }
  }
  function clearLoginMsg() {
    loginMsg.textContent = "";
    loginMsg.className = "submit-msg";
  }
  function openLogin() {
    loginMode = "login";
    loginTabs.forEach(function (t) {
      t.classList.toggle("is-active", t.dataset.mode === "login");
    });
    loginTitle.textContent = "登录 practiceCTF";
    loginSubmit.textContent = "登录";
    loginPass.setAttribute("autocomplete", "current-password");
    loginUser.value = "";
    loginPass.value = "";
    clearLoginMsg();
    loginOverlay.hidden = false;
    document.body.classList.add("modal-open");
    setTimeout(function () {
      loginUser.focus();
    }, 30);
  }
  function closeLogin() {
    loginOverlay.hidden = true;
    document.body.classList.remove("modal-open");
  }
  function doLogin() {
    const name = loginUser.value.trim();
    const pass = loginPass.value.trim();
    clearLoginMsg();
    if (!name) {
      loginMsg.textContent = "请输入用户名";
      loginMsg.classList.add("is-error");
      return;
    }
    if (pass.length < 4) {
      loginMsg.textContent = "密码至少 4 位";
      loginMsg.classList.add("is-error");
      return;
    }
    setSession({ name: name, loginAt: Date.now() });
    closeLogin();
    updateAuthUI();
    renderRank();
  }

  loginTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      loginMode = this.dataset.mode;
      loginTabs.forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
      });
      const reg = loginMode === "register";
      loginTitle.textContent = reg ? "注册 practiceCTF" : "登录 practiceCTF";
      loginSubmit.textContent = reg ? "注册并登录" : "登录";
      loginPass.setAttribute(
        "autocomplete",
        reg ? "new-password" : "current-password",
      );
      clearLoginMsg();
    });
  });
  loginBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (getSession()) return;
    openLogin();
  });
  logoutBtn.addEventListener("click", function (e) {
    e.preventDefault();
    clearSession();
    updateAuthUI();
    renderRank();
  });
  loginClose.addEventListener("click", closeLogin);
  loginOverlay.addEventListener("click", function (e) {
    if (e.target === loginOverlay) closeLogin();
  });
  loginSubmit.addEventListener("click", doLogin);
  [loginUser, loginPass].forEach(function (el) {
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        doLogin();
      }
    });
  });

  const rankPodium = document.getElementById("rankPodium");
  const rankBody = document.getElementById("rankBody");
  const rankSummary = document.getElementById("rankSummary");
  const homeRank = document.getElementById("homeRank");

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function avatarColor(i) {
    const palette = [
      "#2563eb",
      "#7c3aed",
      "#0891b2",
      "#059669",
      "#d97706",
      "#db2777",
      "#4f46e5",
      "#0d9488",
    ];
    return palette[i % palette.length];
  }

  function renderHomeRank() {
    if (!homeRank) return;
    const top = LEADERBOARD.slice()
      .sort(function (a, b) {
        return b.score - a.score;
      })
      .slice(0, 3);
    homeRank.innerHTML = top
      .map(function (r, i) {
        return (
          '<a class="hr-card" href="#/rank">' +
          '<span class="hr-pos">#' +
          (i + 1) +
          "</span>" +
          '<span class="hr-name">' +
          escapeHtml(r.name) +
          "</span>" +
          '<span class="hr-score">' +
          r.score +
          " 分</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function renderRank() {
    if (!rankBody || !rankPodium) return;
    const s = getSession();
    const solved = readSolved();
    const rows = LEADERBOARD.map(function (u) {
      return Object.assign({}, u, { me: false });
    });
    if (s && s.name) {
      rows.push({
        name: s.name,
        school: "我的账号",
        solved: solved.length,
        score: solved.length * 600,
        active: "刚刚",
        me: true,
      });
    }
    rows.sort(function (a, b) {
      return b.score - a.score || b.solved - a.solved;
    });
    rows.forEach(function (r, i) {
      r.rank = i + 1;
    });

    // 概要提示
    if (s && s.name) {
      const me = rows.find(function (r) {
        return r.me;
      });
      rankSummary.className = "rank-summary is-active";
      rankSummary.innerHTML =
        "当前登录：<b>" +
        escapeHtml(me.name) +
        "</b> · 解出 <b>" +
        me.solved +
        "</b> 题 · 积分 <b>" +
        me.score +
        "</b> · 排名 <b>#" +
        me.rank +
        "</b>";
    } else {
      rankSummary.className = "rank-summary";
      rankSummary.textContent = "尚未登录 · 登录后你的成绩会出现在排行榜中";
    }

    // 领奖台：2 → 1 → 3
    const top = rows.slice(0, 3);
    const order = [1, 0, 2];
    rankPodium.innerHTML = order
      .map(function (idx) {
        const r = top[idx];
        if (!r) return "";
        const labels = ["TOP 1", "TOP 2", "TOP 3"];
        return (
          '<div class="podium-item place-' +
          (idx + 1) +
          (r.me ? " is-me" : "") +
          '">' +
          '<div class="podium-avatar" style="background:' +
          avatarColor(idx) +
          '">' +
          escapeHtml(r.name.slice(0, 1).toUpperCase()) +
          "</div>" +
          '<div class="podium-name">' +
          escapeHtml(r.name) +
          "</div>" +
          '<div class="podium-score">' +
          labels[idx] +
          " · " +
          r.score +
          " 分</div>" +
          '<div class="podium-bar"><span>' +
          (idx + 1) +
          "</span></div>" +
          "</div>"
        );
      })
      .join("");

    rankBody.innerHTML = rows
      .map(function (r) {
        return (
          "<tr" +
          (r.me ? ' class="is-me"' : "") +
          ">" +
          '<td class="col-rank"><span class="rank-num rank-num-' +
          r.rank +
          '">' +
          r.rank +
          "</span></td>" +
          '<td><div class="rank-user">' +
          '<span class="rank-avatar" style="background:' +
          avatarColor(r.rank - 1) +
          '">' +
          escapeHtml(r.name.slice(0, 1).toUpperCase()) +
          "</span>" +
          "<span>" +
          escapeHtml(r.name) +
          (r.me ? " <em>你</em>" : "") +
          "</span></div></td>" +
          '<td class="rank-school">' +
          escapeHtml(r.school) +
          "</td>" +
          '<td class="num">' +
          r.solved +
          "</td>" +
          '<td class="num rank-score">' +
          r.score +
          "</td>" +
          '<td class="rank-active">' +
          escapeHtml(r.active) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  rankReady = true;
  updateAuthUI();
  renderHomeRank();
  renderRank();
})();

/* =========================================================
   PYAAR KI PARIKSHA — shared JS v2
   helpers · cursor fx · mascot · nav/footer · auth modal
   ========================================================= */
(function () {
  const P = (window.PKP = window.PKP || {});

  /* =====================================================
     ⚙️ META PIXEL — sirf yahan apni Pixel ID daalo
     (Events Manager → Data sources → apna Pixel → ID)
     Khaali rahegi toh pixel band rahega.
     ===================================================== */
  P.PIXEL_ID = "";

  (function loadPixel() {
    if (!P.PIXEL_ID) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", P.PIXEL_ID);
    fbq("track", "PageView");
  })();
  // Pixel event bhejne ka ek tareeka (eventID = server wale event se duplicate hatane ke liye)
  P.track = (name, params, eventID) => {
    try { if (window.fbq && P.PIXEL_ID) fbq("track", name, params || {}, eventID ? { eventID } : undefined); } catch (e) {}
  };
  P.trackOnce = (key, name, params) => { try { if (sessionStorage.getItem("pk_t_" + key)) return; sessionStorage.setItem("pk_t_" + key, 1); } catch (e) {} P.track(name, params); };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- helpers ---------------- */
  P.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  P.$ = (s, r) => (r || document).querySelector(s);
  P.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  P.pick = (a) => a[(Math.random() * a.length) | 0];
  P.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  P.wait = (ms) => new Promise((r) => setTimeout(r, ms));
  P.store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  P.api = async (path, body) => {
    const opt = { credentials: "same-origin" };
    if (body) { opt.method = "POST"; opt.headers = { "Content-Type": "application/json" }; opt.body = JSON.stringify(body); }
    const res = await fetch("/api/" + path, opt);
    let data = {};
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) { const err = new Error(data.error || "Kuch gadbad ho gayi, dobara try karo"); err.status = res.status; err.data = data; throw err; }
    return data;
  };
  let tT;
  P.toast = (msg) => {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(tT); tT = setTimeout(() => t.classList.remove("show"), 2800);
  };
  P.copy = async (text) => {
    try { await navigator.clipboard.writeText(text); P.toast("Copy ho gaya ✅"); }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); P.toast("Copy ho gaya ✅"); } catch (e2) { P.toast("Link ko haath se copy kar lo"); }
      ta.remove();
    }
  };
  P.whatsapp = (text) => window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
  P.vibrate = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  P.money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
  P.date = (s) => { try { return new Date(s).toLocaleDateString("en-IN", { day: "numeric", month: "short" }); } catch (e) { return ""; } };

  /* ---------------- sounds (no files) ---------------- */
  let ac;
  P.sound = (type) => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      if (type === "good") { o.type = "triangle"; o.frequency.setValueAtTime(660, t); o.frequency.setValueAtTime(880, t + 0.08); o.frequency.setValueAtTime(1320, t + 0.16); }
      else if (type === "bad") { o.type = "square"; o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(120, t + 0.25); }
      else if (type === "win") { o.type = "triangle"; [523, 659, 784, 1047].forEach((f, i) => o.frequency.setValueAtTime(f, t + i * 0.1)); }
      else { o.type = "sine"; o.frequency.setValueAtTime(700, t); o.frequency.exponentialRampToValueAtTime(1000, t + 0.06); }
      g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (type === "win" ? 0.5 : 0.3));
      o.start(t); o.stop(t + 0.55);
    } catch (e) {}
  };

  /* ---------------- confetti ---------------- */
  P.confetti = (o) => {
    if (reduce) return;
    o = o || {};
    let c = document.getElementById("fx");
    if (!c) { c = document.createElement("canvas"); c.id = "fx"; document.body.appendChild(c); }
    const x = c.getContext("2d"), d = Math.min(devicePixelRatio || 1, 2);
    c.width = innerWidth * d; c.height = innerHeight * d; x.setTransform(d, 0, 0, d, 0, 0);
    const col = ["#ff3c8e", "#7ee04a", "#111111", "#ff7fb4", "#5ccb26"];
    const ox = o.x != null ? o.x : innerWidth / 2, oy = o.y != null ? o.y : innerHeight * 0.35;
    const ps = Array.from({ length: o.count || 140 }, () => {
      const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 10;
      return { x: ox, y: oy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.35, w: 7 + Math.random() * 7, c: col[(Math.random() * col.length) | 0], h: o.hearts && Math.random() < 0.5, l: 0 };
    });
    let f = 0;
    (function tick() {
      x.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of ps) {
        p.l++; p.vy += 0.3; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.max(0, 1 - p.l / 170); x.fillStyle = p.c;
        if (p.h) { x.font = "18px serif"; x.fillText("💗", -9, 9); } else x.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2);
        x.restore();
      }
      if (++f < 190) requestAnimationFrame(tick); else x.clearRect(0, 0, innerWidth, innerHeight);
    })();
  };

  /* ---------------- emoji sparks ---------------- */
  P.sparks = (x, y, set, n) => {
    if (reduce) return;
    set = set || ["💗", "✨", "💚", "💖"]; n = n || 7;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span"); s.className = "spark"; s.textContent = P.pick(set);
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.5, dist = 40 + Math.random() * 40;
      s.style.left = x + "px"; s.style.top = y + "px";
      s.style.setProperty("--dx", Math.cos(a) * dist + "px"); s.style.setProperty("--dy", Math.sin(a) * dist + "px");
      document.body.appendChild(s); setTimeout(() => s.remove(), 850);
    }
  };

  /* ---------------- MASCOT: Professor Dil ---------------- */
  const HEART = "M100 182 C46 146 10 112 14 74 C18 40 50 22 76 30 C88 34 96 42 100 52 C104 42 112 34 124 30 C150 22 182 40 186 74 C190 112 154 146 100 182 Z";
  const smallHeart = (cx, cy, s) => `<path d="M${cx} ${cy + 7 * s} C${cx - 12 * s} ${cy - 1 * s} ${cx - 9 * s} ${cy - 11 * s} ${cx} ${cy - 5 * s} C${cx + 9 * s} ${cy - 11 * s} ${cx + 12 * s} ${cy - 1 * s} ${cx} ${cy + 7 * s}Z" fill="#ff3c8e" stroke="#111" stroke-width="2.5"/>`;
  P.mascotSVG = (o) => {
    o = o || {};
    return `<svg viewBox="-12 -4 224 212" aria-hidden="true">
      <defs>
        <radialGradient id="pkH" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#ff9cc6"/><stop offset=".5" stop-color="#ff4f97"/><stop offset="1" stop-color="#e5236f"/></radialGradient>
        <radialGradient id="pkHs" cx="75%" cy="85%" r="60%"><stop offset="0" stop-color="#9e0b47" stop-opacity=".35"/><stop offset="1" stop-color="#9e0b47" stop-opacity="0"/></radialGradient>
        <radialGradient id="pkW" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ece6ea"/></radialGradient>
      </defs>
      <ellipse cx="100" cy="200" rx="56" ry="7" fill="#111" opacity=".14" filter="blur(2px)"/>
      <g class="body">
        <path d="M24 104 q-18 6 -16 26" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>
        <circle cx="8" cy="132" r="7" fill="#ff7fb4" stroke="#111" stroke-width="3"/>
        <g class="${o.wave ? "wave" : ""}"><path d="M176 104 q18 -4 20 -26" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/><circle cx="196" cy="74" r="7" fill="#ff7fb4" stroke="#111" stroke-width="3"/></g>
        <path d="${HEART}" fill="url(#pkH)" stroke="#2b0d1c" stroke-width="4" stroke-linejoin="round"/>
        <path d="${HEART}" fill="url(#pkHs)"/>
        <ellipse cx="56" cy="56" rx="16" ry="9" fill="#fff" opacity=".55" transform="rotate(-35 56 56)"/>
        <ellipse cx="50" cy="120" rx="11" ry="6.5" fill="#ffb3d1"/><ellipse cx="150" cy="120" rx="11" ry="6.5" fill="#ffb3d1"/>
        <g class="brow"><path d="M52 62 L88 72" stroke="#111" stroke-width="6" stroke-linecap="round"/><path d="M148 62 L112 72" stroke="#111" stroke-width="6" stroke-linecap="round"/></g>
        <circle cx="72" cy="92" r="22" fill="url(#pkW)" stroke="#2b0d1c" stroke-width="4.5"/>
        <circle cx="128" cy="92" r="22" fill="url(#pkW)" stroke="#2b0d1c" stroke-width="4.5"/>
        <path d="M94 89 Q100 83 106 89" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>
        <g class="eyes">
          <g class="lid"><circle cx="72" cy="94" r="8.5" fill="#111"/><circle cx="75" cy="91" r="2.8" fill="#fff"/></g>
          <g class="lid"><circle cx="128" cy="94" r="8.5" fill="#111"/><circle cx="131" cy="91" r="2.8" fill="#fff"/></g>
        </g>
        <g class="hearts-eyes">${smallHeart(72, 93, 1.25)}${smallHeart(128, 93, 1.25)}</g>
        <path class="m m-idle" d="M86 130 Q100 142 114 130" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>
        <g class="m m-happy"><path d="M80 124 Q100 156 120 124 Z" fill="#111" stroke="#111" stroke-width="3" stroke-linejoin="round"/><path d="M90 139 Q100 150 110 139 Q100 133 90 139Z" fill="#ff7fb4"/></g>
        <path class="m m-sad" d="M84 142 Q100 126 116 142" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>
        <ellipse class="m m-wow" cx="100" cy="135" rx="9" ry="11" fill="#111"/>
        <path class="sweat" d="M162 60 q8 12 0 17 q-8 -5 0 -17z" fill="#8fd6ff" stroke="#111" stroke-width="2.5"/>
        <g transform="rotate(-8 100 30)">
          <path d="M70 34 L70 48 Q100 60 130 48 L130 34 Z" fill="#111"/>
          <path d="M52 30 L100 10 L148 30 L100 50 Z" fill="#111" stroke="#111" stroke-width="3" stroke-linejoin="round"/>
          <path d="M100 30 L142 36 L144 60" fill="none" stroke="#7ee04a" stroke-width="4" stroke-linecap="round"/>
          <rect x="138" y="58" width="12" height="14" rx="3" fill="#7ee04a" stroke="#111" stroke-width="2.5"/>
          <circle cx="100" cy="30" r="5" fill="#7ee04a" stroke="#111" stroke-width="2"/>
        </g>
        <g class="hands"><ellipse cx="72" cy="94" rx="27" ry="20" fill="#ff7fb4" stroke="#111" stroke-width="4"/><ellipse cx="128" cy="94" rx="27" ry="20" fill="#ff7fb4" stroke="#111" stroke-width="4"/></g>
      </g>
    </svg>`;
  };
  const allMascots = [];
  P.mascot = (host, o) => {
    o = o || {};
    const el = document.createElement("div");
    el.className = "mascot"; el.dataset.s = "idle";
    el.innerHTML = P.mascotSVG(o);
    host.appendChild(el);
    let back, bubT;
    const api = {
      el, track: o.track !== false,
      set(s, ms) {
        clearTimeout(back);
        el.dataset.s = "idle"; void el.offsetWidth; el.dataset.s = s;
        if (ms) back = setTimeout(() => (el.dataset.s = "idle"), ms);
      },
      say(text, cls, ms) {
        const old = el.querySelector(".bubble"); if (old) old.remove();
        if (!text) return;
        const b = document.createElement("div"); b.className = "bubble " + (cls || "");
        b.textContent = text;
        const pos = o.bubble || { left: "62%", bottom: "92%" };
        Object.assign(b.style, pos);
        el.appendChild(b);
        clearTimeout(bubT); if (ms !== 0) bubT = setTimeout(() => b.remove(), ms || 2600);
      },
      look(mx, my) {
        if (!api.track) return;
        const r = el.getBoundingClientRect(); if (!r.width) return;
        const cx = r.left + r.width / 2, cy = r.top + r.height * 0.45;
        const a = Math.atan2(my - cy, mx - cx), d = Math.min(1, Math.hypot(mx - cx, my - cy) / 300);
        const e = el.querySelector(".eyes"); if (e) e.style.transform = `translate(${Math.cos(a) * 7 * d}px,${Math.sin(a) * 6 * d}px)`;
      }
    };
    el.addEventListener("click", () => { api.set("love", 1400); P.sound("pop"); const r = el.getBoundingClientRect(); P.sparks(r.left + r.width / 2, r.top + r.height / 3, ["💗", "💖", "😍"], 8); });
    allMascots.push(api);
    return api;
  };

  /* ---------------- CURSOR + global pointer fx ---------------- */
  let mx = innerWidth / 2, my = innerHeight / 2;
  function initCursor() {
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; allMascots.forEach((m) => m.look(mx, my)); }, { passive: true });
    if (!fine || reduce) return;
    const dot = document.createElement("div"); dot.id = "cur-dot";
    const ring = document.createElement("div"); ring.id = "cur-ring";
    document.body.append(dot, ring); document.body.classList.add("cur-on");
    let rx = mx, ry = my, lx = 0, ly = 0, lastTrail = 0;
    const trails = ["💗", "✨", "💚", "💖", "·"];
    addEventListener("mousemove", (e) => {
      dot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      const now = performance.now();
      if (Math.hypot(e.clientX - lx, e.clientY - ly) > 46 && now - lastTrail > 70 && !document.body.classList.contains("no-trail")) {
        lx = e.clientX; ly = e.clientY; lastTrail = now;
        const t = document.createElement("span"); t.className = "trail"; t.textContent = P.pick(trails);
        t.style.left = e.clientX + "px"; t.style.top = e.clientY + "px"; t.style.fontSize = 10 + Math.random() * 8 + "px";
        document.body.appendChild(t); setTimeout(() => t.remove(), 1000);
      }
    }, { passive: true });
    (function loop() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", (e) => {
      const t = e.target;
      const txt = t.closest && t.closest("input,textarea,select,[contenteditable]");
      const hov = t.closest && t.closest("a,button,.chip,[data-hover],label,.opt,.qcard,summary");
      ring.classList.toggle("txt", !!txt);
      ring.classList.toggle("hov", !!hov && !txt);
      const lbl = hov && hov.getAttribute("data-cursor");
      ring.classList.toggle("lbl", !!lbl); ring.textContent = lbl || "";
    });
    addEventListener("mousedown", () => ring.classList.add("down"));
    addEventListener("mouseup", () => ring.classList.remove("down"));
    document.addEventListener("mouseleave", () => { dot.style.opacity = 0; ring.style.opacity = 0; });
    document.addEventListener("mouseenter", () => { dot.style.opacity = ""; ring.style.opacity = ""; });
  }
  function initClicks() {
    if (reduce) return;
    addEventListener("click", (e) => {
      if (e.target.closest("input,textarea,select")) return;
      P.sparks(e.clientX, e.clientY, null, 6);
    });
  }

  /* ---------------- magnetic / tilt / parallax / reveal ---------------- */
  P.bindFx = (root) => {
    root = root || document;
    if (fine && !reduce) {
      P.$$("[data-magnet]", root).forEach((el) => {
        if (el._mg) return; el._mg = 1;
        const s = +el.dataset.magnet || 0.3;
        el.addEventListener("mousemove", (e) => { const r = el.getBoundingClientRect(); el.style.translate = `${(e.clientX - r.left - r.width / 2) * s}px ${(e.clientY - r.top - r.height / 2) * s}px`; });
        el.addEventListener("mouseleave", () => (el.style.translate = "0 0"));
        el.style.transition = (el.style.transition ? el.style.transition + "," : "") + "translate .25s cubic-bezier(.34,1.56,.64,1)";
      });
      P.$$("[data-tilt]", root).forEach((el) => {
        if (el._tl) return; el._tl = 1;
        const m = +el.dataset.tilt || 10;
        el.classList.add("tilt");
        el.addEventListener("mousemove", (e) => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.transform = `perspective(900px) rotateY(${x * m}deg) rotateX(${-y * m}deg)`; });
        el.addEventListener("mouseleave", () => (el.style.transform = ""));
      });
    }
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.14 });
    P.$$("[data-reveal]", root).forEach((el, i) => { if (!el.style.transitionDelay && el.dataset.delay) el.style.transitionDelay = el.dataset.delay + "ms"; io.observe(el); });
  };
  function initParallax() {
    if (!fine || reduce) return;
    const layers = P.$$("[data-depth]");
    if (!layers.length) return;
    addEventListener("mousemove", () => {
      const x = mx / innerWidth - 0.5, y = my / innerHeight - 0.5;
      layers.forEach((l) => { const d = +l.dataset.depth; l.style.translate = `${-x * d}px ${-y * d}px`; });
    }, { passive: true });
  }

  /* ---------------- NAV + FOOTER ---------------- */
  P.user = () => P.store.get("pkp_user", null);
  P.nav = (opts) => {
    opts = opts || {};
    const u = P.user();
    const h = document.createElement("header");
    h.className = "nav";
    h.innerHTML = `<div class="container in">
      <a class="logo" href="/" data-cursor="🏠"><span class="lm">${P.mascotSVG()}</span><span>Pyaar Ki Pariksha<small>BOARD OF PYAAR</small></span></a>
      <ul id="navlinks">
        <li><a href="/#kaise">Kaise kaam karta hai</a></li>
        <li><a href="/#demo">Demo khelo</a></li>
        <li><a href="/#faq">Sawaal-Jawab</a></li>
      </ul>
      <div class="act">
        <a class="btn white sm hide-m" href="/account">${u ? "👋 " + P.esc(u.name.split(" ")[0]) : "Login"}</a>
        ${opts.noCta ? "" : `<a class="btn sm" href="/create" data-magnet=".25"><span class="em">📝</span> Paper banao</a>`}
        <button class="burger" aria-label="Menu" id="burger">☰</button>
      </div></div>`;
    document.body.prepend(h);
    P.$("#burger", h).onclick = () => { const ul = P.$("#navlinks", h); ul.classList.toggle("open"); if (!ul.querySelector(".acc")) ul.insertAdjacentHTML("beforeend", `<li class="acc"><a href="/account">${u ? "Mera Account" : "Login / Signup"}</a></li>`); };
    addEventListener("scroll", () => h.classList.toggle("scrolled", scrollY > 10), { passive: true });
  };
  P.footer = () => {
    const f = document.createElement("footer");
    f.className = "foot";
    f.innerHTML = `<div class="container"><div class="grid">
      <div><a class="logo" href="/" style="color:#fff;opacity:1"><span class="lm">${P.mascotSVG()}</span><span>Pyaar Ki Pariksha<small>BOARD OF PYAAR</small></span></a>
      <p style="opacity:.75;margin-top:14px;max-width:360px">Apne Girlfriend / Boyfriend, crush ya best friend ka mazedaar paper set karo. Dekho woh tumhe kitna jaante hain 👀</p></div>
      <div><h4>Website</h4><a href="/create">Paper banao</a><a href="/#demo">Demo khelo</a><a href="/account">Mera Account</a><a href="/#faq">Sawaal-Jawab</a></div>
      <div><h4>Zaroori</h4><a href="/privacy">Privacy Policy</a><a href="/terms">Terms</a><a href="/refund">Refund Policy</a><a href="/contact">Contact</a></div>
    </div><div class="copy"><span>© ${new Date().getFullYear()} Pyaar Ki Pariksha · Sirf 18+ ke liye</span><span>Made with 💗 in India</span></div></div>`;
    document.body.appendChild(f);
  };

  /* ---------------- AUTH (form + modal) ---------------- */
  P.authForm = (host, o) => {
    o = o || {};
    host.innerHTML = `
      <div style="width:110px;margin:-6px auto 6px" class="am-masc"></div>
      <h3 class="center" style="font-size:1.7rem">${P.esc(o.title || "Apna account banao")}</h3>
      <p class="center muted small" style="margin:6px 0 18px">${P.esc(o.sub || "Taaki tum apne saare papers, results aur payments baad mein dekh sako 💗")}</p>
      <div class="tabs"><button type="button" data-t="signup" class="on">Naya account</button><button type="button" data-t="login">Login</button></div>
      <form class="am-form" autocomplete="on">
        <div class="field am-name"><label>Tumhara naam</label><input class="inp" name="name" maxlength="30" placeholder="Jaise: Rahul" autocomplete="name"></div>
        <div class="field"><label>Mobile number (yahi tumhari Login ID hai)</label><input class="inp" name="phone" inputmode="numeric" maxlength="10" placeholder="10 digit mobile number" autocomplete="tel"></div>
        <div class="field"><label>Password</label><input class="inp" name="password" type="password" minlength="6" placeholder="Kam se kam 6 akshar" autocomplete="new-password"></div>
        <button class="btn block am-go" type="submit">Account banao →</button>
        <p class="center small muted" style="margin:14px 0 0">Password bhool gaye? <a href="/contact">Humse contact karo</a></p>
      </form>`;
    const masc = P.mascot(P.$(".am-masc", host), { bubble: { left: "70%", bottom: "70%" } });
    let mode = o.mode || "signup";
    const f = P.$(".am-form", host), pw = f.password, go = P.$(".am-go", host);
    const setMode = (m) => {
      mode = m; P.$$(".tabs button", host).forEach((x) => x.classList.toggle("on", x.dataset.t === m));
      P.$(".am-name", host).classList.toggle("hidden", m === "login");
      go.textContent = m === "login" ? "Login karo →" : "Account banao →";
      pw.autocomplete = m === "login" ? "current-password" : "new-password";
    };
    setMode(mode);
    P.$$(".tabs button", host).forEach((b) => b.onclick = () => setMode(b.dataset.t));
    pw.addEventListener("focus", () => { masc.set("shy"); masc.say("Main nahi dekh raha 🙈", "", 1800); });
    pw.addEventListener("blur", () => masc.set("idle"));
    f.phone.addEventListener("input", () => (f.phone.value = f.phone.value.replace(/\D/g, "").slice(0, 10)));
    f.onsubmit = async (e) => {
      e.preventDefault(); go.disabled = true;
      try {
        const r = await P.api("auth", { action: mode, name: f.name.value.trim(), phone: f.phone.value.trim(), password: pw.value });
        P.store.set("pkp_user", r.user); masc.set("love"); P.sound("good");
        if (mode === "signup") P.track("CompleteRegistration", { content_name: "account" });
        await P.wait(500); o.onDone && o.onDone(r.user);
      } catch (err) {
        masc.set("sad", 1500); masc.say(err.message, "pk", 3200);
        host.classList.add("shake"); setTimeout(() => host.classList.remove("shake"), 500);
      }
      go.disabled = false;
    };
    return { masc };
  };
  P.authModal = (title) => new Promise((resolve) => {
    const m = document.createElement("div"); m.className = "modal";
    m.innerHTML = `<div class="card"><button class="x" aria-label="Band karo">✕</button><div class="af"></div></div>`;
    document.body.appendChild(m);
    const close = (u) => { m.remove(); resolve(u || null); };
    P.authForm(P.$(".af", m), { title: title || "Apna account banao", onDone: close });
    P.$(".x", m).onclick = () => close(null);
    m.addEventListener("click", (e) => { if (e.target === m) close(null); });
  });
  /* Quick checkout: sirf naam + mobile, koi password nahi */
  P.quickModal = (defName) => new Promise((resolve) => {
    const m = document.createElement("div"); m.className = "modal";
    m.innerHTML = `<div class="card"><button class="x" aria-label="Band karo">✕</button>
      <div style="width:100px;margin:-6px auto 4px" class="qm-masc"></div>
      <h3 class="center" style="font-size:1.6rem">Bas ek last step! 💳</h3>
      <p class="center muted small" style="margin:6px 0 16px">Naam aur mobile number daalo. Isi number pe tumhara paper aur result save rahega. <b>Koi password nahi.</b></p>
      <form class="qm-form" autocomplete="on">
        <div class="field"><label>Tumhara naam</label><input class="inp" name="name" maxlength="30" placeholder="Jaise: Rahul" autocomplete="name"></div>
        <div class="field"><label>Mobile number</label><input class="inp" name="phone" inputmode="numeric" maxlength="10" placeholder="10 digit mobile number" autocomplete="tel"></div>
        <div class="field qm-pw hidden"><label>Password (is number ka account pehle se hai)</label><input class="inp" name="password" type="password" placeholder="Apna password" autocomplete="current-password"></div>
        <button class="btn block qm-go" type="submit">Payment pe chalo →</button>
        <p class="center small muted" style="margin:12px 0 0">🔒 Number kisi ko nahi dikhega · Payment Razorpay se secure</p>
      </form></div>`;
    document.body.appendChild(m);
    const f = P.$(".qm-form", m), go = P.$(".qm-go", m), pwBox = P.$(".qm-pw", m);
    const masc = P.mascot(P.$(".qm-masc", m), { bubble: { left: "70%", bottom: "70%" } });
    f.name.value = defName || ""; setTimeout(() => (defName ? f.phone : f.name).focus(), 200);
    f.phone.addEventListener("input", () => (f.phone.value = f.phone.value.replace(/\D/g, "").slice(0, 10)));
    const close = (u) => { m.remove(); resolve(u || null); };
    P.$(".x", m).onclick = () => close(null);
    m.addEventListener("click", (e) => { if (e.target === m) close(null); });
    f.onsubmit = async (e) => {
      e.preventDefault(); go.disabled = true;
      try {
        const needPw = !pwBox.classList.contains("hidden");
        const r = await P.api("auth", needPw ? { action: "login", phone: f.phone.value.trim(), password: f.password.value }
                                            : { action: "quick", name: f.name.value.trim(), phone: f.phone.value.trim() });
        P.store.set("pkp_user", r.user); masc.set("love"); P.sound("good");
        if (r.created) P.track("CompleteRegistration", { content_name: "quick" });
        await P.wait(300); close(r.user);
      } catch (err) {
        if (err.data && err.data.needPassword) { pwBox.classList.remove("hidden"); f.password.focus(); go.textContent = "Login karke payment →"; }
        masc.set("sad", 1500); masc.say(err.message, "pk", 3500);
      }
      go.disabled = false;
    };
  });
  P.logout = async () => { try { await P.api("auth", { action: "logout" }); } catch (e) {} P.store.del("pkp_user"); location.href = "/"; };

  /* ---------------- grade + roasts ---------------- */
  P.grade = (pct) => {
    if (pct >= 90) return { g: "A+", title: "Distinction 💘", line: "Topper! Ye rishta Board mein first aaya hai 🏆", stamp: "DISTINCTION", c: "#2c7a07", bg: "#7ee04a", mood: "love" };
    if (pct >= 75) return { g: "A", title: "First Division 💕", line: "Bahut badhiya! Thoda aur dhyaan do, topper pakka 😌", stamp: "FIRST DIV", c: "#2c7a07", bg: "#7ee04a", mood: "happy" };
    if (pct >= 60) return { g: "B", title: "Second Division 🙂", line: "Pass toh ho gaye... par tuition ki zaroorat hai 📚", stamp: "PASS", c: "#111", bg: "#ecfbe2", mood: "happy" };
    if (pct >= 40) return { g: "C", title: "Grace Marks se Pass 😅", line: "Bach gaye! Agli baar dhyaan se padhna", stamp: "GRACE PASS", c: "#ff3c8e", bg: "#ffe6f1", mood: "wow" };
    return { g: "F", title: "Supplementary Aayi 😭", line: "Fail! Ab dobara padhai karni padegi... mujhe 😤", stamp: "FAIL", c: "#ff3c8e", bg: "#ff3c8e", mood: "angry" };
  };
  P.ROAST_BAD = ["Sach mein? Itna bhi nahi pata? 😤", "Galat! Laal pen chal gaya ✍️", "Dil toot gaya 💔", "Invigilator ne dekh liya 👀", "Out of syllabus tha kya? 😒", "Ek number kat gaya 😭", "Hmm... baad mein baat karte hain 🙂", "Ye jawab sunke Professor Dil behosh 😵"];
  P.ROAST_GOOD = ["Sahi jawab! Full marks 💯", "Wah! Kitna dhyaan rakhte ho 🥹", "Bilkul sahi! Topper 🏆", "Correct! Dil khush 💚", "Ekdum sahi! Copy kiya kya? 😏", "Perfect! Ye toh pata hi tha ✨", "Uff, itna pyaar? 😍"];

  /* ---------------- boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => { initCursor(); initClicks(); initParallax(); P.bindFx(); });
})();

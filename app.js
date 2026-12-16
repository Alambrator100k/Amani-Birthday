/* أمينة | 15 ديسمبر 2026 */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- بتلات الخلفية ---------- */
  var petalBox = document.querySelector(".petals");
  if (petalBox && !reduce) {
    for (var i = 0; i < 9; i++) {
      var p = document.createElement("i");
      p.className = "petal" + (i % 3 === 1 ? " p2" : i % 3 === 2 ? " p3" : "");
      p.style.left = 4 + Math.random() * 92 + "%";
      p.style.animationDuration = 9 + Math.random() * 8 + "s";
      p.style.animationDelay = -Math.random() * 12 + "s";
      p.style.setProperty("--drift", (Math.random() * 90 - 45).toFixed(0) + "px");
      p.style.width = p.style.height = 9 + Math.random() * 9 + "px";
      petalBox.appendChild(p);
    }
  }

  /* ---------- الألعاب النارية ---------- */
  var cvs = document.getElementById("fw");
  var ctx = cvs && cvs.getContext("2d");
  var W = 0, H = 0, DPR = 1;
  var parts = [], rockets = [], running = false, boostUntil = 0;
  var COLORS = ["#ffd1e0", "#f7a8c4", "#ffe0a3", "#c9b8e8", "#ffffff", "#ff9ec4", "#f7c6d9"];
  var MAX = 240;

  function size() {
    if (!ctx) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    cvs.width = Math.round(W * DPR);
    cvs.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function burst(x, y) {
    if (parts.length > MAX) return;
    var n = 26 + Math.round(Math.random() * 14);
    var color = COLORS[(Math.random() * COLORS.length) | 0];
    var power = 2.2 + Math.random() * 1.6;
    for (var i = 0; i < n; i++) {
      var a = (Math.PI * 2 * i) / n + Math.random() * 0.3;
      var s = power * (0.55 + Math.random() * 0.75);
      parts.push({
        x: x, y: y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0,
        ttl: 46 + Math.random() * 30,
        r: 1.3 + Math.random() * 1.5,
        c: Math.random() < 0.25 ? "#ffffff" : color
      });
    }
    kick();
  }

  function launch(x) {
    rockets.push({
      x: x == null ? W * (0.2 + Math.random() * 0.6) : x,
      y: H + 6,
      vy: -(5.6 + Math.random() * 1.8),
      top: H * (0.14 + Math.random() * 0.34),
      c: COLORS[(Math.random() * COLORS.length) | 0]
    });
    kick();
  }

  function kick() {
    if (running || !ctx) return;
    running = true;
    requestAnimationFrame(tick);
  }

  function tick() {
    // أثر خفيف بدل مسح كامل
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,.28)";
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";

    var i, p;
    for (i = rockets.length - 1; i >= 0; i--) {
      var rk = rockets[i];
      rk.y += rk.vy;
      rk.vy += 0.055;
      ctx.beginPath();
      ctx.fillStyle = rk.c;
      ctx.globalAlpha = 0.9;
      ctx.arc(rk.x, rk.y, 1.9, 0, 6.2832);
      ctx.fill();
      if (rk.y <= rk.top || rk.vy >= -0.4) {
        burst(rk.x, rk.y);
        rockets.splice(i, 1);
      }
    }

    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i];
      p.life++;
      if (p.life > p.ttl) { parts.splice(i, 1); continue; }
      p.vy += 0.028;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      var k = 1 - p.life / p.ttl;
      ctx.globalAlpha = k * k * 0.95;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.4 + k * 0.8), 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (rockets.length || parts.length || Date.now() < boostUntil) {
      requestAnimationFrame(tick);
    } else {
      running = false;
      ctx.clearRect(0, 0, W, H);
    }
  }

  if (ctx) {
    size();
    window.addEventListener("resize", size, { passive: true });
    if (!reduce) {
      // إطلاق تلقائي هادي في الخلفية
      var auto = setInterval(function () {
        if (document.hidden) return;
        if (Date.now() < boostUntil && rockets.length < 4) launch();
        else if (Math.random() < 0.55) launch();
      }, 1900);
      document.addEventListener("visibilitychange", function () {
        if (!document.hidden) kick();
      });
      window.addEventListener("pagehide", function () { clearInterval(auto); });
    }
  }

  /* ---------- علب الهدايا ---------- */
  var GIFTS = [
    {
      icon: "dua",
      title: "دعوة من القلب",
      text: "ربنا يجعلك من أهل القرآن اللي هم أهله وخاصته، ويبارك في عمرك، ويجعله كله خير وطاعة ورضا."
    },
    {
      icon: "book",
      title: "نصيحة صغيرة",
      text: "خلي لك ورد يومي ولو صفحة واحدة. القرآن اللي حفظتيه أمانة غالية، والمراجعة الصغيرة كل يوم هي اللي بتخلي القلب مطمئن."
    },
    {
      icon: "heart",
      title: "دعاء للقلب",
      text: "الله يرزقك قلبًا سليمًا، وراحة بال ما تلاقيهاش غير في رحمته، ويرزقك السعادة اللي متعرفيش مصدرها غير منه."
    },
    {
      icon: "star",
      title: "نصيحة للدنيا",
      text: "مقارنة نفسك بحد تاني بتسرق فرحتك. قارني نفسك بنفسك من سنة، والفرق اللي هتشوفيه هو إنجازك الحقيقي."
    },
    {
      icon: "users",
      title: "دعاء للأهل والصحبة",
      text: "ربي يجعل لك صحبة صالحة تذكرك بالخير لما تغيبي، ويبارك لك في أهلك، ويرزقكم بر بعض ويرضى عنكم جميعًا."
    },
    {
      icon: "cake",
      title: "نصيحة أخيرة",
      text: "خدي وقتك في الفرح. النجاح مش لازم يكون سريع، واللي بيتبني بهدوء بيثبت أكتر ويعيش أطول."
    }
  ];

  var ICONS = {
    dua: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21c-2.2 0-4-1.8-4-4 0-1 .4-1.9 1-2.6V5a2 2 0 0 1 4 0v7"/><path d="M9 12h3.5a2.5 2.5 0 0 1 0 5H9"/><path d="M12 17h4.5a2.5 2.5 0 0 1 0 5H10"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10.5 5 8.5 4.4 5 4.5v14c3.5-.1 5.5.5 7 2 1.5-1.5 3.5-2.1 7-2v-14c-3.5-.1-5.5.5-7 2z"/><path d="M12 6.5v14"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c0-3 2.5-5.2 5.5-5.2s5.5 2.2 5.5 5.2"/><path d="M16 5.4a3 3 0 0 1 0 5.6"/><path d="M17.5 13.9c2 .6 3.5 2.4 3.5 4.6"/></svg>',
    cake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16v-5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2z"/><path d="M4 15c1.6 1.4 3.4 1.4 5 0s3.4-1.4 5 0 3.4 1.4 5 0"/><path d="M12 13V9"/><path d="M12 6.2c.9-.8.9-2.2 0-3-.9.8-.9 2.2 0 3z"/></svg>',
    gift: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="26" width="48" height="30" rx="4"/><path d="M4 26h56"/><path d="M32 26v30"/><path d="M32 26c-4-9-14-11-17-5s5 9 17 5z"/><path d="M32 26c4-9 14-11 17-5s-5 9-17 5z"/><path d="M20 26c0-6 5-10 12-10s12 4 12 10"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.6 6.2L20 10l-6.4 1.8L12 18l-1.6-6.2L4 10l6.4-1.8z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M6 13l6 6 6-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  var grid = document.getElementById("gifts");
  var sheet = document.getElementById("sheet");
  var cardTitle = document.getElementById("cardTitle");
  var cardText = document.getElementById("cardText");
  var cardIco = document.getElementById("cardIco");
  var lastFocus = null;

  if (grid) {
    GIFTS.forEach(function (g, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "box reveal";
      b.setAttribute("aria-label", "افتحي هدية: " + g.title);
      b.innerHTML =
        '<span class="box-gift">' + ICONS.gift + "</span>" +
        '<span class="box-title">' + g.title + "</span>" +
        '<span class="box-hint">دوسي لتفتحي</span>';
      b.addEventListener("click", function () {
        b.classList.add("opened");
        b.querySelector(".box-hint").textContent = "اتفتحت";
        openCard(g, b);
      });
      grid.appendChild(b);
    });
  }

  function openCard(g, from) {
    if (!sheet) return;
    lastFocus = from || document.activeElement;
    cardIco.innerHTML = ICONS[g.icon] || ICONS.gift;
    cardTitle.textContent = g.title;
    cardText.textContent = g.text;
    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    var c = sheet.querySelector(".card-close");
    if (c) c.focus({ preventScroll: true });
  }

  function closeCard() {
    if (!sheet || !sheet.classList.contains("open")) return;
    sheet.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  if (sheet) {
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet || e.target.closest("[data-close]")) closeCard();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeCard();
        endCelebration();
      }
    });
  }

  /* ---------- الاحتفال ---------- */
  var cel = document.getElementById("celebrate");
  var openBtn = document.getElementById("surpriseBtn");
  var celTimer = null;

  function makeBalloons() {
    if (!cel) return;
    var box = cel.querySelector(".cel-balloons");
    if (!box || box.childElementCount) return;
    var cols = ["#f389a9", "#ffd1e0", "#c9b8e8", "#ffe0a3", "#f7a8c4"];
    for (var i = 0; i < 7; i++) {
      var b = document.createElement("i");
      b.className = "balloon";
      b.style.left = 6 + Math.random() * 86 + "%";
      b.style.background = "radial-gradient(circle at 35% 30%," + cols[i % cols.length] + ",rgba(255,255,255,.25) 70%)";
      b.style.animationDuration = 9 + Math.random() * 7 + "s";
      b.style.animationDelay = -Math.random() * 8 + "s";
      b.style.setProperty("--sway", (Math.random() * 60 - 30).toFixed(0) + "px");
      box.appendChild(b);
    }
  }

  function makeStars() {
    if (!cel) return;
    var box = cel.querySelector(".cel-stars");
    if (!box || box.childElementCount) return;
    for (var i = 0; i < 26; i++) {
      var s = document.createElement("i");
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.animationDelay = -Math.random() * 3 + "s";
      box.appendChild(s);
    }
  }

  function startCelebration() {
    if (!cel) return;
    cel.classList.add("on");
    document.body.classList.add("cel-on");
    document.body.style.overflow = "hidden";
    makeStars();
    makeBalloons();
    if (!reduce) {
      boostUntil = Date.now() + 9000;
      launch(W * 0.5);
      setTimeout(function () { launch(W * 0.22); }, 260);
      setTimeout(function () { launch(W * 0.78); }, 520);
      kick();
      clearInterval(celTimer);
      celTimer = setInterval(function () {
        if (document.hidden) return;
        launch();
      }, 520);
      setTimeout(function () { clearInterval(celTimer); }, 9000);
    }
    var btn = cel.querySelector(".cel-btn.main");
    if (btn) btn.focus({ preventScroll: true });
  }

  function endCelebration() {
    if (!cel || !cel.classList.contains("on")) return;
    cel.classList.remove("on");
    document.body.classList.remove("cel-on");
    document.body.style.overflow = "";
    clearInterval(celTimer);
    if (openBtn) openBtn.focus({ preventScroll: true });
  }

  if (openBtn) openBtn.addEventListener("click", startCelebration);
  if (cel) {
    cel.addEventListener("click", function (e) {
      if (e.target.closest("[data-cel-close]")) endCelebration();
    });
    var again = cel.querySelector("[data-cel-again]");
    if (again) again.addEventListener("click", function () { startCelebration(); });
  }

  /* ---------- ظهور تدريجي ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i * 60, 320) + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- زر ابدأ ---------- */
  var startBtn = document.getElementById("startBtn");
  if (startBtn) {
    startBtn.addEventListener("click", function () {
      var target = document.getElementById("giftsSec");
      if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (!reduce) launch(window.innerWidth * 0.5);
    });
  }
})();

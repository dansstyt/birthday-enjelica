/* ═══════════════════════════════════════════════════════════════ LUXURY BIRTHDAY EXPERIENCE — app.js All interactivity, animations, and the page-flip scrapbook ═══════════════════════════════════════════════════════════════ */
"use strict";

/* ───────────────────────────────────────────────────────────── 1. LOADING SCREEN ───────────────────────────────────────────────────────────── */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading-screen").classList.add("hide");
  }, 2900);
});

/* ───────────────────────────────────────────────────────────── 2. NAV — darken on scroll ───────────────────────────────────────────────────────────── */
const nav = document.getElementById("main-nav");
window.addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  },
  { passive: true }
);

/* ───────────────────────────────────────────────────────────── 3. PARTICLE CANVAS — hero background sparkles ───────────────────────────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");

  const COLORS = [
    "rgba(244,143,177,",
    "rgba(201,169,110,",
    "rgba(255,182,193,",
    "rgba(248,187,208,",
    "rgba(232,201,154,",
  ];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(randomY = false) {
      this.x = Math.random() * canvas.width;
      this.y = randomY ? Math.random() * canvas.height : canvas.height + 10;
      this.r = Math.random() * 2.8 + 0.8;
      this.vx = (Math.random() - 0.5) * 0.28;
      this.vy = -(Math.random() * 0.45 + 0.1);
      this.alpha = Math.random() * 0.55 + 0.15;
      this.dA = 0.0008 + Math.random() * 0.001;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.dA;
      if (this.y < -10 || this.alpha <= 0) this.reset();
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `${this.color}${this.alpha})`;
      ctx.fill();
    }
  }

  const particles = Array.from({ length: 130 }, () => new Particle());

  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(loop);
  })();
})();

/* ───────────────────────────────────────────────────────────── 4. COUNTDOWN TIMER ───────────────────────────────────────────────────────────── */
(function initCountdown() {
  // ── ✏️ CHANGE THIS to the birthday's month (0-based) and day ──
  const BDAY_MONTH = 5; // 6 = July
  const BDAY_DAY = 29;
  // ────────────────────────────────────────────────────────────

  const $ = (id) => document.getElementById(id);

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    const now = new Date();
    let target = new Date(now.getFullYear(), BDAY_MONTH, BDAY_DAY, 0, 0, 0);
    if (now >= target) target.setFullYear(target.getFullYear() + 1);

    const diff = target - now;
    const d = Math.floor(diff / 86_400_000);
    const h = Math.floor((diff % 86_400_000) / 3_600_000);
    const m = Math.floor((diff % 3_600_000) / 60_000);
    const s = Math.floor((diff % 60_000) / 1_000);

    // Animate number change with a tiny scale bump
    function set(id, val) {
      const el = $(id);
      if (!el) return;
      const prev = el.dataset.prev;
      el.textContent = val;
      if (prev !== val) {
        el.animate(
          [
            { transform: "scale(1.18)", opacity: 0.6 },
            { transform: "scale(1)", opacity: 1 },
          ],
          { duration: 220, easing: "cubic-bezier(0.34,1.56,0.64,1)" }
        );
        el.dataset.prev = val;
      }
    }

    set("cd-days", pad(d));
    set("cd-hours", pad(h));
    set("cd-mins", pad(m));
    set("cd-secs", pad(s));
  }

  tick();
  setInterval(tick, 1000);
})();

/* ───────────────────────────────────────────────────────────── 5. SCROLL-REVEAL (IntersectionObserver) ───────────────────────────────────────────────────────────── */
(function initReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          // Optional: stop observing once revealed for performance
          // io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  document
    .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
    .forEach((el) => io.observe(el));
})();

/* ───────────────────────────────────────────────────────────── 6. MUSIC ───────────────────────────────────────────────────────────── */
const myAudio = new Audio('laguku.mp3'); 
myAudio.loop = true; 
let musicActive = false;

window.toggleMusic = function () {
  musicActive = !musicActive;
  const btn = document.getElementById("music-btn");
  
  btn.textContent = musicActive ? "🔊" : "🎵";

  if (musicActive) {
    myAudio.play().catch(error => {
      console.log("Musik gagal berputar otomatis karena aturan browser:", error);
    });
  } else {
    myAudio.pause();
  }
};

(function initTypewriter() {
  // ── ✏️ CHANGE THIS to your letter content ──
  const LETTER = `Sayanggg, selamat ulang tahun yaa 🤍🎉
Hari ini hari spesial buat orang yang paling aku sayang, akhirnya kamu nambah umur lagi, selamat yaa, sekarang resmi makin tua, tapi tenang aja kok, makin tua malah makin cantik, makin lucu, makin gemesin, jadi aku ga ada alasan buat berhenti sayang sama kamu 😋
Semoga di umur yang baru ini, semua doa dan harapan kamu satu satu bisa tercapai, semoga semua yang lagi kamu usahain dipermudah, rezekinya makin lancar, badannya selalu sehat, keluarganya selalu bahagia, dan yang paling penting, semoga kamu selalu dikelilingi sama orang orang yang bener bener sayang sama kamu
Makasih ya sayang, karena udah hadir di hidup aku, makasih juga karena udah mau bertahan sejauh ini, udah sabar ngadepin aku yang kadang nyebelin, suka usil, suka bikin kesel, kadang keras kepala juga, tapi percayalah, seberisik apa pun aku, sejahil apa pun aku, rasa sayang aku ke kamu ga pernah bercanda 🤍
Sekali lagi, selamat ulang tahun ya sayang, makasih karena udah jadi rumah yang paling nyaman buat aku, makasih karena udah jadi alasan kenapa aku sering senyum sendiri, semoga kamu selalu bahagia, selalu sehat, dan semoga aku masih terus dikasih kesempatan buat nemenin ulang tahun kamu di tahun tahun berikutnya
Aku sayang banget sama kamu, lebih dari yang bisa aku jelasin pake kata kata, selamat ulang tahun yaa sayang 🤍🎂`;
  // ────────────────────────────────────────────

  let started = false;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !started) {
        started = true;
        runTypewriter(LETTER);
      }
    },
    { threshold: 0.35 }
  );

  observer.observe(document.getElementById("letter"));

  function runTypewriter(text) {
    const el = document.getElementById("typewriter-text");
    const sig = document.getElementById("letter-sig");
    if (!el) return;

    el.innerHTML = '<span class="letter-cursor"></span>';
    const chars = [...text]; // spread handles emoji/multibyte
    let i = 0;

    function type() {
      if (i >= chars.length) {
        el.querySelector(".letter-cursor")?.remove();
        sig.classList.add("visible");
        return;
      }
      const cursor = el.querySelector(".letter-cursor");
      const ch = chars[i];
      if (ch === "\n") {
        cursor.insertAdjacentHTML("beforebegin", "<br>");
      } else {
        const span = document.createElement("span");
        span.textContent = ch;
        cursor.before(span);
      }
      i++;
      // Vary speed: slow at punctuation, faster for normal chars
      const prev = chars[i - 1];
      const delay =
        prev === "." || prev === "!" || prev === "?"
          ? 65
          : prev === ","
          ? 45
          : prev === "\n"
          ? 220
          : 16;
      setTimeout(type, delay);
    }

    type();
  }
})();

/* ----------------------------------------------------------------- 8. WISH WALL - display only (no input form) Edit the WISHES array below to customize cards ----------------------------------------------------------------- */
(function initWishes() {
  const WISHES = [
    {
      name: "Bapak and Ibuk",
      emoji: "🌸",
      text: "Selamat ulang tahun ya, Icaa 🎉 Semoga panjang umur, sehat selalu, rezekinya lancar, semua cita citanya bisa tercapai satu satu, jadi anak yang selalu membanggakan orang tua, dan semoga selalu dikelilingi sama orang orang baik 💕",
    },
    {
      name: "Mbak Yessi and Sekeluarga",
      emoji: "💝",
      text: "Selamat ulang tahun ya Icaa, semoga di umur yang baru ini kamu selalu diberi kesehatan, panjang umur, banyak kebahagiaan, dan semua yang lagi kamu usahain bisa berjalan dengan lancar. Semoga setiap langkah yang kamu ambil selalu dipermudah, rezekinya makin lancar, dan semua doa baik yang selama ini kamu simpan pelan pelan bisa jadi kenyataan. Terima kasih juga ya udah jadi orang yang selalu ada buat Danis, semoga kalian selalu akur, saling ngertiin, saling support, dan semoga hubungan kalian bisa terus bertahan sampai waktu yang sangat lama. Pokoknya selamat menikmati hari spesialmu, semoga hari ini dipenuhi senyum, tawa, dan banyak momen yang bikin kamu bahagia. Selamat ulang tahun ya Icaa, sehat dan bahagia selalu 🤍",
    },
    {
      name: "Mbak Pipit And Sekeluarga",
      emoji: "🦋",
      text: "Happy birthday yaa Icaa 🎉, ga kerasa sekarang udah nambah umur lagi nih. Semoga di umur yang baru ini semua hal baik selalu datang ke hidup kamu, semoga sehat selalu, makin semangat ngejalanin hari hari, makin sukses, rezekinya lancar, dan semua impian yang lagi kamu kejar bisa tercapai satu satu. Semoga kamu juga selalu dikelilingi sama orang orang yang tulus sayang sama kamu, dan semoga senyum kamu ga pernah hilang. Terima kasih ya karena selama ini udah nemenin Danis, semoga kalian selalu saling jaga, saling percaya, saling ngertiin kalau ada masalah, dan semoga hubungan kalian langgeng terus. Sekali lagi, selamat ulang tahun ya Icaa, semoga hari ini jadi hari yang penuh kebahagiaan dan semoga tahun ini jadi tahun terbaik buat kamu 🤍🌷✨",
    },
    {
      name: "Chiko Mpuss",
      emoji: "🐈",
      text: "Meong meong meoooong, meong meong meong meeeong, miauuu meong meong, prrrr meong meong meoww, meong meong meong, nyaaaa meong, meow meow meong prrrr, meong meong meoww, miauuuu, meong meong meong meow, prrrr meong, meow meong meong, nyan meong meoww, meongggg, meow meong meong, prrrr... 🐾🤍Terjemahan dari bahasa kucing Selamat ulang tahun ya Icaa, semoga selalu sehat, bahagia, banyak rezeki, dan jangan lupa kalau main ke sini aku minta cemilan sama elus elus juga, meong 😼🤍 🎂",
    }
  ];

  const grid = document.getElementById("wishes-grid");
  if (!grid) return;

  WISHES.forEach((w, i) => {
    const card = document.createElement("div");
    card.className = "wish-card";
    card.style.animationDelay = i * 0.12 + "s";
    card.innerHTML =
      '<span class="wish-card-emoji">' +
      w.emoji +
      "</span>" +
      '<div class="wish-card-name">' +
      w.name +
      "</div>" +
      '<div class="wish-card-text">' +
      w.text +
      "</div>";
    grid.appendChild(card);
  });
})();

/* ───────────────────────────────────────────────────────────── 9. SCRAPBOOK — Realistic 3D Page Flip ───────────────────────────────────────────────────────────── */
(function initScrapbook() {
  /* ── PAGE DATA ───────────────────────────────────────────── Each spread = [leftHTML, rightHTML] Spreads are numbered 0..N-1. Pages show: spread 0 = pages 1–2, spread 1 = pages 3–4, etc. ─────────────────────────────────────────────────────────── */
  const SPREADS = [
    /* ─ Spread 0: Cover ─ */
    [
      `<div class="page-content cover"> <span class="page-deco" style="top:12px;left:12px">🌸</span> <span class="page-deco" style="top:12px;right:12px">🌸</span> <span class="page-deco" style="bottom:14px;left:12px">✨</span> <span class="page-deco" style="bottom:14px;right:12px">✨</span> <div style="font-family:'Dancing Script',cursive;font-size:clamp(1.3rem,3.5vw,2.3rem);color:#7B4F5A;text-align:center;line-height:1.5;position:relative;z-index:1"> 🎀 Birthday<br>Memory Book </div> <div style="font-family:'Cormorant Garamond',serif;font-size:0.65rem;letter-spacing:0.22em;color:var(--rose-gold);margin-top:0.6rem;position:relative;z-index:1">Enjelicaa · A LOVE STORY</div> <div style="margin-top:1rem;font-size:2rem;position:relative;z-index:1">💖</div> <span class="page-num right">Cover</span> </div>`,

      `<div class="page-content" style="background:linear-gradient(145deg,#FFF5F8,#FFE8F0)"> <div class="page-lines"></div> <span class="page-deco" style="top:14px;right:14px;font-size:1.8rem">🌷</span> <div style="font-family:'Playfair Display',serif;font-size:clamp(0.95rem,2.5vw,1.4rem);color:#9D5A6B;text-align:center;font-style:italic;line-height:1.6;position:relative;z-index:1">Selamat Datang Sayang <br>Scrapbook digital untukmu sayangg </div> <div style="width:38px;height:1px;background:var(--rose-gold);margin:1rem auto;position:relative;z-index:1"></div> <p style="font-family:'Cormorant Garamond',serif;font-size:0.75rem;color:var(--text-light);text-align:center;letter-spacing:0.12em;position:relative;z-index:1">Proverbs 31:25</p> <span class="page-num left">1</span> </div>`,
    ],

    /* ─ Spread 1: Story ─ */
    [
      `<div class="page-content" style="background:#FFF9FB"> <div class="page-lines"></div> <span class="page-deco" style="top:10px;left:10px">🎀</span> <div style="font-family:'Dancing Script',cursive;font-size:clamp(1.2rem,3vw,1.75rem);color:var(--rose-gold);margin-bottom:0.8rem;position:relative;z-index:1">Once Upon a Time…</div> <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(0.8rem,2vw,1rem);color:var(--text-mid);line-height:1.75;text-align:center;position:relative;z-index:1">Hai sayang 🤍
Selamat datang di scrapbook kecil ini, isinya mungkin ga seberapa, tapi semua halaman ini aku buat dengan rasa sayang yang banyak banget, semoga setiap kamu buka halamannya, kamu bisa senyum sendiri, karena emang itu tujuan utamanya 🤏🏻</p> <div style="margin-top:1.2rem;font-size:2.2rem;position:relative;z-index:1">🌟</div> <span class="page-num right">2</span> </div>`,

      `<div class="page-content" style="background:linear-gradient(135deg,#FFE4EE,#FFF0F8)"> <span class="page-deco" style="bottom:12px;right:12px;font-size:1.6rem">🦋</span> <div style="font-family:'Playfair Display',serif;font-size:clamp(0.95rem,2.5vw,1.3rem);color:#9D5A6B;text-align:center;margin-bottom:1rem;position:relative;z-index:1">Pembukaan Scrapbook Sayangg</div> <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.55rem;width:calc(100% - 1rem);position:relative;z-index:1"> ${[ "☀️·Morning Light", "🌺·In Bloom", "🎵·Her Song", "🌙·Moonlit Dreams", ] .map((s) => { const [emoji, label] = s.split("·"); return `<div style="background:rgba(255,255,255,0.72);border-radius:10px;padding:0.65rem;text-align:center;font-size:1.4rem;border:1px solid rgba(244,143,177,0.18)"> ${emoji}<br><span style="font-size:0.62rem;color:var(--text-light);font-family:'Cormorant Garamond',serif">${label}</span></div>`; }) .join("")} </div> <span class="page-num left">3</span> </div>`,
    ],

    /* ─ Spread 2: Things I Love ─ */
    [
      `<div class="page-content" style="background:#FFF5F8"> <div class="page-lines"></div> <div style="font-family:'Dancing Script',cursive;font-size:clamp(1.2rem,3vw,1.75rem);color:var(--pink-rose);margin-bottom:1rem;position:relative;z-index:1">Tentang Kamuu Sayangg</div> <ul style="list-style:none;font-family:'Cormorant Garamond',serif;font-size:clamp(0.82rem,2vw,0.97rem);color:var(--text-mid);text-align:left;width:100%;line-height:2.1;position:relative;z-index:1"> <li>🌸 Sangat Sangat Cantikk</li> <li>💕 Spesiall Bagiku</li> <li>✨ Your unstoppable creativity</li> <li>🦋 How you make others feel seen</li> <li>🌟 Sangat Ceria, Seceria matahari taug</li> <li>🎀 Sempurnaaa</li> </ul> <span class="page-num right">4</span> </div>`,

`<div class="page-content" style="background:linear-gradient(160deg,#FFE8F0,#FFF5FA)"> <span class="page-deco" style="top:10px;left:10px;font-size:1.6rem">🎉</span> <div style="width:85%;height:80%;background:rgba(255,255,255,0.62);border-radius:16px;border:1.5px dashed rgba(244,143,177,0.38);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1rem;position:relative;z-index:1;overflow:hidden"> <img src="foto2.jpg" style="width:100%;height:100%;object-fit:cover;border-radius:12px;" alt="Foto Romantis"> </div> <span class="page-num left">5</span> </div>`,

    ],

    /* ─ Spread 3: Wishes ─ */
    [
      `<div class="page-content" style="background:#FFFAF8"> <div class="page-lines"></div> <div style="font-family:'Dancing Script',cursive;font-size:clamp(1.2rem,3vw,1.75rem);color:var(--rose-gold);margin-bottom:0.5rem;position:relative;z-index:1">Birthday Wishes</div> <div style="width:32px;height:1px;background:var(--pink-rose);margin:0 auto 1rem;position:relative;z-index:1"></div> <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(0.82rem,2vw,1rem);color:var(--text-mid);line-height:1.85;text-align:center;position:relative;z-index:1"> Terima kasih yaa 🫶🏻
Makasih udah mau hadir di hidup aku, makasih udah sabar ngadepin aku yang kadang nyebelin, makasih udah jadi tempat cerita, tempat pulang, tempat aku ngerasa tenang, semoga kamu ga pernah bosen sama aku yaa, walaupun kadang aku suka bikin emosi wkwkwk 😭</p> <div style="margin-top:1rem;font-size:1.6rem;position:relative;z-index:1">🌙 ⭐ 🌙</div> <span class="page-num right">6</span> </div>`,

      `<div class="page-content" style="background:linear-gradient(135deg,#FFE4EE,#FFD6E7)"> <div style="font-family:'Playfair Display',serif;font-size:clamp(0.9rem,2.5vw,1.25rem);color:#9D5A6B;text-align:center;font-style:italic;margin-bottom:1rem;position:relative;z-index:1">"You are enough,<br>just as you are."</div> <div style="display:flex;flex-direction:column;gap:0.5rem;width:100%;position:relative;z-index:1"> ${[ "🎂 Kamu sangat spesial sayangg", "🌺 Mungkin to kamu itu sewangi bunga mawar, mungkin lebih", "✨ Sangat Baik, Peduli juga sama aku" ] .map( (t) => `<div style="background:rgba(255,255,255,0.52);border-radius:9px;padding:0.6rem 0.85rem;font-family:'Cormorant Garamond',serif;font-size:0.8rem;color:var(--text-mid)">${t}</div>` ) .join("")} </div> <span class="page-num left">7</span> </div>`,
    ],

    /* ─ Spread 4: Closing ─ */
    [
      `<div class="page-content" style="background:#FFF9FB"> <div class="page-lines"></div> <span class="page-deco" style="top:10px;right:10px;font-size:1.4rem">💌</span> <div style="font-family:'Dancing Script',cursive;font-size:clamp(1.2rem,3vw,1.75rem);color:var(--pink-rose);margin-bottom:0.7rem;position:relative;z-index:1">A Note From Us</div> <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(0.82rem,2vw,0.97rem);color:var(--text-mid);line-height:1.85;text-align:center;position:relative;z-index:1">Last page, but not the last story 🌸
Sekali lagi, selamat ulang tahun ya sayang, semoga semua doa baik datang ke kamu satu satu, semoga bahagia selalu nemuin kamu, dan semoga aku masih boleh ada di samping kamu, nemenin kamu, ngerayain ulang tahun kamu, dan bikin lebih banyak kenangan di tahun tahun berikutnya
Aku sayang banget sama kamu, jangan lupa senyum hari ini yaa, karena hari ini dunia lagi ngerayain orang yang paling spesial buat aku 🤍🎂</p> <div style="margin-top:1rem;font-family:'Dancing Script',cursive;color:var(--rose-gold);font-size:1.15rem;position:relative;z-index:1">With endless love 💕</div> <span class="page-num right">8</span> </div>`,

      `<div class="page-content cover" style="background:linear-gradient(135deg,#FFD6E7,#FFAFD2,#FFD6E7)"> <span class="page-deco" style="top:10px;left:10px">✨</span> <span class="page-deco" style="top:10px;right:10px">✨</span> <span class="page-deco" style="bottom:12px;left:10px">🌸</span> <span class="page-deco" style="bottom:12px;right:10px">🌸</span> <div style="font-family:'Dancing Script',cursive;font-size:clamp(1.3rem,4vw,2.4rem);color:#7B4F5A;text-align:center;position:relative;z-index:1"> Happy Birthday<br> <span style="font-size:1.4em;color:var(--pink-rose)">Sayangggku Cintaku "Enjelica Putri Maheswari</span> </div> <div style="font-size:2.2rem;margin-top:0.6rem;position:relative;z-index:1">🎂 ✨ 🎀</div> <p style="font-family:'Cormorant Garamond',serif;font-size:0.68rem;letter-spacing:0.18em;color:#9D5A6B;margin-top:0.6rem;text-align:center;position:relative;z-index:1">THE END · WITH LOVE</p> <span class="page-num left">—</span> </div>`,
    ],
  ];

  /* ── DOM refs ── */
  const bgLeft = document.getElementById("bg-left");
  const bgRight = document.getElementById("bg-right");
  const flipLeaf = document.getElementById("flip-leaf");
  const leafFront = document.getElementById("leaf-front");
  const leafBack = document.getElementById("leaf-back");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const indicator = document.getElementById("page-indicator");
  if (!bgLeft || !bgRight || !flipLeaf || !prevBtn || !nextBtn) return;

  let current = 0; // current spread index
  let flipping = false; // guard against double-tap

  const TOTAL = SPREADS.length;

  /* ── Initial render ── */
  renderStatic(current);
  updateNav();

  function renderStatic(idx) {
    bgLeft.innerHTML = SPREADS[idx][0];
    bgRight.innerHTML = SPREADS[idx][1];
    // Leaf also shows current spread until next flip starts
    leafFront.innerHTML = SPREADS[idx][1]; // right side of current spread
    leafBack.innerHTML = "";
    // Reset leaf to rest position
    flipLeaf.classList.remove("animating", "forward", "backward");
    flipLeaf.style.transformOrigin = "left center";
    flipLeaf.style.transform = "";
  }

  function updateNav() {
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === TOTAL - 1;
    indicator.textContent = `Spread ${current + 1} of ${TOTAL}`;
  }

  /* ── Flip forward (next spread) ── */
  function flipForward() {
    if (flipping || current >= TOTAL - 1) return;
    flipping = true;

    const next = current + 1;

    // Leaf front = right page of CURRENT spread (what we're "turning away")
    leafFront.innerHTML = SPREADS[current][1];
    // Leaf back = left page of NEXT spread (what's revealed)
    leafBack.innerHTML = SPREADS[next][0];

    // Background immediately shows next spread
    bgLeft.innerHTML = SPREADS[next][0];
    bgRight.innerHTML = SPREADS[next][1];

    // Leaf starts on the RIGHT, rotates from its LEFT edge to the LEFT
    flipLeaf.style.removeProperty("transform");
    flipLeaf.style.transformOrigin = "left center";
    flipLeaf.style.left = "";
    flipLeaf.style.right = "0";
    flipLeaf.style.borderRadius = "0 12px 12px 0";
    leafFront.style.borderRadius = "0 12px 12px 0";
    leafBack.style.borderRadius = "12px 0 0 12px";

    // Force reflow so transition fires
    void flipLeaf.offsetWidth;

    flipLeaf.classList.add("animating");
    flipLeaf.classList.add("forward");

    flipLeaf.addEventListener(
      "transitionend",
      function onEnd() {
        flipLeaf.removeEventListener("transitionend", onEnd);
        current = next;
        renderStatic(current);
        updateNav();
        flipping = false;
      },
      { once: true }
    );
  }

  /* ── Flip backward (prev spread) ── */
  function flipBackward() {
    if (flipping || current <= 0) return;
    flipping = true;

    const prev = current - 1;

    // Leaf front = left page of CURRENT spread (what we're "turning back")
    leafFront.innerHTML = SPREADS[current][0];
    // Leaf back = right page of PREV spread (revealed)
    leafBack.innerHTML = SPREADS[prev][1];

    // Background immediately shows prev spread
    bgLeft.innerHTML = SPREADS[prev][0];
    bgRight.innerHTML = SPREADS[prev][1];

    // Leaf starts on the LEFT, rotates from its RIGHT edge to the RIGHT
    flipLeaf.style.removeProperty("transform");
    flipLeaf.style.transformOrigin = "right center";
    flipLeaf.style.right = "";
    flipLeaf.style.left = "0";
    flipLeaf.style.borderRadius = "12px 0 0 12px";
    leafFront.style.borderRadius = "12px 0 0 12px";
    leafBack.style.borderRadius = "0 12px 12px 0";

    void flipLeaf.offsetWidth;

    flipLeaf.classList.add("animating");
    flipLeaf.classList.add("backward");

    flipLeaf.addEventListener(
      "transitionend",
      function onEnd() {
        flipLeaf.removeEventListener("transitionend", onEnd);
        current = prev;
        renderStatic(current);
        updateNav();
        flipping = false;
      },
      { once: true }
    );
  }

  /* ── Button events ── */
  nextBtn.addEventListener("click", flipForward);
  prevBtn.addEventListener("click", flipBackward);

  /* ── Keyboard ── */
  document.addEventListener("keydown", (e) => {
    const inScrapbook = isInViewport(document.getElementById("scrapbook"));
    if (!inScrapbook) return;
    if (e.key === "ArrowRight") flipForward();
    if (e.key === "ArrowLeft") flipBackward();
  });

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  /* ── Touch / swipe ── */
  let touchX0 = 0;
  let touchY0 = 0;

  const bookWrapper = document.getElementById("book-wrapper");

  bookWrapper.addEventListener(
    "touchstart",
    (e) => {
      touchX0 = e.touches[0].clientX;
      touchY0 = e.touches[0].clientY;
    },
    { passive: true }
  );

  bookWrapper.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchX0;
      const dy = e.changedTouches[0].clientY - touchY0;
      // Only horizontal swipe (not a scroll)
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 48) {
        dx < 0 ? flipForward() : flipBackward();
      }
    },
    { passive: true }
  );

  /* ── Mouse drag (desktop) ── */
  let mouseX0 = 0;
  let dragging = false;

  bookWrapper.addEventListener("mousedown", (e) => {
    mouseX0 = e.clientX;
    dragging = true;
  });
  window.addEventListener("mouseup", (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - mouseX0;
    if (Math.abs(dx) > 60) {
      dx < 0 ? flipForward() : flipBackward();
    }
  });
})();

/* ───────────────────────────────────────────────────────────── 10. CONFETTI ENGINE ───────────────────────────────────────────────────────────── */
const confettiEngine = (function () {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return { start() {}, stop() {}, burst() {} };
  const ctx = canvas.getContext("2d");
  let pieces = [];
  let raf = null;
  let active = false;

  const COLORS = [
    "#F8BBD9",
    "#C9A96E",
    "#F48FB1",
    "#FFD6E7",
    "#E8C99A",
    "#FF8FAB",
    "#FFAFD2",
    "#FFB3CC",
  ];
  const SHAPES = ["rect", "circle", "ribbon"];

  function resize() {
    const parent = canvas.parentElement;
    canvas.width = parent.offsetWidth;
    canvas.height = parent.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  class Piece {
    constructor(burst = false) {
      this.x = burst ? canvas.width / 2 : Math.random() * canvas.width;
      this.y = burst ? canvas.height * 0.3 : -12;
      this.w = Math.random() * 11 + 5;
      this.h = Math.random() * 6 + 3;
      const speed = burst ? Math.random() * 8 + 3 : Math.random() * 2.4 + 0.8;
      const angle = burst ? Math.random() * Math.PI * 2 : 0;
      this.vx = burst ? Math.cos(angle) * speed : (Math.random() - 0.5) * 2.2;
      this.vy = burst ? Math.sin(angle) * speed - 4 : speed;
      this.grav = 0.12;
      this.rot = Math.random() * Math.PI * 2;
      this.rotV = (Math.random() - 0.5) * 0.22;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      this.alpha = 1;
      this.dA = burst ? 0.012 : 0.006;
    }

    update() {
      this.vy += this.grav;
      this.x += this.vx;
      this.y += this.vy;
      this.rot += this.rotV;
      this.alpha -= this.dA;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.fillStyle = this.color;
      if (this.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, this.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.shape === "ribbon") {
        ctx.fillRect(
          (-this.w * 1.8) / 2,
          -this.h / 2,
          this.w * 1.8,
          this.h / 2
        );
      } else {
        ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
      }
      ctx.restore();
    }

    dead() {
      return this.alpha <= 0 || this.y > canvas.height + 20;
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (active && Math.random() < 0.35) pieces.push(new Piece());
    pieces = pieces.filter((p) => !p.dead());
    pieces.forEach((p) => {
      p.update();
      p.draw();
    });
    if (pieces.length > 0 || active) raf = requestAnimationFrame(loop);
    else raf = null;
  }

  return {
    start() {
      if (active) return;
      active = true;
      if (!raf) raf = requestAnimationFrame(loop);
    },
    stop() {
      active = false;
    },
    burst(count = 80) {
      for (let i = 0; i < count; i++) pieces.push(new Piece(true));
      if (!raf) raf = requestAnimationFrame(loop);
    },
  };
})();

// Expose burst globally for wish submit
window.confettiBurst = (n) => confettiEngine.burst(n * 16);

// Auto-start rain when surprise section enters view
new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) confettiEngine.start();
    else confettiEngine.stop();
  },
  { threshold: 0.2 }
).observe(document.getElementById("surprise"));

/* ───────────────────────────────────────────────────────────── 11. GIFT BOX ───────────────────────────────────────────────────────────── */
(function initGift() {
  const giftBox = document.getElementById("gift-box");
  const emojiEl = document.getElementById("gift-emoji");
  const msg = document.getElementById("gift-message");
  if (!giftBox || !emojiEl || !msg) return;
  let opened = false;

  function open() {
    if (opened) return;
    opened = true;

    // Pop animation
    giftBox.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.3) rotate(-8deg)" },
        { transform: "scale(0.9) rotate(4deg)" },
        { transform: "scale(1.1)" },
        { transform: "scale(1)" },
      ],
      { duration: 600, easing: "cubic-bezier(0.34,1.56,0.64,1)" }
    );

    setTimeout(() => {
      emojiEl.textContent = "🎊";
      msg.classList.add("open");
      confettiEngine.burst(100);
    }, 300);
  }

  giftBox.addEventListener("click", open);
  giftBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
})();

/* ───────────────────────────────────────────────────────────── 12. PARALLAX — subtle depth on hero content ───────────────────────────────────────────────────────────── */
(function initParallax() {
  const heroContent = document.querySelector(".hero-content");
  if (!heroContent) return;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      const vH = window.innerHeight;
      if (y > vH * 0.8) return;
      const p = y / vH;
      heroContent.style.transform = "translateY(" + p * 40 + "px)";
      heroContent.style.opacity = String(Math.max(0, 1 - p * 1.2));
    },
    { passive: true }
  );
})();
/* =========================================================
   CUPANG STUDIO — edit your videos here
   title: one per language (en / ja / id)
   category: "anime", "realistic" or "ads" (UGC & ads)
   hero: true  -> also plays in the big video at the top
   ========================================================= */
const WORKS = [
  { id: "sakura-guardian",     title: { en: "Sakura Guardian", ja: "桜の守り人", id: "Penjaga Sakura" },                    category: "realistic", type: "t.real",      year: 2026, duration: "1:15", src: "./videos/sakura-guardian.mp4",     poster: "./videos/sakura-guardian.jpg",     hero: true },
  { id: "kai",                 title: { en: "Kai", ja: "カイ", id: "Kai" },                                             category: "anime",     type: "t.film",      year: 2026, duration: "1:05", src: "./videos/kai.mp4",                 poster: "./videos/kai.jpg",                 hero: true },
  { id: "kai-2",               title: { en: "Kai", ja: "カイ", id: "Kai" },                                             category: "anime",     type: "t.film",      year: 2026, duration: "0:37", src: "./videos/kai-2.mp4",               poster: "./videos/kai-2.jpg",               hero: true },
  { id: "3-hunters",           title: { en: "3 Hunters", ja: "3人のハンター", id: "3 Pemburu" },                            category: "anime",     type: "t.film",      year: 2026, duration: "2:07", src: "./videos/3-hunters.mp4",           poster: "./videos/3-hunters.jpg",           hero: true },
  { id: "until-the-next-life", title: { en: "Until the Next Life", ja: "来世まで", id: "Sampai Kehidupan Berikutnya" },   category: "realistic", type: "t.real",      year: 2026, duration: "3:57", src: "./videos/until-the-next-life.mp4", poster: "./videos/until-the-next-life.jpg", hero: false },
  { id: "keep-the-light-on",   title: { en: "Keep the Light On", ja: "灯りをともして", id: "Biarkan Lampu Tetap Menyala" }, category: "anime",     type: "t.film",      year: 2026, duration: "3:02", src: "./videos/keep-the-light-on.mp4",   poster: "./videos/keep-the-light-on.jpg",   hero: false },
  { id: "mirror-blade",        title: { en: "Mirror Blade", ja: "鏡の刃", id: "Pedang Cermin" },                       category: "realistic", type: "t.real",      year: 2026, duration: "2:25", src: "./videos/mirror-blade.mp4",        poster: "./videos/mirror-blade.jpg",        hero: true },
  { id: "kai-rein",            title: { en: "Kai & Rein", ja: "カイとレイン", id: "Kai & Rein" },                           category: "anime",     type: "t.film",      year: 2026, duration: "0:45", src: "./videos/kai-rein.mp4",            poster: "./videos/kai-rein.jpg",            hero: true },
  { id: "the-pink-arrow",      title: { en: "The Pink Arrow", ja: "ピンクの矢", id: "Panah Merah Muda" },              category: "realistic", type: "t.real",      year: 2026, duration: "2:21", src: "./videos/the-pink-arrow.mp4",      poster: "./videos/the-pink-arrow.jpg",      hero: true },
  { id: "arga-senja",          title: { en: "Arga & Senja", ja: "アルガとセンジャ", id: "Arga & Senja" },                   category: "anime",     type: "t.film",      year: 2026, duration: "3:07", src: "./videos/arga-senja.mp4",          poster: "./videos/arga-senja.jpg",          hero: false },
  { id: "akuza-one-swordsman", title: { en: "Akuza: One Swordsman", ja: "アクザ：ひとりの剣士", id: "Akuza: Sang Pendekar Pedang" }, category: "anime", type: "t.film", year: 2026, duration: "1:25", src: "./videos/akuza-one-swordsman.mp4", poster: "./videos/akuza-one-swordsman.jpg", hero: true },
  { id: "neon-ronin",          title: { en: "Neon Ronin", ja: "ネオン浪人", id: "Neon Ronin" },                             category: "anime",     type: "t.cinematic", year: 2026, duration: "0:12", src: "./videos/neon-ronin.mp4",          poster: "./videos/neon-ronin.jpg",          hero: true },
  { id: "saus-cupang",         title: { en: "Saus Cupang", ja: "サウス・チュパン", id: "Saus Cupang" },                    category: "ads",       type: "t.ad",        year: 2026, duration: "0:41", src: "./videos/saus-cupang.mp4",         poster: "./videos/saus-cupang.jpg",         hero: false },
];

// Creative partners shown in the moving strip
const PARTNERS = ["PixVerse", "WaveSpeed AI", "CapCut", "AZ8", "MiniMax"];

const I18N = {
  en: {
    "nav.works": "Works", "nav.about": "About", "nav.services": "Services", partners: "Creative partner", "nav.contact": "Contact",
    "hero.role": "AI Film Maker · Anime & Realistic Films · UGC / Ads", "hero.cta": "View all works", "hero.now": "Now playing",
    "works.title": "Works", "works.all": "All", "works.anime": "Anime", "works.realistic": "Realistic",
    "works.ads": "UGC / Ads", "empty.realistic": "Realistic films coming soon", "empty.ads": "UGC & ads coming soon", "empty.anime": "Anime films coming soon", "views": "views",
    "cat.anime": "Anime", "cat.realistic": "Realistic",
    "t.cinematic": "AI Cinematic Study", "t.film": "AI Anime Film", "t.podcast": "AI Character Podcast", "t.real": "AI Realistic Film", "t.ad": "AI Commercial",
    "works.viewall": "View all works", "works.archive": "All works",
    "about.kicker": "AI Video Creator · Indonesia",
    "about.p1": "I'm Cupang, the creator behind Cupang Studio. I make AI films and commercials, from intimate anime scenes to realistic action sequences.",
    "about.p2": "I often start with a single shot. I test how a change in lighting, a camera move or a character's expression shifts the mood. Then I build the rest of the film around that feeling.",
    "about.hire": "Hire me",
    "services.title": "Services",
    sv1t: "AI Video Creation", sv1d: "I create UGC, short films, feature films and commercials in any visual style, tailored to your audience.",
    sv2t: "Paid Collaborations", sv2d: "I create and publish sponsored posts on my social channels, showing your product in action through demos and original AI videos.",
    sv3t: "Creative AI Consulting", sv3d: "Learn to make AI videos with me. We'll use your idea to practice writing prompts, directing motion and editing the final cut.",
    "talk.kicker": "Available for projects and collaborations", "talk.title": "Let's talk", backtop: "Back to top",
  },
  ja: {
    "nav.works": "作品", "nav.about": "プロフィール", "nav.services": "サービス", partners: "クリエイティブパートナー", "nav.contact": "お問い合わせ",
    "hero.role": "AI映像クリエイター · アニメ＆リアル映像 · UGC・広告", "hero.cta": "すべての作品を見る", "hero.now": "再生中",
    "works.title": "作品", "works.all": "すべて", "works.anime": "アニメ", "works.realistic": "リアル",
    "works.ads": "UGC・広告", "empty.realistic": "リアル系作品は近日公開", "empty.ads": "UGC・広告作品は近日公開", "empty.anime": "アニメ作品は近日公開", "views": "回視聴",
    "cat.anime": "アニメ", "cat.realistic": "リアル",
    "t.cinematic": "AIシネマティック", "t.film": "AIアニメ映画", "t.podcast": "AIキャラクターポッドキャスト", "t.real": "AIリアル映画", "t.ad": "AIコマーシャル",
    "works.viewall": "すべての作品を見る", "works.archive": "すべての作品",
    "about.kicker": "AI映像クリエイター · インドネシア",
    "about.p1": "Cupang Studioのクリエイター、Cupangです。繊細なアニメのワンシーンからリアルなアクションまで、AI映画やCMを制作しています。",
    "about.p2": "制作はいつもワンショットから。光の変化、カメラの動き、キャラクターの表情でムードがどう変わるかを試し、その感覚を軸に作品全体を組み立てていきます。",
    "about.hire": "依頼する",
    "services.title": "サービス",
    sv1t: "AI映像制作", sv1d: "UGC、ショートフィルム、長編映画、CMを、ターゲットに合わせてあらゆるビジュアルスタイルで制作します。",
    sv2t: "有償コラボ", sv2d: "デモやオリジナルAI動画で商品の魅力を伝えるスポンサー投稿を、私のSNSで制作・公開します。",
    sv3t: "クリエイティブAIコンサルティング", sv3d: "一緒にAI動画づくりを学びましょう。あなたのアイデアを使って、プロンプト作成、動きの演出、最終編集まで練習します。",
    "talk.kicker": "プロジェクト・コラボのご依頼受付中", "talk.title": "話しましょう", backtop: "トップへ戻る",
  },
  id: {
    "nav.works": "Karya", "nav.about": "Tentang", "nav.services": "Layanan", partners: "Mitra kreatif", "nav.contact": "Kontak",
    "hero.role": "Pembuat Film AI · Film Anime & Realistis · UGC / Iklan", "hero.cta": "Lihat semua karya", "hero.now": "Sedang diputar",
    "works.title": "Karya", "works.all": "Semua", "works.anime": "Anime", "works.realistic": "Realistis",
    "works.ads": "UGC / Iklan", "empty.realistic": "Film realistis segera hadir", "empty.ads": "UGC & iklan segera hadir", "empty.anime": "Film anime segera hadir", "views": "kali ditonton",
    "cat.anime": "Anime", "cat.realistic": "Realistis",
    "t.cinematic": "Studi Sinematik AI", "t.film": "Film Anime AI", "t.podcast": "Podcast Karakter AI", "t.real": "Film AI Realistis", "t.ad": "Iklan AI",
    "works.viewall": "Lihat semua karya", "works.archive": "Semua karya",
    "about.kicker": "Kreator Video AI · Indonesia",
    "about.p1": "Aku Cupang, kreator di balik Cupang Studio. Aku bikin film dan iklan AI, dari adegan anime yang menyentuh sampai adegan aksi yang realistis.",
    "about.p2": "Aku sering mulai dari satu shot. Aku coba gimana perubahan cahaya, gerakan kamera, atau ekspresi karakter bisa mengubah suasana. Lalu sisa filmnya aku bangun dari rasa itu.",
    "about.hire": "Hubungi aku",
    "services.title": "Layanan",
    sv1t: "Pembuatan Video AI", sv1d: "Aku bikin UGC, film pendek, film panjang, dan iklan dengan gaya visual apa pun, disesuaikan dengan audiens kamu.",
    sv2t: "Kolaborasi Berbayar", sv2d: "Aku bikin dan posting konten sponsor di sosmedku, menampilkan produk kamu lewat demo dan video AI orisinal.",
    sv3t: "Konsultasi AI Kreatif", sv3d: "Belajar bikin video AI bareng aku. Kita pakai ide kamu buat latihan nulis prompt, mengarahkan gerakan, sampai edit hasil akhirnya.",
    "talk.kicker": "Terbuka untuk proyek dan kolaborasi", "talk.title": "Yuk ngobrol", backtop: "Kembali ke atas",
  },
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};
let lang = store.get("cs-lang") || "en";
if (!I18N[lang]) lang = "en";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const title = (w) => (typeof w.title === "string" ? w.title : w.title[lang] || w.title.en);

/* ---------- language ---------- */
function applyLang(l) {
  lang = l; store.set("cs-lang", l);
  document.documentElement.lang = l;
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$(".lang button").forEach((b) => b.classList.toggle("active", b.dataset.lang === l));
  $$(".card").forEach((card) => {
    const w = WORKS.find((x) => x.id === card.dataset.id);
    $(".sub", card).textContent = `${w.year} · ${t(w.type)}`;
    $("h3", card).textContent = title(w);
    $("img", card).alt = title(w);
  });
  if (typeof heroList !== "undefined" && heroList.length) $("#heroTitle").textContent = title(heroList[heroIndex]);
  const open = WORKS.find((x) => x.id === $("#player").dataset.id);
  if (open && !$("#player").hidden) {
    $("#playerTitle").textContent = title(open);
    $("#playerSub").textContent = `${open.year} · ${t(open.type)} · ${open.duration}`;
  }
  renderViews();
  if (typeof filter !== "undefined") applyFilter(filter);
}
$$(".lang button").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

/* ---------- nav ---------- */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
$("#menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
$$(".navLinks a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

/* ---------- marquee ---------- */
$("#marqueeRow").innerHTML = Array(4).fill(PARTNERS).flat().map((x) => `<span>${x}</span>`).join("");

/* ---------- hero slideshow ---------- */
const heroList = WORKS.filter((w) => w.hero);
const heroMedia = $("#heroMedia"), heroDots = $("#heroDots"), pauseBtn = $("#heroPause");
let heroIndex = 0, heroPaused = false;
const heroVideos = heroList.map((w, i) => {
  const v = document.createElement("video");
  v.muted = true; v.playsInline = true; v.preload = i === 0 ? "auto" : "none"; v.poster = w.poster;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
  v.addEventListener("ended", () => { if (!heroPaused) showHero(heroIndex + 1); });
  heroMedia.appendChild(v);
  const d = document.createElement("button");
  d.setAttribute("aria-label", title(w));
  d.addEventListener("click", () => showHero(i));
  heroDots.appendChild(d);
  return v;
});
function showHero(i) {
  heroIndex = (i + heroList.length) % heroList.length;
  heroVideos.forEach((v, j) => {
    const on = j === heroIndex;
    v.classList.toggle("on", on);
    if (on) {
      if (!v.src) v.src = heroList[j].src;
      v.currentTime = 0;
      if (!heroPaused) v.play().catch(() => {});
    } else v.pause();
  });
  $$("button", heroDots).forEach((d, j) => d.classList.toggle("on", j === heroIndex));
  $("#heroTitle").textContent = title(heroList[heroIndex]);
}
pauseBtn.addEventListener("click", () => {
  heroPaused = !heroPaused;
  pauseBtn.classList.toggle("paused", heroPaused);
  const v = heroVideos[heroIndex];
  heroPaused ? v.pause() : v.play().catch(() => {});
});
$("#heroPlay").addEventListener("click", () => openPlayer(heroList[heroIndex]));
if (heroList.length) showHero(0);

/* ---------- works: carousel + all-works panel ---------- */
const eye = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>`;
const cardHTML = (w) => `
  <article class="card" data-id="${w.id}" data-cat="${w.category}" tabindex="0">
    <div class="thumb">
      <img src="${w.poster}" alt="${title(w)}" loading="lazy">
      <video muted playsinline loop preload="none"></video>
      <span class="dur">${w.duration}</span>
      <span class="playBadge"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
    </div>
    <div class="cardMeta">
      <div><h3>${title(w)}</h3><span class="sub"></span></div>
      <span class="views" hidden>${eye}<span class="vc"></span></span>
    </div>
  </article>`;
const rail = $("#rail"), archiveGrid = $("#archiveGrid"), archive = $("#archive");
rail.innerHTML = WORKS.map(cardHTML).join("");
archiveGrid.innerHTML = WORKS.map(cardHTML).join("");
$("#workCount").textContent = `(${WORKS.length})`;

const canHover = matchMedia("(hover:hover)").matches;
$$(".card").forEach((card) => {
  const w = WORKS.find((x) => x.id === card.dataset.id);
  const v = $("video", card);
  if (canHover) {
    card.addEventListener("mouseenter", () => {
      if (!v.src) v.src = w.src;
      v.play().then(() => card.classList.add("previewing")).catch(() => {});
    });
    card.addEventListener("mouseleave", () => { v.pause(); card.classList.remove("previewing"); });
  }
  card.addEventListener("click", () => openPlayer(w));
  card.addEventListener("keydown", (e) => { if (e.key === "Enter") openPlayer(w); });
});

/* filters: the same choice applies to the carousel and the all-works panel */
let filter = "all";
function applyFilter(f) {
  filter = f;
  $$(".filters .pill").forEach((x) => x.classList.toggle("active", x.dataset.filter === f));
  [[rail, "#empty"], [archiveGrid, "#archiveEmpty"]].forEach(([box, emptySel]) => {
    let shown = 0;
    $$(".card", box).forEach((c) => {
      const show = f === "all" || c.dataset.cat === f;
      c.hidden = !show; if (show) shown++;
    });
    $(emptySel).hidden = shown > 0;
    $(emptySel).textContent = t(`empty.${f}`);
  });
  rail.parentElement.hidden = !$$(".card:not([hidden])", rail).length;
  rail.scrollTo({ left: 0 });
  updateArrows();
}
$$(".filters .pill").forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));

/* carousel arrows */
const prev = $("#railPrev"), next = $("#railNext");
function updateArrows() {
  prev.disabled = rail.scrollLeft < 10;
  next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 10;
}
const step = () => { const c = $(".card:not([hidden])", rail); return c ? c.offsetWidth + 28 : rail.clientWidth * 0.8; };
prev.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
next.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
rail.addEventListener("scroll", updateArrows, { passive: true });
addEventListener("resize", updateArrows);
rail.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") next.click();
  if (e.key === "ArrowLeft") prev.click();
});

/* all-works panel */
$("#openArchive").addEventListener("click", () => {
  archive.hidden = false; archive.scrollTop = 0; document.body.style.overflow = "hidden";
});
function closeArchive() { archive.hidden = true; document.body.style.overflow = ""; }
$("#archiveClose").addEventListener("click", closeArchive);

/* ---------- player ---------- */
const player = $("#player"), pv = $("#playerVideo");
function openPlayer(w) {
  pv.src = w.src; pv.poster = w.poster;
  $("#playerTitle").textContent = title(w);
  player.dataset.id = w.id;
  $("#playerSub").textContent = `${w.year} · ${t(w.type)} · ${w.duration}`;
  player.hidden = false; document.body.style.overflow = "hidden";
  heroVideos[heroIndex] && heroVideos[heroIndex].pause();
  pv.play().catch(() => {});
  countView(w.id);
}
function closePlayer() {
  pv.pause(); pv.removeAttribute("src"); pv.load();
  player.hidden = true; document.body.style.overflow = archive.hidden ? "" : "hidden";
  if (!heroPaused && heroVideos[heroIndex]) heroVideos[heroIndex].play().catch(() => {});
}
$("#playerClose").addEventListener("click", closePlayer);
player.addEventListener("click", (e) => { if (e.target === player) closePlayer(); });
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!player.hidden) closePlayer(); else if (!archive.hidden) closeArchive();
});

/* ---------- views counter ----------
   Live site: /api/views (needs Upstash Redis connected in Vercel).
   Local preview: simulated in this browser only.                     */
const isLocal = ["localhost", "127.0.0.1", "[::1]", ""].includes(location.hostname);
let VIEWS = {};
let viewsReady = false;
let demoViews = false; // preview pages without the /api/views function
const fmt = (n) => new Intl.NumberFormat(lang === "ja" ? "ja-JP" : lang === "id" ? "id-ID" : "en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

function renderViews() {
  if (!viewsReady) return;
  $$(".card").forEach((c) => {
    const el = $(".views", c);
    el.hidden = false;
    const n = VIEWS[c.dataset.id] || 0;
    $(".vc", el).textContent = `${fmt(n)} ${n === 1 && lang === "en" ? "view" : t("views")}`;
  });
}
async function loadViews() {
  if (isLocal) {
    VIEWS = JSON.parse(store.get("cs-demo-views") || "{}");
    viewsReady = true; return renderViews();
  }
  try {
    const r = await fetch(`/api/views?ids=${WORKS.map((w) => w.id).join(",")}`);
    if (r.status === 404) { demoViews = true; VIEWS = JSON.parse(store.get("cs-demo-views") || "{}"); viewsReady = true; return renderViews(); }
    if (!r.ok) return;
    VIEWS = await r.json(); viewsReady = true; renderViews();
  } catch { demoViews = true; VIEWS = JSON.parse(store.get("cs-demo-views") || "{}"); viewsReady = true; renderViews(); }
}
async function countView(id) {
  const key = `cs-seen-${id}`, last = Number(store.get(key) || 0);
  if (Date.now() - last < 6 * 60 * 60 * 1000) return; // 1 view per 6 hours per browser
  store.set(key, String(Date.now()));
  if (isLocal || demoViews) {
    VIEWS[id] = (VIEWS[id] || 0) + 1;
    store.set("cs-demo-views", JSON.stringify(VIEWS));
    return renderViews();
  }
  try {
    const r = await fetch(`/api/views?id=${encodeURIComponent(id)}`, { method: "POST" });
    if (r.ok) { const d = await r.json(); VIEWS[id] = d.views; viewsReady = true; renderViews(); }
  } catch {}
}

applyLang(lang);
applyFilter("all");
loadViews();

/* ==========================================================================
   GLORIA WIRYAJAYA — "THE PRESSROOM & STAGE" INTERACTIVE ENGINE
   ========================================================================== */

const EMAIL = "gloriawiryajayaaa123@gmail.com";
const WA_NUMBER = "6289513614132";

const I18N = {
  id: {
    rail_status: "Depok, ID · Open to Work",
    dock_stage: "Stage",
    dock_lab: "Copy Lab",
    dock_stories: "Stories",
    dock_archive: "Archive",
    dock_contact: "Contact",
    hero_role: "Digital Business · UNIMED (3,69)",
    hero_sub: "Campaign Planning, Social Listening, Copywriting & Press Release.",
    hero_scroll: "Scroll to enter ↓",
    lab_kicker: "Signature Process",
    lab_title: "From raw <em>insight</em> to campaign hook",
    lab_sub:
      "Geser slider di bawah untuk melihat bagaimana riset social listening di Threads & lapangan berubah menjadi sudut kampanye yang terasa dekat dan menghasilkan performa nyata.",
    lab_hint: "GESER SLIDER KIRI ↔ KANAN UNTUK MEMBANDINGKAN",
    decks_kicker: "Curated Decks",
    decks_title: "Three worlds of <em>work</em>",
    d1_sub: "Strategy, awareness & growth",
    d2_sub: "Reels, feeds & community",
    d3_sub: "Press release, festival & ops",
    st_kicker: "Featured Stories",
    st_title: "Kampanye pilihan dengan <em>dampak nyata</em>",
    ar_kicker: "Full Index",
    ar_title: "Arsip pengalaman <em>lengkap</em>",
    f_all: "All (7)",
    pr_kicker: "About Gloria",
    pr_title: "Bisnis Digital, <em>jurnalisme</em> &amp; storytelling.",
    pr_bio:
      "Lulusan S1 Bisnis Digital Universitas Negeri Medan (IPK 3,69) yang menggabungkan riset audiens, copywriting, press release, dan manajemen komunitas. Pengalaman lintas kampanye UMKM, Bank Indonesia Medan, logistik B2B, festival film, hingga pers kampus membiasakan saya bergerak rapi di bawah tenggat ketat.",
    edu_sub: "S1 Bisnis Digital · Agu 2022 – Mei 2026",
    edu_score: "3,69",
    bf_name_ph: "Misal: Budi — Tim Marketing",
    bf_msg_ph: "Halo Gloria, kami tertarik ngobrol soal...",
    sk_kicker: "Core Capabilities",
    tl_kicker: "Tools & Platforms",
    c_kicker: "Let’s Talk",
    c_title: "Siap menulis <em>kampanye</em> berikutnya?",
    c_sub:
      "Terbuka untuk peluang full-time, magang, maupun proyek kampanye. Kirim pesan langsung ke WhatsApp Gloria atau salin alamat email di bawah.",
    bf_name: "Nama / Brand",
    bf_topic: "Keperluan",
    bf_msg: "Pesan",
    bf_send: "Kirim Pesan via WhatsApp ↗",
    m_overview: "Ringkasan",
    m_highlights: "Eksekusi & Sorotan",
    m_tools: "Tools & Kanal",
    open_case: "Baca Dossier →",
    toast_copied: "Email berhasil disalin",
  },
  en: {
    rail_status: "Depok, ID · Open to Work",
    dock_stage: "Stage",
    dock_lab: "Copy Lab",
    dock_stories: "Stories",
    dock_archive: "Archive",
    dock_contact: "Contact",
    hero_role: "Digital Business · UNIMED (3.69)",
    hero_sub: "Campaign Planning, Social Listening, Copywriting & Press Release.",
    hero_scroll: "Scroll to enter ↓",
    lab_kicker: "Signature Process",
    lab_title: "From raw <em>insight</em> to campaign hook",
    lab_sub:
      "Drag the slider below to see how live social listening on Threads turns into a relatable campaign angle that drives measurable engagement.",
    lab_hint: "DRAG SLIDER LEFT ↔ RIGHT TO COMPARE",
    decks_kicker: "Curated Decks",
    decks_title: "Three worlds of <em>work</em>",
    d1_sub: "Strategy, awareness & growth",
    d2_sub: "Reels, feeds & community",
    d3_sub: "Press release, festival & ops",
    st_kicker: "Featured Stories",
    st_title: "Selected campaigns with <em>real impact</em>",
    ar_kicker: "Full Index",
    ar_title: "Complete experience <em>ledger</em>",
    f_all: "All (7)",
    pr_kicker: "About Gloria",
    pr_title: "Digital Business, <em>journalism</em> &amp; storytelling.",
    pr_bio:
      "Bachelor of Digital Business graduate from Universitas Negeri Medan (GPA 3.69) combining audience research, copywriting, press releases, and community engagement across MSME campaigns, Bank Indonesia Medan, B2B logistics, film festivals, and campus press.",
    edu_sub: "Bachelor of Digital Business · Aug 2022 – May 2026",
    edu_score: "3.69",
    bf_name_ph: "e.g. Alex — Marketing Team",
    bf_msg_ph: "Hi Gloria, we’d love to chat about...",
    sk_kicker: "Core Capabilities",
    tl_kicker: "Tools & Platforms",
    c_kicker: "Let’s Talk",
    c_title: "Ready to write the next <em>campaign</em>?",
    c_sub:
      "Open to full-time roles, internships, and campaign collaborations. Send a brief directly to Gloria’s WhatsApp or copy her email below.",
    bf_name: "Name / Brand",
    bf_topic: "Inquiry Type",
    bf_msg: "Message",
    bf_send: "Send Brief via WhatsApp ↗",
    m_overview: "Overview",
    m_highlights: "Key Execution",
    m_tools: "Tools & Channels",
    open_case: "Read Dossier →",
    toast_copied: "Email copied to clipboard",
  },
};

const LAB_CASES = {
  sanbercode: {
    rawBadge: { id: "01 · Social Listening (Threads)", en: "01 · Social Listening (Threads)" },
    copyBadge: { id: "02 · Final Campaign Angle", en: "02 · Final Campaign Angle" },
    rawQuote: {
      id: "“Jualan jalan, tapi tiap akhir bulan bingung uangnya lari ke mana. Mau catat rapi, baru lihat tabel aja udah pusing duluan.”",
      en: "“Sales are coming in, yet every month-end I don’t know where the cash went. Just opening a spreadsheet makes me tired.”",
    },
    copyQuote: {
      id: "“Laporan Keuangan Tanpa Ribet — karena waktu pemilik UMKM lebih berharga dipakai buat jualan, bukan pusing rekap angka.”",
      en: "“Stress-Free Financial Reports — because small business owners should spend time growing sales, not wrestling spreadsheets.”",
    },
    rawMeta: { id: "5+ topik tren · 10+ diskusi Threads", en: "5+ trending topics · 10+ Threads talks" },
    copyMeta: { id: "3.900 reach · 4,5% ER · 88 kunjungan profil", en: "3,900 reach · 4.5% ER · 88 profile visits" },
  },
  qris: {
    rawBadge: { id: "01 · Public Observation", en: "01 · Public Observation" },
    copyBadge: { id: "02 · Final Reels Narrative", en: "02 · Final Reels Narrative" },
    rawQuote: {
      id: "“Edukasi QRIS & literasi Rupiah sering disampaikan terlalu kaku seperti pengumuman resmi, jadi gampang di-skip audiens muda.”",
      en: "“QRIS & Rupiah literacy messages often sound like stiff announcements, so younger audiences scroll right past.”",
    },
    copyQuote: {
      id: "“3 seri Reels cepat & dekat dengan keseharian — mengenalkan QRIS yang praktis sekaligus Cinta, Bangga, Paham Rupiah.”",
      en: "“3 bite-sized Reels grounded in everyday life — showing how effortless QRIS is alongside practical Rupiah literacy.”",
    },
    rawMeta: { id: "Kompetisi Bank Indonesia Medan", en: "Bank Indonesia Medan Competition" },
    copyMeta: { id: "Top 20 / 200 tim · 7.000 views · 4.600 reach", en: "Top 20 / 200 teams · 7,000 views · 4,600 reach" },
  },
};

const PROJECTS = [
  {
    id: "sanbercode",
    num: "01",
    featured: true,
    cover: "assets/case-sanbercode.jpg",
    cats: ["campaign", "content"],
    tag: { id: "MSME Campaign", en: "MSME Campaign" },
    title: { id: "“Laporan Keuangan Tanpa Ribet”", en: "“Laporan Keuangan Tanpa Ribet”" },
    org: "Sanbercode × AsistenKonsultan",
    role: { id: "Campaign Planning, Social Listening & Content", en: "Campaign Planning, Social Listening & Content" },
    date: { id: "Sep – Des 2026", en: "Sep – Dec 2026" },
    metric: { id: "3.900 reach · 4,5% ER", en: "3,900 reach · 4.5% ER" },
    short: {
      id: "Kampanye 4 minggu di Instagram & Threads berbasis 5+ tren dan 10+ diskusi UMKM.",
      en: "4-week IG & Threads campaign built on 5+ trending topics and 10+ MSME discussions.",
    },
    metrics: [
      { v: "3.900", l: { id: "Reach", en: "Reach" } },
      { v: "4,5%", l: { id: "Engagement", en: "Engagement" } },
      { v: "88", l: { id: "Kunjungan Profil", en: "Profile Visits" } },
    ],
    overview: {
      id: "Kampanye awareness 4 minggu di Instagram dan Threads untuk mengenalkan AsistenKonsultan kepada pemilik UMKM.",
      en: "A 4-week awareness campaign on Instagram and Threads introducing AsistenKonsultan to MSME owners.",
    },
    points: {
      id: [
        "Merumuskan big idea dan 4 pilar strategi konten: POV, edukatif, problem-solution, dan soft selling.",
        "Memantau 5+ topik tren dan 10+ diskusi Threads tentang keuangan UMKM untuk diterjemahkan jadi ide konten.",
        "Mengelola interaksi komunitas lewat balasan komentar, DM, dan konten interaktif.",
      ],
      en: [
        "Defined the big idea and 4-pillar content strategy: POV, educational, problem-solution, and soft selling.",
        "Monitored 5+ trending topics and 10+ Threads discussions on MSME finance for content ideas.",
        "Managed community engagement through replies, DMs, and interactive formats.",
      ],
    },
    tools: ["Instagram", "Threads", "Social Listening", "Copywriting", "Content Calendar"],
  },
  {
    id: "qris-bi",
    num: "02",
    featured: true,
    cover: "assets/case-qris.jpg",
    cats: ["campaign", "content"],
    tag: { id: "Top 20 / 200", en: "Top 20 / 200" },
    title: { id: "QRIS Jelajah Indonesia", en: "QRIS Jelajah Indonesia" },
    org: "Bank Indonesia Medan",
    role: { id: "Content Creator", en: "Content Creator" },
    date: { id: "Agu 2024", en: "Aug 2024" },
    metric: { id: "7.000 views · 4.600 reach", en: "7,000 views · 4,600 reach" },
    short: {
      id: "Produksi 3 Instagram Reels edukasi QRIS & literasi Rupiah. Masuk Top 20 dari 200 tim.",
      en: "Produced 3 educational Reels on QRIS & Rupiah literacy. Ranked Top 20 of 200 teams.",
    },
    metrics: [
      { v: "Top 20", l: { id: "dari 200 Tim", en: "of 200 Teams" } },
      { v: "7.000", l: { id: "Views", en: "Views" } },
      { v: "4.600", l: { id: "Reach", en: "Accounts Reached" } },
    ],
    overview: {
      id: "Kampanye edukasi publik mengenai pembayaran digital QRIS dan literasi Rupiah bersama Bank Indonesia Medan.",
      en: "Public-education fintech campaign on QRIS and Rupiah literacy for Bank Indonesia Medan.",
    },
    points: {
      id: [
        "Terpilih dalam Top 20 dari total 200 tim peserta.",
        "Memproduksi 3 Instagram Reels edukatif seputar QRIS dan literasi Rupiah.",
        "Menjangkau 4.600 akun dengan total 7.000 tayangan.",
      ],
      en: [
        "Selected in the Top 20 out of 200 competing teams.",
        "Produced 3 educational Instagram Reels on QRIS and Rupiah literacy.",
        "Reached 4,600 accounts with 7,000 total views.",
      ],
    },
    tools: ["Instagram Reels", "Video Editing", "Storytelling", "Copywriting"],
  },
  {
    id: "pkm",
    num: "03",
    featured: true,
    cover: "assets/case-beeswax.jpg",
    cats: ["campaign", "content"],
    tag: { id: "4K Growth", en: "4K Growth" },
    title: { id: "Beeswax Wrap Promotion", en: "Beeswax Wrap Promotion" },
    org: "PKM Kewirausahaan",
    role: { id: "Social Media & Content Lead", en: "Social Media & Content Lead" },
    date: { id: "Mar – Agu 2024", en: "Mar – Aug 2024" },
    metric: { id: "4.000 followers / 5 bln", en: "4,000 followers / 5 mo" },
    short: {
      id: "Kelola medsos & edit video promosi produk ramah lingkungan hingga 4.000 followers.",
      en: "Managed social media & edited videos, growing Instagram to 4,000 followers in 5 months.",
    },
    metrics: [
      { v: "4.000", l: { id: "Followers IG", en: "IG Followers" } },
      { v: "5 bln", l: { id: "Durasi", en: "Duration" } },
      { v: "6+", l: { id: "Posts", en: "Posts" } },
    ],
    overview: {
      id: "Memimpin pengelolaan media sosial dan editing video tim dalam program PKM Kewirausahaan.",
      en: "Led social media direction and video editing for the PKM Kewirausahaan team.",
    },
    points: {
      id: [
        "Menumbuhkan akun Instagram hingga 4.000 followers dalam 5 bulan.",
        "Mengedit video promosi tim dengan tone visual ramah lingkungan.",
        "Mendesain 6+ postingan kampanye inti.",
      ],
      en: [
        "Grew Instagram to 4,000 followers in 5 months.",
        "Edited team promotional videos with cohesive eco-friendly visuals.",
        "Designed 6+ core campaign posts.",
      ],
    },
    tools: ["Instagram", "Video Editing", "Canva"],
  },
  {
    id: "infinity",
    num: "04",
    featured: false,
    cats: ["content"],
    tag: { id: "Branding", en: "Branding" },
    title: { id: "Infinity Logistics Medan", en: "Infinity Logistics Medan" },
    org: "Corporate Branding",
    role: { id: "Content Marketing", en: "Content Marketing" },
    date: { id: "Jan – Feb 2025", en: "Jan – Feb 2025" },
    metric: { id: "30 postingan IG", en: "30 IG posts" },
    short: {
      id: "Membuat dan mengelola 30 postingan IG untuk branding korporat.",
      en: "Created and managed 30 IG posts for corporate branding.",
    },
    metrics: [
      { v: "30", l: { id: "Postingan IG", en: "IG Posts" } },
      { v: "2 bln", l: { id: "Periode", en: "Duration" } },
    ],
    overview: {
      id: "Pengelolaan konten Instagram untuk branding korporat Infinity Logistics Medan.",
      en: "Instagram content creation focused on corporate branding for Infinity Logistics Medan.",
    },
    points: {
      id: [
        "Membuat dan mengelola 30 postingan Instagram dalam 2 bulan.",
        "Meningkatkan interaksi audiens lewat storytelling yang konsisten.",
      ],
      en: [
        "Created and managed 30 Instagram posts within 2 months.",
        "Helped increase audience engagement through consistent storytelling.",
      ],
    },
    tools: ["Instagram", "Canva", "Copywriting"],
  },
  {
    id: "ltff",
    num: "05",
    featured: false,
    cats: ["pr", "content"],
    tag: { id: "Festival", en: "Festival" },
    title: { id: "Lake Toba Film Festival", en: "Lake Toba Film Festival" },
    org: "Festival Marketing",
    role: { id: "Content Marketing", en: "Content Marketing" },
    date: { id: "Jan – Mei 2024", en: "Jan – May 2024" },
    metric: { id: "+20% engagement", en: "+20% engagement" },
    short: {
      id: "Konten mingguan, host live session bareng narasumber, dan laporan performa.",
      en: "Weekly content, live-session hosting with speakers, and performance reporting.",
    },
    metrics: [
      { v: "+20%", l: { id: "Engagement", en: "Engagement" } },
      { v: "+130", l: { id: "Followers Baru", en: "New Followers" } },
    ],
    overview: {
      id: "Produksi konten mingguan dan host sesi live selama rangkaian Lake Toba Film Festival.",
      en: "Weekly content production and live-session hosting for Lake Toba Film Festival.",
    },
    points: {
      id: [
        "Merencanakan dan memproduksi konten mingguan (Photoshop, Canva, video).",
        "Memandu sesi live dan berkolaborasi dengan narasumber.",
        "Menambah 130 followers dan menaikkan engagement 20% melalui analisis laporan.",
      ],
      en: [
        "Planned and produced weekly content (Photoshop, Canva, video).",
        "Hosted live sessions and collaborated with guest speakers.",
        "Grew followers by 130 and engagement by 20% through report analysis.",
      ],
    },
    tools: ["Photoshop", "Canva", "Video Editing", "Instagram Live", "Reporting"],
  },
  {
    id: "pers",
    num: "06",
    featured: false,
    cats: ["pr"],
    tag: { id: "Journalism", en: "Journalism" },
    title: { id: "Pers Mahasiswa Kreatif Unimed", en: "Pers Mahasiswa Kreatif Unimed" },
    org: "Campus Press",
    role: { id: "Jurnalis", en: "Journalist" },
    date: { id: "Des 2022 – 2025", en: "Dec 2022 – 2025" },
    metric: { id: "3+ rilis / bln", en: "3+ releases / mo" },
    short: {
      id: "Menulis 3+ press release bulanan, desain 10+ poster promosi, dan foto dokumentasi.",
      en: "Wrote 3+ monthly press releases, designed 10+ posters, and captured event photos.",
    },
    metrics: [
      { v: "3+", l: { id: "Rilis / Bulan", en: "Releases / Mo" } },
      { v: "10+", l: { id: "Poster Promosi", en: "Posters" } },
    ],
    overview: {
      id: "Liputan rutin acara kampus melalui press release, poster promosi, dan fotografi.",
      en: "Campus event coverage via press releases, promotional posters, and photography.",
    },
    points: {
      id: [
        "Menulis 3+ press release setiap bulan untuk acara kampus.",
        "Mendesain 10+ poster promosi publikasi.",
        "Mengambil foto dokumentasi untuk kebutuhan publikasi.",
      ],
      en: [
        "Wrote 3+ press releases monthly for campus events.",
        "Designed 10+ promotional posters.",
        "Captured event photos for official publications.",
      ],
    },
    tools: ["Press Release Writing", "Canva", "Photography", "Word"],
  },
  {
    id: "film",
    num: "07",
    featured: false,
    cats: ["pr"],
    tag: { id: "Film Ops", en: "Film Ops" },
    title: { id: "Film “Hotel Siantar Berdarah”", en: "Film “Hotel Siantar Berdarah”" },
    org: "Film Production",
    role: { id: "Project Management", en: "Project Management" },
    date: { id: "Mei 2024", en: "May 2024" },
    metric: { id: "Workflow & Docs", en: "Workflow & Docs" },
    short: {
      id: "Menyiapkan dan mengelola dokumen proyek di Word, Excel, dan Canva.",
      en: "Prepared and managed project documents in Word, Excel, and Canva.",
    },
    metrics: [
      { v: "3", l: { id: "Core Tools", en: "Core Tools" } },
      { v: "1", l: { id: "Film Production", en: "Film Production" } },
    ],
    overview: {
      id: "Pengelolaan dokumen produksi untuk merapikan alur kerja tim film.",
      en: "Managed core production documentation to streamline the film crew workflow.",
    },
    points: {
      id: [
        "Menyiapkan dan mengelola dokumen proyek menggunakan Word, Excel, dan Canva.",
        "Merapikan koordinasi alur kerja proyek.",
      ],
      en: [
        "Prepared and maintained project documents in Word, Excel, and Canva.",
        "Streamlined overall project workflow.",
      ],
    },
    tools: ["Microsoft Word", "Microsoft Excel", "Canva", "Project Management"],
  },
];

let lang = "id";
let labKey = "sanbercode";
let filter = "all";
let openId = null;

// Preloader hide quickly
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("is-done");
  }, 550);
});

/* Insight -> Copy Interactive Slider */
const compareRange = document.getElementById("compareRange");
const copyLayer = document.getElementById("copyLayer");
const compareHandle = document.getElementById("compareHandle");
const labTabs = document.querySelectorAll(".lab-tab");

function setSliderPos(pct) {
  copyLayer.style.clipPath = `inset(0 0 0 ${pct}%)`;
  compareHandle.style.left = `${pct}%`;
}

function renderLab() {
  const data = LAB_CASES[labKey];
  document.getElementById("rawBadge").textContent = data.rawBadge[lang];
  document.getElementById("copyBadge").textContent = data.copyBadge[lang];
  document.getElementById("rawQuote").textContent = data.rawQuote[lang];
  document.getElementById("copyQuote").textContent = data.copyQuote[lang];
  document.getElementById("rawMeta").textContent = data.rawMeta[lang];
  document.getElementById("copyMeta").textContent = data.copyMeta[lang];
}

compareRange.addEventListener("input", (e) => setSliderPos(e.target.value));
labTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    labKey = btn.dataset.lab;
    labTabs.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderLab();
  });
});

/* Render Featured Visual Stories */
const storiesGrid = document.getElementById("storiesGrid");
function renderStories() {
  const featured = PROJECTS.filter((p) => p.featured);
  storiesGrid.innerHTML = featured
    .map(
      (p) => `
      <button type="button" class="story-card" data-open="${p.id}">
        <div class="story-img-wrap">
          <img src="${p.cover}" alt="${p.title[lang]}" loading="lazy" />
          <span class="story-pill">${p.tag[lang]}</span>
        </div>
        <div class="story-body">
          <div>
            <div class="story-org">${p.org}</div>
            <h3 class="story-title">${p.title[lang]}</h3>
            <p class="story-desc">${p.short[lang]}</p>
          </div>
          <div class="story-foot">
            <span class="metric">${p.metric[lang]}</span>
            <span>${I18N[lang].open_case}</span>
          </div>
        </div>
      </button>
    `
    )
    .join("");
  bindModalTriggers(storiesGrid);
}

/* Render Full Career Ledger */
const ledger = document.getElementById("ledger");
const filterBtns = document.querySelectorAll(".fp");
function renderLedger() {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cats.includes(filter));
  ledger.innerHTML = list
    .map(
      (p) => `
      <button type="button" class="ledger-row" data-open="${p.id}">
        <span class="lr-num">${p.num}</span>
        <div>
          <div class="lr-title">${p.title[lang]}</div>
          <div class="lr-org">${p.org}</div>
        </div>
        <div class="lr-role">${p.role[lang]}</div>
        <div class="lr-metric">${p.metric[lang]}</div>
        <div class="lr-date">${p.date[lang]}</div>
      </button>
    `
    )
    .join("");
  bindModalTriggers(ledger);
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderLedger();
  });
});

document.querySelectorAll("[data-jump]").forEach((deck) => {
  deck.addEventListener("click", () => {
    filter = deck.dataset.jump;
    filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === filter));
    renderLedger();
    document.getElementById("archive").scrollIntoView({ behavior: "smooth" });
  });
});

/* Modal */
const modalBg = document.getElementById("modalBg");
const modalKicker = document.getElementById("modalKicker");
const modalClose = document.getElementById("modalClose");
const modalBody = document.getElementById("modalBody");

function renderModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const d = I18N[lang];
  modalKicker.textContent = `${p.tag[lang]} · ${p.date[lang]}`;
  const coverHtml = p.cover ? `<img src="${p.cover}" alt="${p.title[lang]}" class="modal-cover" />` : "";
  modalBody.innerHTML = `
    ${coverHtml}
    <h3 class="modal-title" id="modalTitle">${p.title[lang]}</h3>
    <p class="modal-org">${p.org} — ${p.role[lang]}</p>
    <div class="modal-metrics">
      ${p.metrics.map((m) => `<div class="mm-box"><strong>${m.v}</strong><span>${m.l[lang]}</span></div>`).join("")}
    </div>
    <div class="modal-sec">
      <h4>${d.m_overview}</h4>
      <p>${p.overview[lang]}</p>
    </div>
    <div class="modal-sec">
      <h4>${d.m_highlights}</h4>
      <ul class="modal-list">${p.points[lang].map((pt) => `<li>${pt}</li>`).join("")}</ul>
    </div>
    <div class="modal-sec">
      <h4>${d.m_tools}</h4>
      <div class="light-chips" style="margin:0;">
        ${p.tools.map((t) => `<span class="l-chip" style="background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.14);color:#e2e8f0;">${t}</span>`).join("")}
      </div>
    </div>
  `;
}

function bindModalTriggers(root) {
  root.querySelectorAll("[data-open]").forEach((el) => {
    el.addEventListener("click", () => {
      openId = el.dataset.open;
      renderModal(openId);
      modalBg.classList.add("is-open");
      modalBg.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      modalClose.focus();
    });
  });
}

function closeModal() {
  openId = null;
  modalBg.classList.remove("is-open");
  modalBg.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

modalClose.addEventListener("click", closeModal);
modalBg.addEventListener("click", (e) => {
  if (e.target === modalBg) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalBg.classList.contains("is-open")) closeModal();
});

/* Scroll Parallax + Dual-Zone Dock / Top Rail Flip */
const heroStage = document.getElementById("stage");
const heroBg = document.getElementById("heroBg");
const heroType = document.getElementById("heroType");
const heroPortrait = document.getElementById("heroPortrait");
const lightZone = document.getElementById("lightZone");
const topRail = document.getElementById("topRail");
const dock = document.getElementById("dock");
const dockLinks = document.querySelectorAll(".dock-link");

function onScroll() {
  const y = window.scrollY;
  const h = heroStage.offsetHeight;
  const p = Math.min(1, Math.max(0, y / h));

  heroBg.style.transform = `scale(${1.1 + p * 0.08}) translate3d(0, ${p * 32}px, 0)`;
  heroType.style.transform = `translate3d(-50%, ${p * 115}px, 0) scale(${1 - p * 0.08})`;
  heroType.style.opacity = String(1 - p * 0.85);
  heroPortrait.style.transform = `translate3d(-50%, ${p * -28}px, 0) scale(${1 + p * 0.05})`;

  const lr = lightZone.getBoundingClientRect();
  topRail.classList.toggle("is-light", lr.top < 70);
  dock.classList.toggle("is-light", lr.top < window.innerHeight - 90);

  const ids = ["stage", "lab", "stories", "archive", "contact"];
  let current = "stage";
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 260) current = id;
  }
  dockLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.dock === current));
}

window.addEventListener("scroll", onScroll, { passive: true });

/* Reveal Observer */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* Language Toggle */
const langBtn = document.getElementById("langBtn");
langBtn.addEventListener("click", () => {
  lang = lang === "id" ? "en" : "id";
  document.documentElement.lang = lang;
  langBtn.textContent = lang.toUpperCase();
  const d = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (d[k]) el.textContent = d[k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.dataset.i18nHtml;
    if (d[k]) el.innerHTML = d[k];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const k = el.dataset.i18nPh;
    if (d[k]) el.placeholder = d[k];
  });
  renderLab();
  renderStories();
  renderLedger();
  if (openId) renderModal(openId);
});

/* Copy Email & WhatsApp Brief Form */
const toast = document.getElementById("toast");
let toastTimer;
document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = EMAIL;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  toast.textContent = I18N[lang].toast_copied;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-show"), 2200);
});

document.getElementById("waForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("bfName").value.trim();
  const topic = document.getElementById("bfTopic").value.trim();
  const msg = document.getElementById("bfMsg").value.trim();
  const text = `Halo Gloria, saya ${name}${topic ? ` (${topic})` : ""}.\n\n${msg}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

/* Initial Render */
setSliderPos(50);
renderLab();
renderStories();
renderLedger();
onScroll();

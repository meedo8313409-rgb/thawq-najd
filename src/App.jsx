import { useState } from "react";

const MENU = {
  "المقبلات والشوربات": [
    { name: "سمبوسك لحم (4 قطع)", price: 80 },
    { name: "سمبوسك جبن (4 قطع)", price: 60 },
    { name: "ملوخية", price: 70 },
    { name: "سحاوي جبن", price: 40 },
    { name: "دقوس", price: 20 },
    { name: "طحينة", price: 30 },
    { name: "شوربة كريمة دجاج", price: 130 },
    { name: "شوربة عدس", price: 55 },
    { name: "شوربة لسان عصفور", price: 40 },
    { name: "شوربة مرق لحم", price: 35 },
    { name: "سلطة خضرا", price: 30 },
    { name: "أي طبق سلطة كبير", price: 30 },
    { name: "باذنجانية / روسية / كول سلو", price: 50 },
    { name: "خيار بالروب (جاجيك)", price: null },
    { name: "شمندر (شولدر)", price: null },
  ],
  "الأطباق الرئيسية": [
    { name: "مندي لحم", price: 380 },
    { name: "كبسة لحم", price: 400 },
    { name: "مضغوط لحم", price: 400 },
    { name: "زربيان لحم", price: 410 },
    { name: "كابلي لحم", price: 410 },
    { name: "مندي دجاج (كاملة)", price: 350 },
    { name: "مندي دجاج (نص)", price: 175 },
    { name: "كبسة دجاج (كاملة)", price: 390 },
    { name: "كبسة دجاج (نص)", price: 195 },
    { name: "زربيان دجاج (كاملة)", price: 400 },
    { name: "زربيان دجاج (نص)", price: 200 },
    { name: "مضغوط دجاج (كاملة)", price: 390 },
    { name: "مضغوط دجاج (نص)", price: 195 },
    { name: "ملوثة مندي لحم", price: 450 },
    { name: "ملولة مندي دجاج", price: 250 },
    { name: "قرصان", price: 60 },
    { name: "جريش", price: 60 },
    { name: "مرفوق لحم", price: 450 },
    { name: "مرفوق خضار", price: 250 },
    { name: "ورق عنب", price: 70 },
  ],
  "الإفطار الصباحي": [
    { name: "تشريب بالقلاء بالدهن", price: 180 },
    { name: "مخلمة لحم", price: 180 },
    { name: "مخلمة بدون لحم (شكشوكة)", price: 120 },
    { name: "جلي فراي لحم (حميسة)", price: 180 },
    { name: "كباب عروق (4 قطع للنفر)", price: 150 },
    { name: "بيض مع عروق", price: 150 },
    { name: "بيض بأنواعه", price: 100 },
  ],
};

const CATEGORIES = Object.keys(MENU);

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const [activeCat, setActiveCat] = useState(CATEGORIES[0]);

  return (
    <div dir="rtl" style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Tajawal:wght@400;500;700;900&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        html { scroll-behavior: smooth; }
        #menu, #about, #contact { scroll-margin-top: 90px; }

        .pattern-row { display: flex; justify-content: center; gap: 14px; }
        .pattern-x { font-size: 0.9rem; color: #C9A227; opacity: 0.8; }
        .pattern-x:nth-child(3n) { color: #6B1E23; }

        .menu-tab {
          font-family: 'Tajawal', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          padding: 10px 20px;
          border: 1px solid #E4D3B8;
          background: #FBF3E7;
          color: #6b6250;
          cursor: pointer;
          border-radius: 999px;
          transition: all 0.2s ease;
        }
        .menu-tab.active { background: #6B1E23; color: #FBF3E7; border-color: #6B1E23; }
        .menu-tab:focus-visible, .btn-primary:focus-visible { outline: 2px solid #C9A227; outline-offset: 3px; }

        .dish-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 4px;
          border-bottom: 1px dashed #E4D3B8;
        }
        .dish-row:last-child { border-bottom: none; }

        .btn-primary {
          font-family: 'Tajawal', sans-serif;
          font-weight: 700;
          background: #6B1E23;
          color: #FBF3E7;
          border: none;
          padding: 14px 32px;
          border-radius: 999px;
          cursor: pointer;
          font-size: 1rem;
          text-decoration: none;
          display: inline-block;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .btn-primary:hover { background: #521219; transform: translateY(-1px); }

        .contact-card {
          background: #FFFDF9;
          border: 1px solid #E4D3B8;
          border-radius: 14px;
          padding: 24px;
          text-align: center;
        }

        @media (max-width: 640px) {
          .hero-title { font-size: 2.4rem !important; }
          .menu-tabs { gap: 6px !important; }
          .menu-tab { padding: 8px 14px !important; font-size: 0.9rem !important; }
        }
      `}</style>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <span style={styles.brand}>ذوق نجد</span>
          <nav style={styles.nav}>
            <button style={styles.navLink} onClick={() => scrollToSection("menu")}>القائمة</button>
            <button style={styles.navLink} onClick={() => scrollToSection("about")}>عن المطعم</button>
            <button style={styles.navLink} onClick={() => scrollToSection("contact")}>تواصل معنا</button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section style={styles.hero}>
        <p style={styles.eyebrow}>مطبخ خليجي أصيل · مندي · كبسة · زربيان</p>
        <h1 className="hero-title" style={styles.heroTitle}>ذوق نجد</h1>
        <p style={styles.heroSub}>
          نفس نكهة الديرة، تُطهى على طريقتها الأصلية وتُقدَّم بحفاوة.
        </p>
        <button className="btn-primary" style={{ marginTop: "26px", border: "none" }} onClick={() => scrollToSection("menu")}>
          شاهد القائمة
        </button>
        <div className="pattern-row" style={{ marginTop: "44px" }}>
          {Array.from({ length: 15 }).map((_, i) => (
            <span className="pattern-x" key={i}>✳</span>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section id="menu" style={styles.section}>
        <h2 style={styles.sectionTitle}>القائمة</h2>
        <div className="menu-tabs" style={styles.menuTabs}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`menu-tab ${activeCat === cat ? "active" : ""}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={styles.menuList}>
          {MENU[activeCat].map((dish) => (
            <div className="dish-row" key={dish.name}>
              <span style={styles.dishName}>{dish.name}</span>
              <span style={styles.dishPrice}>{dish.price ? `${dish.price} ج.م` : "—"}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" style={{ ...styles.section, background: "#F5EAD9" }}>
        <div style={styles.aboutGrid}>
          <div>
            <h2 style={styles.sectionTitle}>عن المطعم</h2>
            <p style={styles.aboutText}>
              في "ذوق نجد" نقدّم مطبخاً خليجياً أصيلاً، من المندي المطهو ببطء
              فوق الفحم إلى الكبسة والزربيان بحبة أرز طويلة معطّرة بالبهارات
              النجدية التقليدية.
            </p>
            <p style={styles.aboutText}>
              نحرص على أن يشعر كل ضيف بضيافة أهل نجد؛ من طبق الشوربة الأول
              إلى آخر رشفة قهوة عربية.
            </p>
          </div>
          <div style={styles.aboutCard}>
            <p style={styles.aboutStat}> عربي · شواء · سعودي </p>
            <p style={styles.aboutStatLabel}>مطابخ نقدّمها بنكهتها الأصلية</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={styles.section}>
        <h2 style={styles.sectionTitle}>تواصل معنا</h2>
        <div style={styles.contactGrid}>
          <div className="contact-card">
            <p style={styles.contactLabel}>📍 الموقع</p>
            <p style={styles.contactValue}>الدقي، ميدان سليمان جوهر، الجيزة</p>
          </div>
          <div className="contact-card">
            <p style={styles.contactLabel}>🕐 أوقات الدوام</p>
            <p style={styles.contactValue}>يومياً من الساعة 8 صباحاً حتى 1 بعد منتصف الليل</p>
          </div>
          <div className="contact-card">
            <p style={styles.contactLabel}>📞 للطلب والحجز</p>
            <a href="httos://www.snapchat.com/add/tastofnajd" target="_blank" rel="noopener noreferrer" className="contact-card" style={{textDecoration:"none" , display:"block" }} >
             <p style={styles.contactLabel}> سنابشات </p>
             <p style={styles.contactValue}>@tastofnajd</p>
            </a>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <p style={{ margin: 0 }}>حقوق النشر © ذوق نجد 2026</p>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "'Tajawal', sans-serif",
    background: "#FBF3E7",
    color: "#2B211B",
    minHeight: "100vh",
  },
  header: {
    borderBottom: "1px solid #E4D3B8",
    position: "sticky",
    top: 0,
    background: "rgba(251,243,231,0.94)",
    backdropFilter: "blur(6px)",
    zIndex: 10,
  },
  headerInner: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    fontFamily: "'Aref Ruqaa', serif",
    fontWeight: 700,
    fontSize: "1.8rem",
    color: "#6B1E23",
  },
  nav: { display: "flex", gap: "22px" },
  navLink: {
    color: "#2B211B",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontWeight: 500,
    fontSize: "0.95rem",
    fontFamily: "'Tajawal', sans-serif",
    padding: 0,
  },
  hero: {
    maxWidth: "700px",
    margin: "0 auto",
    padding: "90px 24px 60px",
    textAlign: "center",
  },
  eyebrow: {
    color: "#C9A227",
    fontWeight: 700,
    letterSpacing: "0.5px",
    marginBottom: "16px",
    fontSize: "0.95rem",
  },
  heroTitle: {
    fontFamily: "'Aref Ruqaa', serif",
    fontWeight: 700,
    fontSize: "4rem",
    lineHeight: 1.15,
    margin: "0 0 20px",
    color: "#6B1E23",
  },
  heroSub: {
    fontSize: "1.1rem",
    color: "#544c3c",
    lineHeight: 1.8,
    maxWidth: "480px",
    margin: "0 auto",
  },
  section: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "70px 24px",
  },
  sectionTitle: {
    fontFamily: "'Aref Ruqaa', serif",
    fontWeight: 700,
    fontSize: "2.4rem",
    textAlign: "center",
    marginBottom: "36px",
    color: "#6B1E23",
  },
  menuTabs: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },
  menuList: {
    background: "#FFFDF9",
    border: "1px solid #E4D3B8",
    borderRadius: "14px",
    padding: "10px 20px",
  },
  dishName: { fontWeight: 500, fontSize: "1rem" },
  dishPrice: { color: "#6B1E23", fontWeight: 700, fontSize: "0.95rem" },
  aboutGrid: {
    display: "grid",
    gridTemplateColumns: "1.4fr 1fr",
    gap: "40px",
    alignItems: "center",
  },
  aboutText: { color: "#544c3c", lineHeight: 1.9, fontSize: "1rem" },
  aboutCard: {
    background: "#6B1E23",
    color: "#FBF3E7",
    borderRadius: "16px",
    padding: "36px 24px",
    textAlign: "center",
  },
  aboutStat: {
    fontFamily: "'Aref Ruqaa', serif",
    fontSize: "1.6rem",
    fontWeight: 700,
    margin: 0,
    color: "#C9A227",
  },
  aboutStatLabel: { margin: "10px 0 0", fontSize: "0.95rem" },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
  },
  contactLabel: { color: "#C9A227", fontWeight: 700, marginBottom: "8px" },
  contactValue: { fontSize: "0.95rem", color: "#2B211B", lineHeight: 1.7 },
  footer: {
    background: "#2B211B",
    color: "#c9c2ac",
    textAlign: "center",
    padding: "24px",
    fontSize: "0.9rem",
  },
};

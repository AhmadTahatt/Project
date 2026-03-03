import { useEffect, useState } from 'react'

const skills = [
  { id: 1, name: "HTML", icon: "🌐", category: "Frontend", level: 95 },
  { id: 2, name: "CSS", icon: "🎨", category: "Frontend", level: 90 },
  { id: 3, name: "JavaScript", icon: "⚡", category: "Frontend", level: 92 },
  { id: 4, name: "React", icon: "⚛️", category: "Frontend", level: 88 },
  { id: 5, name: "Node.js", icon: "🟢", category: "Backend", level: 85 },
  { id: 6, name: "C++", icon: "⚙️", category: "Systems", level: 80 },
  { id: 7, name: "C#", icon: "🔷", category: "Systems", level: 78 },
  { id: 8, name: "SQL", icon: "🗄️", category: "Database", level: 83 },
  { id: 9, name: "MongoDB", icon: "🍃", category: "Database", level: 82 },
]

const projects = [
  {
    id: 1,
    name: "ShopSphere",
    strThumb: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
    category: "Full Stack",
    tech: ["React", "Node.js", "MongoDB"],
    description: "Full-featured e-commerce platform with auth, cart, and payment integration.",
  },
  {
    id: 2,
    name: "TaskFlow",
    strThumb: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
    category: "Full Stack",
    tech: ["React", "Node.js", "SQL"],
    description: "Real-time project management tool with drag-and-drop boards and team collaboration.",
  },
  {
    id: 3,
    name: "DataPulse",
    strThumb: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    category: "Backend",
    tech: ["Node.js", "MongoDB", "SQL"],
    description: "Analytics dashboard that aggregates and visualizes complex datasets in real time.",
  },
  {
    id: 4,
    name: "DevBlog",
    strThumb: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=300&fit=crop",
    category: "Frontend",
    tech: ["React", "CSS", "HTML"],
    description: "Minimalist developer blog with markdown support, dark mode and SEO optimization.",
  },
  {
    id: 5,
    name: "ChatBridge",
    strThumb: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=400&h=300&fit=crop",
    category: "Full Stack",
    tech: ["Node.js", "React", "MongoDB"],
    description: "WebSocket-powered real-time chat app with rooms, file sharing and message history.",
  },
  {
    id: 6,
    name: "AlgoVault",
    strThumb: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=300&fit=crop",
    category: "Systems",
    tech: ["C++", "C#"],
    description: "Visualizer for sorting and graph algorithms — built for learning and interview prep.",
  },
]

const categories = ["All", "Full Stack", "Frontend", "Backend", "Systems"]

function ProjectDetails({ project, close }) {
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => (document.body.style.overflow = "")
  }, [])

  return (
    <div style={styles.overlay} onClick={close}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={close}>✕</button>
        <img src={project.strThumb} alt={project.name} style={styles.modalImg} />
        <div style={styles.modalBody}>
          <div style={styles.modalCategory}>{project.category}</div>
          <h2 style={styles.modalTitle}>{project.name}</h2>
          <p style={styles.modalDesc}>{project.description}</p>
          <div style={styles.techRow}>
            {project.tech.map((t, i) => (
              <span key={i} style={styles.techBadge}>{t}</span>
            ))}
          </div>
          <div style={styles.modalActions}>
            <button style={styles.primaryBtn}>View Live ↗</button>
            <button style={styles.ghostBtn}>GitHub →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [projects_, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [activeSection, setActiveSection] = useState("projects")

  useEffect(() => {
    setProjects(projects)
  }, [])

  const filtered = projects_.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = selectedCategory === "All" || p.category === selectedCategory
    return matchSearch && matchCat
  })

  return (
    <div style={styles.root}>
      {/* ── NAV ── */}
      <nav style={styles.nav}>
        <span style={styles.logo}>AT<span style={styles.logoDot}>.</span></span>
        <div style={styles.navLinks}>
          {["projects", "skills", "contact"].map((s) => (
            <button
              key={s}
              style={{ ...styles.navBtn, ...(activeSection === s ? styles.navBtnActive : {}) }}
              onClick={() => setActiveSection(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </nav>

      <div style={styles.container}>

        {/* ── HERO ── */}
        <header style={styles.hero}>
          <div style={styles.heroTag}>Full Stack Developer</div>
          <h1 style={styles.heroTitle}>
            Ahmad<br /><span style={styles.heroAccent}>Tahat</span>
          </h1>
          <p style={styles.heroSub}>
            I build fast, clean, and scalable web experiences — from pixel-perfect UIs to robust server architectures.
          </p>
          <div style={styles.heroBtns}>
            <button style={styles.primaryBtn} onClick={() => setActiveSection("projects")}>See My Work ↓</button>
            <button style={styles.ghostBtn} onClick={() => setActiveSection("contact")}>Get In Touch</button>
          </div>
        </header>

        {/* ── PROJECTS ── */}
        {activeSection === "projects" && (
          <section>
            <h2 style={styles.sectionTitle}>Projects</h2>

            <div style={styles.filterRow}>
              <input
                type="text"
                style={styles.searchInput}
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                style={styles.select}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((cat, i) => (
                  <option key={i} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div style={styles.grid}>
              {filtered.map((p) => (
                <div
                  key={p.id}
                  style={styles.card}
                  onClick={() => setSelectedProject(p)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)"
                    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)"
                    e.currentTarget.style.boxShadow = styles.card.boxShadow
                  }}
                >
                  <div style={styles.cardImgWrap}>
                    <img src={p.strThumb} alt={p.name} style={styles.cardImg} />
                    <div style={styles.cardOverlay}>
                      <span style={styles.cardOverlayText}>View Details</span>
                    </div>
                  </div>
                  <div style={styles.cardBody}>
                    <span style={styles.cardCategory}>{p.category}</span>
                    <h3 style={styles.cardTitle}>{p.name}</h3>
                    <div style={styles.techRow}>
                      {p.tech.map((t, i) => <span key={i} style={styles.techBadge}>{t}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <p style={styles.emptyMsg}>No projects match your search.</p>
            )}
          </section>
        )}

        {/* ── SKILLS ── */}
        {activeSection === "skills" && (
          <section>
            <h2 style={styles.sectionTitle}>Skills</h2>
            <div style={styles.skillsGrid}>
              {skills.map((s) => (
                <div key={s.id} style={styles.skillCard}>
                  <div style={styles.skillIcon}>{s.icon}</div>
                  <div style={styles.skillInfo}>
                    <div style={styles.skillTop}>
                      <span style={styles.skillName}>{s.name}</span>
                      <span style={styles.skillLevel}>{s.level}%</span>
                    </div>
                    <div style={styles.barBg}>
                      <div style={{ ...styles.barFill, width: `${s.level}%` }} />
                    </div>
                    <span style={styles.skillCat}>{s.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── CONTACT ── */}
        {activeSection === "contact" && (
          <section style={styles.contactSection}>
            <h2 style={styles.sectionTitle}>Get In Touch</h2>
            <p style={styles.contactSub}>
              Available for freelance projects and full-time opportunities. Let's build something great together.
            </p>
            <div style={styles.contactCard}>
              {[
                { label: "Email", value: "ahmad.tahat@email.com", icon: "✉️" },
                { label: "GitHub", value: "github.com/ahmadtahat", icon: "🐙" },
                { label: "LinkedIn", value: "linkedin.com/in/ahmadtahat", icon: "💼" },
                { label: "Location", value: "Jordan 🇯🇴", icon: "📍" },
              ].map((item, i) => (
                <div key={i} style={styles.contactRow}>
                  <span style={styles.contactIcon}>{item.icon}</span>
                  <div>
                    <div style={styles.contactLabel}>{item.label}</div>
                    <div style={styles.contactValue}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <button style={{ ...styles.primaryBtn, marginTop: "2rem", fontSize: "1rem", padding: "0.9rem 2.5rem" }}>
              Send a Message ✉️
            </button>
          </section>
        )}

      </div>

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <span style={styles.logo}>AT<span style={styles.logoDot}>.</span></span>
        <p style={{ color: "#555", marginTop: "0.5rem", fontSize: "0.85rem" }}>
          © 2025 Ahmad Tahat — Built with React
        </p>
      </footer>

      {/* ── MODAL ── */}
      {selectedProject && (
        <ProjectDetails project={selectedProject} close={() => setSelectedProject(null)} />
      )}
    </div>
  )
}

// ── STYLES ──
const styles = {
  root: {
    minHeight: "100vh",
    background: "#0a0a0a",
    color: "#e8e8e8",
    fontFamily: "'Georgia', 'Times New Roman', serif",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.2rem 2rem",
    borderBottom: "1px solid #1f1f1f",
    position: "sticky",
    top: 0,
    background: "#0a0a0aee",
    backdropFilter: "blur(12px)",
    zIndex: 100,
  },
  logo: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#fff",
    letterSpacing: "-1px",
  },
  logoDot: { color: "#c8a96e" },
  navLinks: { display: "flex", gap: "0.5rem" },
  navBtn: {
    background: "none",
    border: "none",
    color: "#777",
    cursor: "pointer",
    padding: "0.4rem 1rem",
    borderRadius: "4px",
    textTransform: "capitalize",
    fontSize: "0.9rem",
    letterSpacing: "0.05em",
    transition: "color 0.2s",
  },
  navBtnActive: {
    color: "#c8a96e",
    borderBottom: "2px solid #c8a96e",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 1.5rem 4rem",
  },
  hero: {
    padding: "6rem 0 4rem",
    borderBottom: "1px solid #1f1f1f",
    marginBottom: "4rem",
  },
  heroTag: {
    display: "inline-block",
    background: "#1a1a1a",
    border: "1px solid #c8a96e33",
    color: "#c8a96e",
    padding: "0.3rem 1rem",
    borderRadius: "20px",
    fontSize: "0.8rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    marginBottom: "1.5rem",
  },
  heroTitle: {
    fontSize: "clamp(3.5rem, 10vw, 7rem)",
    fontWeight: "700",
    lineHeight: "1",
    letterSpacing: "-3px",
    color: "#fff",
    margin: "0 0 1.5rem",
  },
  heroAccent: { color: "#c8a96e" },
  heroSub: {
    fontSize: "1.1rem",
    color: "#888",
    maxWidth: "520px",
    lineHeight: "1.7",
    marginBottom: "2.5rem",
  },
  heroBtns: { display: "flex", gap: "1rem", flexWrap: "wrap" },
  primaryBtn: {
    background: "#c8a96e",
    color: "#0a0a0a",
    border: "none",
    padding: "0.75rem 1.8rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "0.9rem",
    letterSpacing: "0.05em",
    transition: "opacity 0.2s",
  },
  ghostBtn: {
    background: "none",
    color: "#e8e8e8",
    border: "1px solid #333",
    padding: "0.75rem 1.8rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
    letterSpacing: "0.05em",
    transition: "border-color 0.2s",
  },
  sectionTitle: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#fff",
    letterSpacing: "-1px",
    marginBottom: "2rem",
    borderLeft: "4px solid #c8a96e",
    paddingLeft: "1rem",
  },
  filterRow: {
    display: "flex",
    gap: "1rem",
    marginBottom: "2rem",
    flexWrap: "wrap",
  },
  searchInput: {
    flex: 1,
    minWidth: "200px",
    background: "#111",
    border: "1px solid #2a2a2a",
    color: "#e8e8e8",
    padding: "0.75rem 1rem",
    borderRadius: "4px",
    fontSize: "0.9rem",
    outline: "none",
  },
  select: {
    background: "#111",
    border: "1px solid #2a2a2a",
    color: "#e8e8e8",
    padding: "0.75rem 1rem",
    borderRadius: "4px",
    fontSize: "0.9rem",
    cursor: "pointer",
    outline: "none",
    minWidth: "160px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    background: "#111",
    border: "1px solid #1f1f1f",
    borderRadius: "8px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "transform 0.25s, box-shadow 0.25s",
    boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
  },
  cardImgWrap: { position: "relative", overflow: "hidden" },
  cardImg: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.3s",
  },
  cardOverlay: {
    position: "absolute",
    inset: 0,
    background: "#c8a96ecc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    opacity: 0,
    transition: "opacity 0.25s",
  },
  cardOverlayText: {
    color: "#0a0a0a",
    fontWeight: "700",
    fontSize: "1rem",
    letterSpacing: "0.05em",
  },
  cardBody: { padding: "1.2rem" },
  cardCategory: {
    fontSize: "0.7rem",
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    color: "#c8a96e",
  },
  cardTitle: {
    fontSize: "1.15rem",
    fontWeight: "700",
    color: "#fff",
    margin: "0.4rem 0 0.8rem",
  },
  techRow: { display: "flex", gap: "0.4rem", flexWrap: "wrap" },
  techBadge: {
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    color: "#aaa",
    padding: "0.2rem 0.6rem",
    borderRadius: "3px",
    fontSize: "0.72rem",
    letterSpacing: "0.05em",
  },
  emptyMsg: {
    textAlign: "center",
    color: "#555",
    padding: "3rem",
    fontSize: "1rem",
  },
  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "1rem",
  },
  skillCard: {
    background: "#111",
    border: "1px solid #1f1f1f",
    borderRadius: "8px",
    padding: "1.2rem",
    display: "flex",
    gap: "1rem",
    alignItems: "flex-start",
  },
  skillIcon: { fontSize: "1.8rem", lineHeight: 1 },
  skillInfo: { flex: 1 },
  skillTop: { display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" },
  skillName: { fontWeight: "700", color: "#fff", fontSize: "0.95rem" },
  skillLevel: { color: "#c8a96e", fontSize: "0.85rem" },
  barBg: {
    height: "4px",
    background: "#1f1f1f",
    borderRadius: "2px",
    overflow: "hidden",
    marginBottom: "0.4rem",
  },
  barFill: {
    height: "100%",
    background: "linear-gradient(90deg, #c8a96e, #e8c98e)",
    borderRadius: "2px",
    transition: "width 1s ease",
  },
  skillCat: { fontSize: "0.7rem", color: "#555", textTransform: "uppercase", letterSpacing: "0.1em" },
  contactSection: { maxWidth: "600px", margin: "0 auto", textAlign: "center" },
  contactSub: { color: "#888", marginBottom: "2.5rem", lineHeight: "1.7", fontSize: "1rem" },
  contactCard: {
    background: "#111",
    border: "1px solid #1f1f1f",
    borderRadius: "8px",
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.4rem",
    textAlign: "left",
  },
  contactRow: { display: "flex", gap: "1rem", alignItems: "center" },
  contactIcon: { fontSize: "1.4rem", width: "2rem", textAlign: "center" },
  contactLabel: { fontSize: "0.7rem", color: "#555", textTransform: "uppercase", letterSpacing: "0.1em" },
  contactValue: { color: "#e8e8e8", fontSize: "0.95rem", marginTop: "0.1rem" },
  footer: {
    textAlign: "center",
    padding: "2rem",
    borderTop: "1px solid #1f1f1f",
  },
  // Modal
  overlay: {
    position: "fixed",
    inset: 0,
    background: "#000000cc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 200,
    padding: "1rem",
    backdropFilter: "blur(6px)",
  },
  modal: {
    background: "#111",
    border: "1px solid #2a2a2a",
    borderRadius: "10px",
    maxWidth: "560px",
    width: "100%",
    overflow: "hidden",
    position: "relative",
  },
  closeBtn: {
    position: "absolute",
    top: "1rem",
    right: "1rem",
    background: "#0a0a0a99",
    border: "none",
    color: "#fff",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "0.85rem",
    zIndex: 10,
  },
  modalImg: { width: "100%", height: "220px", objectFit: "cover", display: "block" },
  modalBody: { padding: "1.8rem" },
  modalCategory: {
    fontSize: "0.7rem",
    color: "#c8a96e",
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    marginBottom: "0.5rem",
  },
  modalTitle: { fontSize: "1.6rem", fontWeight: "700", color: "#fff", marginBottom: "0.8rem" },
  modalDesc: { color: "#888", lineHeight: "1.7", marginBottom: "1.2rem" },
  modalActions: { display: "flex", gap: "1rem", marginTop: "1.5rem" },
}
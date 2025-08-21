import "./App.css";
import { FaReact, FaJs, FaCss3Alt, FaNodeJs, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiTailwindcss, SiTypescript, SiMongodb, SiNextdotjs } from "react-icons/si";

function App() {
  return (
    <div
      style={{
        backgroundImage: "url('/bg.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        color: "black",
        padding: "650px",
      }}
    >
      <h1>Biodata Neyla</h1>
      <p>Kenalan yukk</p>

      <img
        src="/webcam-toy-photo35.jpg"
        alt="Foto Neyla"
        style={{ width: "300px", borderRadius: "10px", marginTop: "10px" }}
      />

      <div style={{ marginTop: "20px" }}>
        <p>Nama : <b>Neyla Rofiana Zahwa</b></p>
        <p>Kelas : XI RPL A</p>
        <p>Sekolah : SMKN 8 MALANG</p>
        <p>Tanggal lahir : 30-12-2008</p>
        <p>Jenis Kelamin : Perempuan</p>
        <p>Hobi : Mendengarkan musik</p>
      </div>

      <button
        onClick={() => alert("yukk kepoin")}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#1d4ed8",
          borderRadius: "8px",
          color: "white",
          cursor: "pointer",
          border: "none",
        }}
      >
        Klik Disini
      </button>

      <div className="navigasi" style={{ marginTop: "20px" }}>
        <a
          href="https://www.instagram.com/nelllaayyy"
          target="_blank"
          rel="noreferrer"
          style={{ marginRight: "20px", color: "#facc15" }}
        >
          INSTAGRAM
        </a>
      </div>

      {/* === SKILL SECTION === */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>My Skills</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "20px",
          }}
        >
          <div style={cardStyle}><FaCss3Alt size={40} /> <p>CSS</p></div>
          <div style={cardStyle}><FaJs size={40} /> <p>JavaScript</p></div>
          <div style={cardStyle}><SiTypescript size={40} /> <p>TypeScript</p></div>
          <div style={cardStyle}><SiTailwindcss size={40} /> <p>Tailwind</p></div>
          <div style={cardStyle}><FaReact size={40} /> <p>React</p></div>
          <div style={cardStyle}><SiNextdotjs size={40} /> <p>Next.js</p></div>
          <div style={cardStyle}><FaNodeJs size={40} /> <p>Node.js</p></div>
          <div style={cardStyle}><SiMongodb size={40} /> <p>MongoDB</p></div>
          <div style={cardStyle}><FaGitAlt size={40} /> <p>Git</p></div>
          <div style={cardStyle}><FaGithub size={40} /> <p>GitHub</p></div>
        </div>
      </section>
    </div>
  );
}

const cardStyle = {
  background: "white",
  color: "black",
  padding: "15px",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
};

export default App;


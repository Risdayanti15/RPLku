import "./Dashboard.css";
import logo from "./assets/logo.png";
import { useNavigate } from "react-router-dom";

// BACKGROUND
import whiteBg from "./assets/white.png";

// CARD BG
import blueBg from "./assets/blue.png";
import greenBg from "./assets/green.png";
import yellowBg from "./assets/yellow.png";
import redBg from "./assets/red.png";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      className="dashboard"
      style={{
        backgroundImage: `url(${whiteBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* SIDEBAR */}
      <div className="sidebar">
        <img src={logo} alt="logo" />

        <ul>
          <li className="active">Dashboard</li>
          <li onClick={() => navigate("/tugas")}>Tugas</li>
          <li>Kelompok</li>
          <li>Profil</li>
          <li>Riwayat</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* 🔥 HEADER CARD (INI YANG KAMU MAU) */}
        <div className="header-card">

          <div className="header-left">
            <h2>Selamat datang, Hilery Kristina 👋</h2>
            <p>Semangat mengerjakan tugas hari ini 💪</p>
          </div>

          <div className="header-right">
            <input type="text" placeholder="Cari tugas..." />

            <div className="icons">
              <span>🔔</span>
              <span>ℹ️</span>
              <span>👤</span>
            </div>
          </div>

        </div>

        {/* CARDS */}
        <div className="cards">

          <div className="card">
            <img src={blueBg} className="bg-img" />
            <div className="overlay"></div>
            <div className="card-content">
              <p>Total Tugas</p>
              <h3>3</h3>
            </div>
          </div>

          <div className="card">
            <img src={greenBg} className="bg-img" />
            <div className="overlay"></div>
            <div className="card-content">
              <p>Tugas Selesai</p>
              <h3>3</h3>
            </div>
          </div>

          <div className="card">
            <img src={yellowBg} className="bg-img" />
            <div className="overlay"></div>
            <div className="card-content">
              <p>Tugas Belum</p>
              <h3>3</h3>
            </div>
          </div>

          <div className="card">
            <img src={redBg} className="bg-img" />
            <div className="overlay"></div>
            <div className="card-content">
              <p>Deadline dekat</p>
              <h3>3</h3>
            </div>
          </div>

        </div>

        {/* CONTENT */}
        <div className="content">

          {/* TASKS */}
          <div className="tasks">
            <h3>Today's Tasks</h3>

            <div className="task">
              <div>
                <strong>Buat UI Design Project</strong>
                <p>Deadline: 2 April 2026</p>
              </div>
              <button className="blue-btn">Belum dikerjakan</button>
            </div>

            <div className="task">
              <div>
                <strong>Buat UI Design Project</strong>
                <p>Deadline: 2 April 2026</p>
              </div>
              <button className="orange-btn">Sementara</button>
            </div>

            <div className="task">
              <div>
                <strong>Buat UI Design Project</strong>
                <p>Deadline: 2 April 2026</p>
              </div>
              <button className="green-btn">Selesai</button>
            </div>

          </div>

          {/* CALENDAR */}
          <div className="calendar">
            <h3>Kalender</h3>

            <div className="calendar-box">
              <p>Sep 2025</p>
              <div className="dates">
                {Array.from({ length: 30 }, (_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
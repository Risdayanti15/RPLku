import "./Register.css";
import logo from "./assets/logo.png";
import ilustrasi from "./assets/gambar.png";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="register-container">

      {/* LEFT SIDE (TIDAK DIANIMASIKAN) */}
      <div className="left">
        <div className="logo-area">
          <img src={logo} alt="logo" />
          <div>
            <p>Sistem Manajemen</p>
            <strong>Tugas Mahasiswa</strong>
          </div>
        </div>

        <div className="illustration">

          {/* ✅ HANYA GAMBAR YANG GERAK */}
          <motion.img
            src={ilustrasi}
            alt="ilustrasi"
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <div className="form-box">
          <h2>Registrasi</h2>
          <p>Buat akun anda</p>

          <input type="text" placeholder="Nama Lengkap" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Konfirmasi Password" />

          <button onClick={() => navigate("/login")}>
            Daftar
          </button>

          <p className="login-text">
            Sudah punya akun?{" "}
            <span onClick={() => navigate("/login")}>Login</span>
          </p>
        </div>
      </div>

    </div>
  );
}

export default Register;
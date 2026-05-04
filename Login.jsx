import "./Login.css";
import logo from "./assets/logo.png";
import ilustrasi from "./assets/gambar.png";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-container">

      {/* LEFT SIDE */}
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
            initial={{ x: 300, opacity: 0 }}   // dari kanan
            animate={{ x: 0, opacity: 1 }}     // ke tengah
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <div className="form-box">
          <h2>Login</h2>
          <p>Masuk ke akun Anda</p>

          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <div className="extra">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <span className="forgot">Lupa Password?</span>
          </div>

          <button onClick={() => navigate("/dashboard")}>
            Login
          </button>

          <p className="register-text">
            Belum punya akun?{" "}
            <span onClick={() => navigate("/register")}>Daftar</span>
          </p>

          <div className="google">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
            />
          </div>
        </div>
      </div>

    </div>
  );
}

export default Login;
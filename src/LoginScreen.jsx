// ─────────────────────────────────────────────
// LoginScreen.jsx  —  Google + Phone OTP login
// Drop this into your app and wrap it around
// the main RxSmart component:
//
//   import LoginScreen from "./LoginScreen";
//   import { onAuthStateChange } from "./firebase";
//
//   function App() {
//     const [user, setUser] = useState(null);
//     useEffect(() => {
//       const unsub = onAuthStateChange(setUser);
//       return unsub;
//     }, []);
//     return user ? <SmartRxManager user={user} /> : <LoginScreen />;
//   }
// ─────────────────────────────────────────────

import { useState } from "react";
import {
  signInWithGoogle,
  sendPhoneOTP,
  verifyPhoneOTP,
} from "./firebase";

export default function LoginScreen() {
  const [tab, setTab] = useState("google"); // "google" | "phone"
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ── Google login ──────────────────────────
  async function handleGoogle() {
    setLoading(true);
    setError("");
    try {
      await signInWithGoogle();
      // onAuthStateChanged in App will handle routing
    } catch (e) {
      setError("Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // ── Phone: send OTP ───────────────────────
  async function handleSendOTP() {
    if (!phone.trim()) return setError("Please enter a valid phone number.");
    setLoading(true);
    setError("");
    try {
      // Format: +91XXXXXXXXXX
      const formatted = phone.startsWith("+") ? phone : "+91" + phone.replace(/\D/g, "");
      const result = await sendPhoneOTP(formatted, "recaptcha-container");
      setConfirmationResult(result);
      setOtpSent(true);
    } catch (e) {
      setError("Could not send OTP. Check the number and try again.");
    } finally {
      setLoading(false);
    }
  }

  // ── Phone: verify OTP ─────────────────────
  async function handleVerifyOTP() {
    if (otp.length !== 6) return setError("Enter the 6-digit OTP.");
    setLoading(true);
    setError("");
    try {
      await verifyPhoneOTP(confirmationResult, otp);
      // onAuthStateChanged handles routing
    } catch (e) {
      setError("Incorrect OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoRow}>
          <div style={styles.logoIcon}>💊</div>
          <div>
            <h1 style={styles.title}>RxSmart</h1>
            <p style={styles.subtitle}>Your personal prescription manager</p>
          </div>
        </div>

        {/* Tab switcher */}
        <div style={styles.tabRow}>
          {["google", "phone"].map((t) => (
            <button
              key={t}
              style={{ ...styles.tabBtn, ...(tab === t ? styles.tabActive : {}) }}
              onClick={() => { setTab(t); setError(""); setOtpSent(false); }}
            >
              {t === "google" ? "🔵 Google" : "📱 Phone"}
            </button>
          ))}
        </div>

        {/* Error message */}
        {error && <p style={styles.errorMsg}>{error}</p>}

        {/* Google flow */}
        {tab === "google" && (
          <div>
            <button
              style={{ ...styles.gBtn, opacity: loading ? 0.6 : 1 }}
              onClick={handleGoogle}
              disabled={loading}
            >
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#EA4335" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/>
                <path fill="#4285F4" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
                <path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/>
                <path fill="#34A853" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/>
              </svg>
              {loading ? "Signing in…" : "Continue with Google"}
            </button>
            <p style={styles.hint}>
              We'll use your Google profile to create your account automatically.
            </p>
          </div>
        )}

        {/* Phone flow */}
        {tab === "phone" && (
          <div>
            {/* reCAPTCHA invisible container */}
            <div id="recaptcha-container" />

            {!otpSent ? (
              <>
                <label style={styles.label}>Mobile number</label>
                <div style={styles.inputRow}>
                  <span style={styles.prefix}>+91</span>
                  <input
                    type="tel"
                    placeholder="98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={styles.input}
                    maxLength={10}
                  />
                </div>
                <button
                  style={{ ...styles.ctaBtn, opacity: loading ? 0.6 : 1 }}
                  onClick={handleSendOTP}
                  disabled={loading}
                >
                  {loading ? "Sending…" : "Send OTP"}
                </button>
              </>
            ) : (
              <>
                <p style={styles.hint}>
                  Enter the 6-digit code sent to <strong>{phone}</strong>
                </p>
                <input
                  type="number"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.slice(0, 6))}
                  style={{ ...styles.input, width: "100%", marginBottom: 12, letterSpacing: 8, fontSize: 20, textAlign: "center" }}
                />
                <button
                  style={{ ...styles.ctaBtn, opacity: loading ? 0.6 : 1 }}
                  onClick={handleVerifyOTP}
                  disabled={loading}
                >
                  {loading ? "Verifying…" : "Verify & continue →"}
                </button>
                <button
                  style={styles.linkBtn}
                  onClick={() => { setOtpSent(false); setOtp(""); }}
                >
                  ← Change number
                </button>
              </>
            )}
          </div>
        )}

        <p style={styles.privacy}>
          🔒 Your prescription data is private and only visible to you.
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#F5F2EE",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "1rem",
    fontFamily: "'DM Sans', sans-serif",
  },
  card: {
    background: "white",
    borderRadius: 20,
    padding: "2rem",
    width: "100%",
    maxWidth: 380,
    border: "1px solid #E8E3DC",
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: "1.5rem",
  },
  logoIcon: {
    width: 48, height: 48,
    background: "#D4E8C2",
    borderRadius: 12,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 24,
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 22,
    fontWeight: 700,
    color: "#1A1714",
    margin: 0,
  },
  subtitle: { fontSize: 12, color: "#9B9790", margin: 0 },
  tabRow: {
    display: "flex",
    border: "1px solid #E8E3DC",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: "1.25rem",
  },
  tabBtn: {
    flex: 1, padding: "9px 0",
    background: "white", border: "none",
    fontSize: 13, cursor: "pointer",
    color: "#6B665F", fontFamily: "'DM Sans', sans-serif",
  },
  tabActive: { background: "#1A1714", color: "#F5F2EE", fontWeight: 500 },
  gBtn: {
    width: "100%", padding: "11px 0",
    background: "white", border: "1.5px solid #E8E3DC",
    borderRadius: 8, display: "flex", alignItems: "center",
    justifyContent: "center", gap: 10,
    fontSize: 14, fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500, cursor: "pointer", color: "#1A1714",
    marginBottom: 12,
  },
  ctaBtn: {
    width: "100%", padding: "11px 0",
    background: "#1A1714", color: "#F5F2EE",
    border: "none", borderRadius: 8,
    fontSize: 14, fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500, cursor: "pointer",
    marginBottom: 10,
  },
  linkBtn: {
    background: "none", border: "none",
    color: "#5C8A3C", fontSize: 13,
    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
    padding: 0, width: "100%", textAlign: "center",
  },
  label: { fontSize: 12, color: "#9B9790", display: "block", marginBottom: 6 },
  inputRow: {
    display: "flex", alignItems: "center",
    border: "1.5px solid #E8E3DC", borderRadius: 8,
    overflow: "hidden", marginBottom: 12,
  },
  prefix: {
    padding: "9px 10px",
    background: "#F5F2EE",
    fontSize: 14, color: "#4A4540",
    borderRight: "1px solid #E8E3DC",
  },
  input: {
    flex: 1, padding: "9px 11px",
    border: "none", outline: "none",
    fontSize: 14, fontFamily: "'DM Sans', sans-serif",
    color: "#1A1714", background: "white",
  },
  hint: { fontSize: 12, color: "#9B9790", textAlign: "center", marginBottom: 12 },
  errorMsg: {
    fontSize: 12, color: "#C84B4B",
    background: "#FDEAEA", borderRadius: 6,
    padding: "8px 10px", marginBottom: 12,
  },
  privacy: {
    fontSize: 11, color: "#9B9790",
    textAlign: "center", marginTop: 16,
    borderTop: "1px solid #F0EDE8", paddingTop: 12,
  },
};

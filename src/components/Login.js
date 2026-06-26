// src/components/Login.js
import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { loginWithGoogle } = useAuth();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.iconWrapper}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="12" fill="#4F46E5" />
            <path d="M12 28V14l8-4 8 4v14l-8 4-8-4z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M20 10v18M12 14l8 4 8-4" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 style={styles.title}>ChatRoom</h1>
        <p style={styles.subtitle}>Real-time messaging. Sign in to join the conversation.</p>
        <button style={styles.googleBtn} onClick={loginWithGoogle}>
          <GoogleIcon />
          <span>Continue with Google</span>
        </button>
        <p style={styles.note}>No password needed. Your Google account keeps you secure.</p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" style={{ flexShrink: 0 }}>
      <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
      <path fill="#FBBC05" d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z" />
      <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" />
    </svg>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#F8F7FF",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    padding: "1rem"
  },
  card: {
    background: "white",
    borderRadius: "20px",
    padding: "2.5rem 2rem",
    width: "100%",
    maxWidth: "380px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  iconWrapper: { marginBottom: "1rem" },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#111827",
    margin: "0 0 0.5rem"
  },
  subtitle: {
    fontSize: "15px",
    color: "#6B7280",
    margin: "0 0 2rem",
    lineHeight: "1.5"
  },
  googleBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    width: "100%",
    padding: "12px 20px",
    background: "white",
    border: "1.5px solid #E5E7EB",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "500",
    color: "#111827",
    cursor: "pointer",
    transition: "all 0.15s",
    marginBottom: "1rem"
  },
  note: {
    fontSize: "12px",
    color: "#9CA3AF",
    margin: 0
  }
};

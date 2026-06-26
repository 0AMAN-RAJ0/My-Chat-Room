// src/components/AddFriend.js
import React, { useState } from "react";

export default function AddFriend({ onSearch, onSend, onClose }) {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);   // found user
  const [status, setStatus] = useState("");      // message to display
  const [busy, setBusy] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBusy(true);
    setResult(null);
    setStatus("");
    const user = await onSearch(email);
    if (!user) setStatus("No user found with that email.");
    else { setResult(user); setStatus(""); }
    setBusy(false);
  };

  const handleSend = async () => {
    if (!result) return;
    setBusy(true);
    const res = await onSend(result);
    if (res?.error) setStatus(res.error);
    else { setStatus("Friend request sent! ✓"); setResult(null); setEmail(""); }
    setBusy(false);
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h3 style={styles.title}>Add a Friend</h3>
          <button style={styles.close} onClick={onClose}>✕</button>
        </div>
        <p style={styles.sub}>Search by their Google account email address.</p>

        <form onSubmit={handleSearch} style={styles.form}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="friend@gmail.com"
            style={styles.input}
            autoFocus
          />
          <button type="submit" disabled={busy || !email.trim()} style={styles.searchBtn}>
            {busy ? "…" : "Search"}
          </button>
        </form>

        {status && (
          <p style={{ ...styles.status, color: status.includes("✓") ? "#059669" : "#DC2626" }}>
            {status}
          </p>
        )}

        {result && (
          <div style={styles.resultCard}>
            <img
              src={result.photoURL || `https://ui-avatars.com/api/?name=${result.displayName}&background=4F46E5&color=fff`}
              alt={result.displayName}
              style={styles.avatar}
              referrerPolicy="no-referrer"
            />
            <div style={styles.resultInfo}>
              <p style={styles.resultName}>{result.displayName}</p>
              <p style={styles.resultEmail}>{result.email}</p>
            </div>
            <button onClick={handleSend} disabled={busy} style={styles.addBtn}>
              Send Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100
  },
  modal: {
    background: "white", borderRadius: "16px", padding: "1.5rem",
    width: "100%", maxWidth: "420px", margin: "1rem",
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)"
  },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" },
  title: { fontSize: "17px", fontWeight: "700", color: "#111827", margin: 0 },
  close: { background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#6B7280", lineHeight: 1 },
  sub: { fontSize: "13px", color: "#6B7280", margin: "0 0 1rem" },
  form: { display: "flex", gap: "8px", marginBottom: "12px" },
  input: {
    flex: 1, padding: "9px 12px", borderRadius: "9px",
    border: "1.5px solid #E5E7EB", fontSize: "14px",
    fontFamily: "inherit", outline: "none"
  },
  searchBtn: {
    padding: "9px 16px", background: "#4F46E5", color: "white",
    border: "none", borderRadius: "9px", fontSize: "14px",
    fontWeight: "500", cursor: "pointer", fontFamily: "inherit"
  },
  status: { fontSize: "13px", margin: "0 0 8px", fontWeight: "500" },
  resultCard: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "10px 12px", background: "#F9FAFB",
    borderRadius: "10px", border: "1px solid #E5E7EB"
  },
  avatar: { width: "38px", height: "38px", borderRadius: "50%", objectFit: "cover" },
  resultInfo: { flex: 1, overflow: "hidden" },
  resultName: { fontSize: "14px", fontWeight: "600", color: "#111827", margin: 0 },
  resultEmail: { fontSize: "12px", color: "#6B7280", margin: 0 },
  addBtn: {
    padding: "7px 14px", background: "#4F46E5", color: "white",
    border: "none", borderRadius: "8px", fontSize: "13px",
    fontWeight: "500", cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit"
  }
};

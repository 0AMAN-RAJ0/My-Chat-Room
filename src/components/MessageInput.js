// src/components/MessageInput.js
import React, { useState } from "react";

export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.inputRow}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message… (Enter to send)"
          rows={1}
          style={styles.textarea}
        />
        <button
          type="submit"
          disabled={!text.trim()}
          style={{ ...styles.sendBtn, opacity: text.trim() ? 1 : 0.45 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: {
    padding: "12px 16px",
    background: "white",
    borderTop: "1px solid #F3F4F6"
  },
  inputRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#F9FAFB",
    border: "1.5px solid #E5E7EB",
    borderRadius: "14px",
    padding: "6px 6px 6px 14px",
    transition: "border-color 0.15s"
  },
  textarea: {
    flex: 1,
    border: "none",
    background: "transparent",
    outline: "none",
    resize: "none",
    fontSize: "14px",
    fontFamily: "inherit",
    color: "#111827",
    lineHeight: "1.5",
    maxHeight: "120px",
    overflowY: "auto"
  },
  sendBtn: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    background: "#4F46E5",
    color: "white",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "opacity 0.15s, transform 0.1s"
  }
};

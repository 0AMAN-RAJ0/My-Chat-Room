// src/components/DMChat.js
import React, { useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useDMMessages } from "../hooks/useDMMessages";
import Message from "./Message";
import MessageInput from "./MessageInput";

export default function DMChat({ friend, onBack }) {
  const { currentUser } = useAuth();
  const { messages, loading, sendMessage } = useDMMessages(currentUser?.uid, friend?.uid);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text) => sendMessage(text, currentUser);

  return (
    <div style={styles.wrap}>
      <div style={styles.topBar}>
        <button style={styles.backBtn} onClick={onBack}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <img
          src={friend.photoURL || `https://ui-avatars.com/api/?name=${friend.displayName}&background=4F46E5&color=fff`}
          alt={friend.displayName}
          style={styles.avatar}
          referrerPolicy="no-referrer"
        />
        <div>
          <p style={styles.name}>{friend.displayName}</p>
          <p style={styles.sub}>{friend.email}</p>
        </div>
      </div>

      <div style={styles.messages}>
        {loading ? (
          <div style={styles.centered}><div style={styles.spinner} /></div>
        ) : messages.length === 0 ? (
          <div style={styles.empty}>
            <p style={styles.emptyIcon}>👋</p>
            <p style={styles.emptyTitle}>Start a conversation</p>
            <p style={styles.emptySub}>This is the beginning of your DM with {friend.displayName}</p>
          </div>
        ) : (
          messages.map((msg) => <Message key={msg.id} message={msg} />)
        )}
        <div ref={bottomRef} />
      </div>

      <MessageInput onSend={handleSend} />
    </div>
  );
}

const styles = {
  wrap: { display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" },
  topBar: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "14px 20px", background: "white", borderBottom: "1px solid #F3F4F6", flexShrink: 0
  },
  backBtn: {
    background: "none", border: "none", cursor: "pointer", padding: "4px",
    color: "#6B7280", display: "flex", alignItems: "center", borderRadius: "6px"
  },
  avatar: { width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" },
  name: { fontSize: "15px", fontWeight: "600", color: "#111827", margin: 0 },
  sub: { fontSize: "12px", color: "#9CA3AF", margin: 0 },
  messages: { flex: 1, overflowY: "auto", padding: "16px 0", display: "flex", flexDirection: "column" },
  centered: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center" },
  spinner: {
    width: "28px", height: "28px",
    border: "3px solid #E5E7EB", borderTopColor: "#4F46E5",
    borderRadius: "50%", animation: "spin 0.8s linear infinite"
  },
  empty: {
    flex: 1, display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", padding: "2rem"
  },
  emptyIcon: { fontSize: "40px", margin: "0 0 12px" },
  emptyTitle: { fontSize: "16px", fontWeight: "600", color: "#374151", margin: "0 0 6px" },
  emptySub: { fontSize: "14px", color: "#9CA3AF", margin: 0, textAlign: "center" }
};

// src/components/Message.js
import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Message({ message }) {
  const { currentUser } = useAuth();
  const isOwn = message.uid === currentUser?.uid;

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div style={{ ...styles.wrapper, justifyContent: isOwn ? "flex-end" : "flex-start" }}>
      {!isOwn && (
        <img
          src={message.photoURL || `https://ui-avatars.com/api/?name=${message.displayName}&background=4F46E5&color=fff`}
          alt={message.displayName}
          style={styles.avatar}
          referrerPolicy="no-referrer"
        />
      )}
      <div style={{ maxWidth: "70%" }}>
        {!isOwn && (
          <p style={styles.senderName}>{message.displayName}</p>
        )}
        <div style={{ ...styles.bubble, ...(isOwn ? styles.ownBubble : styles.otherBubble) }}>
          <p style={styles.text}>{message.text}</p>
        </div>
        <p style={{ ...styles.time, textAlign: isOwn ? "right" : "left" }}>
          {formatTime(message.createdAt)}
        </p>
      </div>
      {isOwn && (
        <img
          src={message.photoURL || `https://ui-avatars.com/api/?name=${message.displayName}&background=4F46E5&color=fff`}
          alt={message.displayName}
          style={styles.avatar}
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    alignItems: "flex-end",
    gap: "8px",
    marginBottom: "12px",
    padding: "0 16px"
  },
  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    flexShrink: 0,
    objectFit: "cover"
  },
  senderName: {
    fontSize: "11px",
    color: "#6B7280",
    margin: "0 0 3px 4px",
    fontWeight: "500"
  },
  bubble: {
    padding: "10px 14px",
    borderRadius: "18px",
    wordBreak: "break-word"
  },
  ownBubble: {
    background: "#4F46E5",
    borderBottomRightRadius: "4px"
  },
  otherBubble: {
    background: "white",
    border: "1px solid #E5E7EB",
    borderBottomLeftRadius: "4px"
  },
  text: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.5"
  },
  time: {
    fontSize: "11px",
    color: "#9CA3AF",
    margin: "3px 4px 0"
  }
};

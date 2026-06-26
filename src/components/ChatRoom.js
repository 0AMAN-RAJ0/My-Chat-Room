// src/components/ChatRoom.js
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useMessages } from "../hooks/useMessages";
import { useFriends } from "../hooks/useFriends";
import Message from "./Message";
import MessageInput from "./MessageInput";
import Sidebar from "./Sidebar";
import DMChat from "./DMChat";

export default function ChatRoom() {
  const { currentUser } = useAuth();
  const [activeRoom, setActiveRoom] = useState("general");
  const [activeDM, setActiveDM] = useState(null);   // { uid, displayName, photoURL, email }
  const { messages, loading, sendMessage } = useMessages(activeRoom);
  const {
    friends, incoming, outgoing,
    searchUser, sendRequest, acceptRequest, removeRelation
  } = useFriends(currentUser);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleRoomChange = (roomId) => {
    setActiveDM(null);
    setActiveRoom(roomId);
  };

  const handleDMSelect = (friend) => {
    setActiveDM(friend);
  };

  const handleSend = (text) => sendMessage(text, currentUser);

  const roomMeta = {
    general: { name: "general", desc: "General chat for everyone" },
    tech: { name: "tech-talk", desc: "Discuss programming, tools, and tech" },
    random: { name: "random", desc: "Anything goes here" },
    introductions: { name: "introductions", desc: "Say hello to the community" }
  };
  const room = roomMeta[activeRoom];

  return (
    <div style={styles.layout}>
      <Sidebar
        activeRoom={activeRoom}
        onRoomChange={handleRoomChange}
        activeDM={activeDM}
        onDMSelect={handleDMSelect}
        friends={friends}
        incoming={incoming}
        outgoing={outgoing}
        onAccept={acceptRequest}
        onRemove={removeRelation}
        onSearchUser={searchUser}
        onSendRequest={sendRequest}
      />

      <div style={styles.main}>
        {activeDM ? (
          <DMChat friend={activeDM} onBack={() => setActiveDM(null)} />
        ) : (
          <>
            <div style={styles.topBar}>
              <div>
                <h2 style={styles.roomTitle}># {room.name}</h2>
                <p style={styles.roomDesc}>{room.desc}</p>
              </div>
              <div style={styles.onlineBadge}>
                <span style={styles.greenDot} />
                Live
              </div>
            </div>

            <div style={styles.messages}>
              {loading ? (
                <div style={styles.centered}><div style={styles.spinner} /></div>
              ) : messages.length === 0 ? (
                <div style={styles.emptyState}>
                  <p style={styles.emptyIcon}>💬</p>
                  <p style={styles.emptyTitle}>No messages yet</p>
                  <p style={styles.emptySub}>Be the first to say something in #{room.name}</p>
                </div>
              ) : (
                messages.map((msg) => <Message key={msg.id} message={msg} />)
              )}
              <div ref={bottomRef} />
            </div>

            <MessageInput onSend={handleSend} />
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex", height: "100vh",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    background: "#F9FAFB", overflow: "hidden"
  },
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  topBar: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "14px 20px", background: "white", borderBottom: "1px solid #F3F4F6", flexShrink: 0
  },
  roomTitle: { fontSize: "16px", fontWeight: "600", color: "#111827", margin: 0 },
  roomDesc: { fontSize: "12px", color: "#9CA3AF", margin: "2px 0 0" },
  onlineBadge: {
    display: "flex", alignItems: "center", gap: "6px",
    fontSize: "12px", fontWeight: "500", color: "#059669",
    background: "#D1FAE5", padding: "4px 10px", borderRadius: "999px"
  },
  greenDot: { width: "6px", height: "6px", borderRadius: "50%", background: "#10B981" },
  messages: { flex: 1, overflowY: "auto", padding: "16px 0", display: "flex", flexDirection: "column" },
  centered: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center" },
  spinner: {
    width: "28px", height: "28px",
    border: "3px solid #E5E7EB", borderTopColor: "#4F46E5",
    borderRadius: "50%", animation: "spin 0.8s linear infinite"
  },
  emptyState: {
    flex: 1, display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", color: "#9CA3AF", padding: "2rem"
  },
  emptyIcon: { fontSize: "40px", margin: "0 0 12px" },
  emptyTitle: { fontSize: "16px", fontWeight: "600", color: "#374151", margin: "0 0 6px" },
  emptySub: { fontSize: "14px", margin: 0 }
};

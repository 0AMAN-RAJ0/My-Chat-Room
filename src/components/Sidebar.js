// src/components/Sidebar.js
import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import AddFriend from "./AddFriend";

const ROOMS = [
  { id: "general", label: "general", icon: "💬" },
  { id: "tech", label: "tech-talk", icon: "💻" },
  { id: "random", label: "random", icon: "🎲" },
  { id: "introductions", label: "introductions", icon: "👋" }
];

export default function Sidebar({
  activeRoom, onRoomChange,
  activeDM, onDMSelect,
  friends, incoming, outgoing,
  onAccept, onRemove,
  onSearchUser, onSendRequest
}) {
  const { currentUser, logout } = useAuth();
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [showRequests, setShowRequests] = useState(false);

  const totalPending = incoming.length;

  return (
    <>
      <div style={styles.sidebar}>
        {/* Header */}
        <div style={styles.header}>
          <LogoIcon />
          <span style={styles.appName}>ChatRoom</span>
        </div>

        <div style={styles.scroll}>
          {/* Channels */}
          <p style={styles.sectionLabel}>Channels</p>
          {ROOMS.map((room) => {
            const active = !activeDM && activeRoom === room.id;
            return (
              <button key={room.id}
                style={{ ...styles.rowBtn, ...(active ? styles.activeRow : {}) }}
                onClick={() => onRoomChange(room.id)}
              >
                <span style={styles.rowIcon}>{room.icon}</span>
                <span style={styles.rowName}># {room.label}</span>
              </button>
            );
          })}

          {/* Direct Messages */}
          <div style={styles.dmHeader}>
            <p style={styles.sectionLabel} style={{ ...styles.sectionLabel, margin: 0 }}>Direct Messages</p>
            <button style={styles.plusBtn} onClick={() => setShowAddFriend(true)} title="Add friend">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>

          {friends.length === 0 && (
            <p style={styles.emptyDM}>Add friends to start DMs</p>
          )}

          {friends.map((rel) => {
            const f = getFriendInfo(rel, currentUser?.uid);
            const isActive = activeDM?.uid === f.uid;
            return (
              <div key={rel.id} style={{ ...styles.dmRow, ...(isActive ? styles.activeRow : {}) }}>
                <button
                  style={styles.dmBtn}
                  onClick={() => onDMSelect(f)}
                >
                  <div style={styles.avatarWrap}>
                    <img
                      src={f.photoURL || `https://ui-avatars.com/api/?name=${f.displayName}&background=4F46E5&color=fff`}
                      alt={f.displayName} style={styles.dmAvatar}
                      referrerPolicy="no-referrer"
                    />
                    <span style={styles.onlineDot} />
                  </div>
                  <span style={styles.dmName}>{f.displayName}</span>
                </button>
                <button
                  style={styles.removeBtn}
                  title="Remove friend"
                  onClick={() => onRemove(rel.id)}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            );
          })}

          {/* Friend Requests toggle */}
          {(totalPending > 0 || outgoing.length > 0) && (
            <button
              style={{ ...styles.rowBtn, marginTop: "8px", color: totalPending > 0 ? "#F59E0B" : "rgba(255,255,255,0.5)" }}
              onClick={() => setShowRequests(!showRequests)}
            >
              <span style={styles.rowIcon}>🔔</span>
              <span style={styles.rowName}>Requests</span>
              {totalPending > 0 && <span style={styles.badge}>{totalPending}</span>}
            </button>
          )}

          {showRequests && (
            <div style={styles.requestsPanel}>
              {incoming.length > 0 && (
                <>
                  <p style={styles.reqLabel}>Incoming</p>
                  {incoming.map((req) => (
                    <div key={req.id} style={styles.reqRow}>
                      <img
                        src={req.fromPhoto || `https://ui-avatars.com/api/?name=${req.fromName}&background=4F46E5&color=fff`}
                        alt={req.fromName} style={styles.reqAvatar}
                        referrerPolicy="no-referrer"
                      />
                      <span style={styles.reqName}>{req.fromName}</span>
                      <button style={styles.acceptBtn} onClick={() => onAccept(req.id)}>✓</button>
                      <button style={styles.declineBtn} onClick={() => onRemove(req.id)}>✕</button>
                    </div>
                  ))}
                </>
              )}
              {outgoing.length > 0 && (
                <>
                  <p style={styles.reqLabel}>Sent</p>
                  {outgoing.map((req) => (
                    <div key={req.id} style={styles.reqRow}>
                      <img
                        src={req.toPhoto || `https://ui-avatars.com/api/?name=${req.toName}&background=4F46E5&color=fff`}
                        alt={req.toName} style={styles.reqAvatar}
                        referrerPolicy="no-referrer"
                      />
                      <span style={styles.reqName}>{req.toName}</span>
                      <span style={styles.pendingTag}>Pending</span>
                      <button style={styles.declineBtn} onClick={() => onRemove(req.id)} title="Cancel">✕</button>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        {/* User footer */}
        <div style={styles.userArea}>
          <img
            src={currentUser?.photoURL || `https://ui-avatars.com/api/?name=User&background=4F46E5&color=fff`}
            alt="You" style={styles.userAvatar}
            referrerPolicy="no-referrer"
          />
          <div style={styles.userInfo}>
            <p style={styles.userName}>{currentUser?.displayName || "You"}</p>
            <p style={styles.userStatus}>● Online</p>
          </div>
          <button onClick={logout} style={styles.logoutBtn} title="Sign out">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </div>

      {showAddFriend && (
        <AddFriend
          onSearch={onSearchUser}
          onSend={onSendRequest}
          onClose={() => setShowAddFriend(false)}
        />
      )}
    </>
  );
}

function getFriendInfo(rel, myUid) {
  const isFrom = rel.fromUid === myUid;
  return {
    uid: isFrom ? rel.toUid : rel.fromUid,
    displayName: isFrom ? rel.toName : rel.fromName,
    photoURL: isFrom ? rel.toPhoto : rel.fromPhoto,
    email: isFrom ? rel.toEmail : rel.fromEmail,
    requestId: rel.id
  };
}

function LogoIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="10" fill="#4F46E5"/>
      <path d="M12 28V14l8-4 8 4v14l-8 4-8-4z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M20 10v18M12 14l8 4 8-4" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );
}

const styles = {
  sidebar: {
    width: "240px", background: "#1E1B4B",
    display: "flex", flexDirection: "column", flexShrink: 0, overflow: "hidden"
  },
  header: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "18px 16px 14px", borderBottom: "1px solid rgba(255,255,255,0.07)", flexShrink: 0
  },
  appName: { fontSize: "17px", fontWeight: "700", color: "white" },
  scroll: { flex: 1, overflowY: "auto", padding: "14px 8px" },
  sectionLabel: {
    fontSize: "11px", fontWeight: "600", color: "rgba(255,255,255,0.4)",
    textTransform: "uppercase", letterSpacing: "0.08em",
    padding: "0 8px", marginBottom: "6px", marginTop: "4px"
  },
  rowBtn: {
    display: "flex", alignItems: "center", gap: "8px",
    width: "100%", padding: "8px 10px", background: "transparent",
    border: "none", borderRadius: "8px", cursor: "pointer",
    color: "rgba(255,255,255,0.6)", fontSize: "14px", fontFamily: "inherit",
    textAlign: "left", transition: "all 0.15s", marginBottom: "2px"
  },
  activeRow: { background: "rgba(255,255,255,0.12)", color: "white" },
  rowIcon: { fontSize: "14px", flexShrink: 0 },
  rowName: { flex: 1 },
  badge: {
    background: "#F59E0B", color: "white", fontSize: "11px",
    fontWeight: "700", padding: "1px 6px", borderRadius: "999px"
  },
  dmHeader: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "8px 8px 4px", marginTop: "8px"
  },
  plusBtn: {
    background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "6px",
    padding: "4px 6px", cursor: "pointer", color: "rgba(255,255,255,0.6)",
    display: "flex", alignItems: "center"
  },
  emptyDM: {
    fontSize: "12px", color: "rgba(255,255,255,0.3)",
    padding: "4px 10px 8px", margin: 0
  },
  dmRow: {
    display: "flex", alignItems: "center", borderRadius: "8px",
    marginBottom: "2px", overflow: "hidden"
  },
  dmBtn: {
    display: "flex", alignItems: "center", gap: "8px",
    flex: 1, padding: "7px 4px 7px 10px", background: "transparent",
    border: "none", cursor: "pointer", color: "rgba(255,255,255,0.7)",
    fontSize: "13px", fontFamily: "inherit", textAlign: "left"
  },
  avatarWrap: { position: "relative", flexShrink: 0 },
  dmAvatar: { width: "26px", height: "26px", borderRadius: "50%", objectFit: "cover", display: "block" },
  onlineDot: {
    position: "absolute", bottom: 0, right: 0,
    width: "8px", height: "8px", borderRadius: "50%",
    background: "#10B981", border: "1.5px solid #1E1B4B"
  },
  dmName: { flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  removeBtn: {
    background: "none", border: "none", cursor: "pointer",
    color: "rgba(255,255,255,0.2)", padding: "6px 8px",
    display: "flex", alignItems: "center", transition: "color 0.15s",
    flexShrink: 0
  },
  requestsPanel: {
    background: "rgba(0,0,0,0.2)", borderRadius: "8px",
    padding: "8px", margin: "4px 2px"
  },
  reqLabel: {
    fontSize: "11px", color: "rgba(255,255,255,0.35)",
    textTransform: "uppercase", letterSpacing: "0.06em",
    margin: "0 0 6px 2px", fontWeight: "600"
  },
  reqRow: {
    display: "flex", alignItems: "center", gap: "6px",
    marginBottom: "6px", padding: "0 2px"
  },
  reqAvatar: { width: "24px", height: "24px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 },
  reqName: { flex: 1, fontSize: "12px", color: "rgba(255,255,255,0.8)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  acceptBtn: {
    background: "#059669", color: "white", border: "none",
    borderRadius: "5px", padding: "3px 7px", cursor: "pointer",
    fontSize: "12px", fontWeight: "700"
  },
  declineBtn: {
    background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)",
    border: "none", borderRadius: "5px", padding: "3px 7px",
    cursor: "pointer", fontSize: "12px"
  },
  pendingTag: {
    fontSize: "10px", color: "#F59E0B",
    background: "rgba(245,158,11,0.15)", padding: "2px 6px", borderRadius: "4px"
  },
  userArea: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "12px 14px", background: "rgba(0,0,0,0.2)",
    borderTop: "1px solid rgba(255,255,255,0.07)", flexShrink: 0
  },
  userAvatar: { width: "34px", height: "34px", borderRadius: "50%", flexShrink: 0, objectFit: "cover" },
  userInfo: { flex: 1, overflow: "hidden" },
  userName: {
    fontSize: "13px", fontWeight: "500", color: "white", margin: 0,
    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
  },
  userStatus: { fontSize: "11px", color: "#6EE7B7", margin: 0 },
  logoutBtn: {
    background: "transparent", border: "none", color: "rgba(255,255,255,0.4)",
    cursor: "pointer", padding: "4px", borderRadius: "6px",
    display: "flex", alignItems: "center", flexShrink: 0
  }
};

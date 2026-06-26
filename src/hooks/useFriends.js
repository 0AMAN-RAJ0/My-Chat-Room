// src/hooks/useFriends.js
import { useState, useEffect } from "react";
import {
  collection, query, where, onSnapshot,
  addDoc, updateDoc, deleteDoc, doc,
  serverTimestamp, getDocs, getDoc, setDoc
} from "firebase/firestore";
import { db } from "../firebase";

// Generate a stable DM conversation ID from two UIDs
export function getDMId(uid1, uid2) {
  return [uid1, uid2].sort().join("_");
}

export function useFriends(currentUser) {
  const [friends, setFriends] = useState([]);         // accepted friends
  const [incoming, setIncoming] = useState([]);        // pending requests TO me
  const [outgoing, setOutgoing] = useState([]);        // pending requests FROM me
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;

    // Listen to all friend-requests involving this user
    const q = query(
      collection(db, "friendRequests"),
      where("participants", "array-contains", currentUser.uid)
    );

    const unsub = onSnapshot(q, (snap) => {
      const accepted = [];
      const inc = [];
      const out = [];

      snap.docs.forEach((d) => {
        const data = { id: d.id, ...d.data() };
        if (data.status === "accepted") {
          accepted.push(data);
        } else if (data.status === "pending") {
          if (data.toUid === currentUser.uid) inc.push(data);
          else out.push(data);
        }
      });

      setFriends(accepted);
      setIncoming(inc);
      setOutgoing(out);
      setLoading(false);
    });

    return unsub;
  }, [currentUser]);

  // Search users by email (exact match)
  const searchUser = async (email) => {
    const q = query(collection(db, "users"), where("email", "==", email.toLowerCase().trim()));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    return { id: snap.docs[0].id, ...snap.docs[0].data() };
  };

  // Send a friend request
  const sendRequest = async (toUser) => {
    if (!currentUser) return { error: "Not logged in" };
    if (toUser.id === currentUser.uid) return { error: "You cannot add yourself" };

    // Check if request already exists
    const existing = [...friends, ...incoming, ...outgoing].find(
      (r) => r.participants.includes(toUser.id)
    );
    if (existing) return { error: "Request already sent or already friends" };

    await addDoc(collection(db, "friendRequests"), {
      fromUid: currentUser.uid,
      fromName: currentUser.displayName,
      fromPhoto: currentUser.photoURL,
      fromEmail: currentUser.email,
      toUid: toUser.id,
      toName: toUser.displayName,
      toPhoto: toUser.photoURL,
      toEmail: toUser.email,
      participants: [currentUser.uid, toUser.id],
      status: "pending",
      createdAt: serverTimestamp()
    });
    return { success: true };
  };

  // Accept a friend request
  const acceptRequest = async (requestId) => {
    await updateDoc(doc(db, "friendRequests", requestId), { status: "accepted" });
  };

  // Decline / remove friend
  const removeRelation = async (requestId) => {
    await deleteDoc(doc(db, "friendRequests", requestId));
  };

  // Get the "other" user info from a friend-request doc
  const getFriendInfo = (rel) => {
    if (!currentUser) return null;
    const isFrom = rel.fromUid === currentUser.uid;
    return {
      uid: isFrom ? rel.toUid : rel.fromUid,
      displayName: isFrom ? rel.toName : rel.fromName,
      photoURL: isFrom ? rel.toPhoto : rel.fromPhoto,
      email: isFrom ? rel.toEmail : rel.fromEmail,
      requestId: rel.id
    };
  };

  return {
    friends, incoming, outgoing, loading,
    searchUser, sendRequest, acceptRequest, removeRelation, getFriendInfo
  };
}

// src/hooks/useDMMessages.js
import { useState, useEffect } from "react";
import {
  collection, query, orderBy, onSnapshot,
  addDoc, serverTimestamp, limit
} from "firebase/firestore";
import { db } from "../firebase";
import { getDMId } from "./useFriends";

export function useDMMessages(myUid, friendUid) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const dmId = myUid && friendUid ? getDMId(myUid, friendUid) : null;

  useEffect(() => {
    if (!dmId) return;
    const q = query(
      collection(db, "dms", dmId, "messages"),
      orderBy("createdAt", "asc"),
      limit(100)
    );
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, [dmId]);

  const sendMessage = async (text, user) => {
    if (!text.trim() || !dmId) return;
    await addDoc(collection(db, "dms", dmId, "messages"), {
      text: text.trim(),
      createdAt: serverTimestamp(),
      uid: user.uid,
      displayName: user.displayName,
      photoURL: user.photoURL
    });
  };

  return { messages, loading, sendMessage };
}

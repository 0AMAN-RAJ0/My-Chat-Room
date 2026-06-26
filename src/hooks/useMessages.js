// src/hooks/useMessages.js
import { useState, useEffect } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  serverTimestamp,
  limit
} from "firebase/firestore";
import { db } from "../firebase";

export function useMessages(roomId = "general") {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "rooms", roomId, "messages"),
      orderBy("createdAt", "asc"),
      limit(100)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(msgs);
      setLoading(false);
    });

    return unsubscribe;
  }, [roomId]);

  const sendMessage = async (text, user) => {
    if (!text.trim()) return;
    await addDoc(collection(db, "rooms", roomId, "messages"), {
      text: text.trim(),
      createdAt: serverTimestamp(),
      uid: user.uid,
      displayName: user.displayName,
      photoURL: user.photoURL
    });
  };

  return { messages, loading, sendMessage };
}

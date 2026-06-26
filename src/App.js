// src/App.js
import React from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ChatRoom from "./components/ChatRoom";
import Login from "./components/Login";

function AppContent() {
  const { currentUser } = useAuth();
  return currentUser ? <ChatRoom /> : <Login />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

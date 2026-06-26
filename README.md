# ChatRoom — Real-time Chat + Friends DM App

A full-featured real-time chat app built with React + Firebase.
Features public channels AND one-on-one private messaging with a friends system.

## Features

- Google sign-in / sign-out
- **Public Channels** — general, tech-talk, random, introductions
- **Friends System** — search users by email, send/accept/decline/cancel friend requests
- **Direct Messages** — private 1-on-1 real-time chat with friends
- **Remove Friend** — unfriend from the sidebar
- Pending request notifications with badge count
- Avatars, timestamps, sent/received bubble layout
- Clean dark sidebar + light chat panel UI

## Tech Stack

| Layer | Tech |
|-------|------|
| UI | React 18 |
| Auth | Firebase Authentication (Google) |
| Database | Firebase Firestore (real-time) |
| State | React Context + custom hooks |

---

## Setup — Step by Step

### 1. Create a Firebase Project

1. Go to https://console.firebase.google.com
2. Click **Add project** → name it (e.g. `chatroom-app`) → create
3. Click the **Web icon `</>`** to register a web app → give it a nickname
4. Copy the `firebaseConfig` object shown — you'll need it in Step 4

### 2. Enable Google Authentication

1. Firebase Console → **Build → Authentication → Get started**
2. **Sign-in method** tab → enable **Google** → add a support email → Save

### 3. Create Firestore Database

1. Firebase Console → **Build → Firestore Database → Create database**
2. Choose **Start in test mode** → pick a region → Done

### 4. Add Firestore Security Rules

In Firebase Console → Firestore → **Rules** tab, paste this and click **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Anyone logged in can read/write their own user profile
    // Anyone logged in can search other user profiles (read only)
    match /users/{uid} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == uid;
    }

    // Friend requests — participants can read/write/delete
    match /friendRequests/{reqId} {
      allow read, write, delete: if request.auth != null &&
        request.auth.uid in resource.data.participants;
      allow create: if request.auth != null &&
        request.auth.uid in request.resource.data.participants;
    }

    // Channel messages — any logged-in user
    match /rooms/{roomId}/messages/{msgId} {
      allow read, write: if request.auth != null;
    }

    // DM messages — only the two participants (dmId = uid1_uid2 sorted)
    match /dms/{dmId}/messages/{msgId} {
      allow read, write: if request.auth != null &&
        request.auth.uid in dmId.split('_');
    }
  }
}
```

### 5. Add Your Firebase Config

Open `src/firebase.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123:web:abc123"
};
```

### 6. Install and Run

```bash
npm install
npm start
```

Open http://localhost:3000

---

## How to Use

### Channels
Click any channel in the sidebar to chat with everyone in that room.

### Adding a Friend
1. Click the **+** button next to "Direct Messages" in the sidebar
2. Enter your friend's Google account email (exact match)
3. Click **Search** → then **Send Request**
4. Your friend will see the request under the 🔔 icon → they click ✓ to accept

### DM Chat
Once a friend accepts, they appear in the "Direct Messages" list.
Click their name to open a private conversation.

### Remove Friend
Hover over a friend's name in the sidebar → click the **×** button.
This deletes the friendship and the DM history link (messages remain in DB but are inaccessible).

---

## Project Structure

```
src/
├── firebase.js                    # Firebase init + exports
├── App.js                         # Root: Login or ChatRoom
├── index.js                       # Entry point + global CSS
├── contexts/
│   └── AuthContext.js             # Google auth + saves user to Firestore
├── hooks/
│   ├── useMessages.js             # Real-time channel messages
│   ├── useDMMessages.js           # Real-time DM messages
│   └── useFriends.js             # Friends CRUD + search
└── components/
    ├── Login.js                   # Google sign-in page
    ├── ChatRoom.js                # Main layout — channels + DMs
    ├── Sidebar.js                 # Nav: channels, friends, requests
    ├── DMChat.js                  # 1-on-1 DM view
    ├── AddFriend.js               # Search + send friend request modal
    ├── Message.js                 # Message bubble (own vs other)
    └── MessageInput.js            # Text input + send button
```

## Firestore Data Structure

```
users/
  {uid}/
    uid, displayName, email, photoURL, lastSeen

friendRequests/
  {reqId}/
    fromUid, fromName, fromPhoto, fromEmail
    toUid,   toName,   toPhoto,   toEmail
    participants: [uid1, uid2]
    status: "pending" | "accepted"
    createdAt

rooms/
  {roomId}/           (general | tech | random | introductions)
    messages/
      {msgId}/
        text, uid, displayName, photoURL, createdAt

dms/
  {uid1_uid2}/        (UIDs sorted alphabetically, joined with _)
    messages/
      {msgId}/
        text, uid, displayName, photoURL, createdAt
```

---

## Deploy to Vercel (Free)

```bash
npm run build
```

Drag the `build/` folder to https://vercel.com/new
OR connect your GitHub repo for automatic deploys on every push.

After deploying, add your Vercel URL to Firebase:
- Firebase Console → Authentication → Settings → **Authorized domains** → Add domain

---

## Interview Talking Points

- **Real-time** via Firestore `onSnapshot` — messages appear instantly, no polling
- **Friends system** uses a `friendRequests` collection with `participants` array for easy querying
- **DM conversation ID** is deterministic: two UIDs sorted and joined with `_` — so both users always reference the same document path
- **Auth state** in React Context means any component can access the current user without prop drilling
- **Custom hooks** (`useMessages`, `useDMMessages`, `useFriends`) separate all data logic from UI — a core React best practice
- **Security Rules** ensure users can only read/write their own DMs and profile

---

Built with React + Firebase | Internship Portfolio Project

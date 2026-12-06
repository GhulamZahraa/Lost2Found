import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

// .env se Admin credentials load ho rahe hain (GitHub par expose nahi honge)
export const ADMIN_EMAIL = (
  process.env.EXPO_PUBLIC_ADMIN_EMAIL || ""
).trim().toLowerCase();

export const ADMIN_PASSWORD = process.env.EXPO_PUBLIC_ADMIN_PASSWORD || "";

export const parsePucitEmail = (email) => {
  const cleanEmail = email.trim().toLowerCase();

  // Seeded Admin check (from .env)
  if (ADMIN_EMAIL && cleanEmail === ADMIN_EMAIL) {
    return { valid: true, role: "admin", campus: "All Campuses" };
  }

  // Student format: bcsf24m001@pucit.edu.pk (001-070 Old, 501-570 New)
  const studentRegex =
    /^(bcs|bse|bds|bit|bai|bsc)[fs]\d{2}[ma](00[1-9]|0[1-6]\d|070|50[1-9]|5[1-6]\d|570)@pucit\.edu\.pk$/;
  const studentMatch = cleanEmail.match(studentRegex);

  if (studentMatch) {
    const rollDigits = parseInt(studentMatch[2], 10);
    const campus = rollDigits <= 70 ? "Old Campus" : "New Campus";
    return { valid: true, role: "student", campus };
  }

  // Faculty format: imran.munawar@pucit.edu.pk
  const facultyRegex = /^[a-z]+\.[a-z]+@pucit\.edu\.pk$/;
  if (facultyRegex.test(cleanEmail)) {
    return { valid: true, role: "faculty", campus: "Both Campuses" };
  }

  return { valid: false, role: null, campus: null };
};

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  // Registered users list (Admin pre-seeded via .env & permanently hidden)
  const [users, setUsers] = useState([
    ...(ADMIN_EMAIL
      ? [
          {
            email: ADMIN_EMAIL,
            username: "zahra_admin",
            role: "admin",
            campus: "All Campuses",
            dept: "Administration",
            isPrivate: true,
            isSuspended: false,
          },
        ]
      : []),
    {
      email: "bcsf24m012@pucit.edu.pk",
      username: "ali_codes",
      role: "student",
      campus: "Old Campus",
      dept: "BCS",
      isPrivate: false,
      isSuspended: false,
    },
    {
      email: "bsef24a518@pucit.edu.pk",
      username: "sara_dev",
      role: "student",
      campus: "New Campus",
      dept: "BSE",
      isPrivate: true,
      isSuspended: false,
    },
  ]);

  // Dummy Lost & Found Posts
  const [posts, setPosts] = useState([
    {
      id: "101",
      type: "Found",
      title: "Black Casio Wrist Watch",
      category: "Watch",
      description: "Found near the front desk after Data Structures lecture.",
      location: "Lab 3, Ground Floor",
      campus: "Old Campus",
      dateTime: "2026-12-06 10:30 AM",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      authorUsername: "ali_codes",
      authorEmail: "bcsf24m012@pucit.edu.pk",
      isResolved: false,
    },
    {
      id: "102",
      type: "Lost",
      title: "Brown Leather Wallet",
      category: "Wallet",
      description: "Lost my brown wallet containing CNIC and university card.",
      location: "Room 12, Academic Block",
      campus: "New Campus",
      dateTime: "2026-12-05 02:15 PM",
      image: null,
      authorUsername: "sara_dev",
      authorEmail: "bsef24a518@pucit.edu.pk",
      isResolved: false,
    },
    {
      id: "103",
      type: "Found",
      title: "Honda Bike Keys with Red Keychain",
      category: "Keys",
      description: "Found lying near cafeteria entrance.",
      location: "Cafeteria",
      campus: "Old Campus",
      dateTime: "2026-12-04 01:00 PM",
      image:
        "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600",
      authorUsername: "ali_codes",
      authorEmail: "bcsf24m012@pucit.edu.pk",
      isResolved: true,
    },
  ]);

  // Item-based chat messages
  const [chats, setChats] = useState({
    101: [
      {
        id: "m1",
        sender: "sara_dev",
        text: "Assalam o Alaikum, I think this watch is mine! Is the strap slightly scratched?",
        time: "11:05 AM",
      },
    ],
  });

  const addPost = (newPost) => {
    setPosts((prev) => [
      { id: Date.now().toString(), isResolved: false, ...newPost },
      ...prev,
    ]);
  };

  const markPostResolved = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, isResolved: true } : p))
    );
  };

  const sendMessage = (postId, text) => {
    if (!currentUser || !text.trim()) return;
    const msg = {
      id: Date.now().toString(),
      sender: currentUser.username,
      text: text.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setChats((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), msg],
    }));
  };

  // Admin Actions
  const deletePost = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const toggleSuspendUser = (email) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.email === email ? { ...u, isSuspended: !u.isSuspended } : u
      )
    );
  };

  const toggleProfilePrivacy = () => {
    if (!currentUser) return;
    const updated = { ...currentUser, isPrivate: !currentUser.isPrivate };
    setCurrentUser(updated);
    setUsers((prev) =>
      prev.map((u) => (u.email === updated.email ? updated : u))
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        setUsers,
        posts,
        addPost,
        markPostResolved,
        chats,
        sendMessage,
        deletePost,
        toggleSuspendUser,
        toggleProfilePrivacy,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
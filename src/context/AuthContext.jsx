import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export const AuthContext = createContext(null);

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "admin@studyquest.local";
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";

const rememberUserProfile = (profile) => {
  const users = JSON.parse(localStorage.getItem("studyquestUsers") || "[]");
  const next = [profile, ...users.filter((user) => user.uid !== profile.uid)];
  localStorage.setItem("studyquestUsers", JSON.stringify(next));
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adminSession, setAdminSession] = useState(() => localStorage.getItem("studyquestAdmin") === "true");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);

      if (!firebaseUser) {
        setUser(null);
        setProfile(null);
        setLoading(false);
        return;
      }

      const fallbackProfile = {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "Scholar",
        role: "user",
      };

      try {
        const profileRef = doc(db, "users", firebaseUser.uid);
        const snapshot = await getDoc(profileRef);
        const profileData = snapshot.exists() ? snapshot.data() : fallbackProfile;
        const mergedProfile = { ...fallbackProfile, ...profileData, uid: firebaseUser.uid };

        if (!snapshot.exists()) {
          await setDoc(profileRef, { ...mergedProfile, createdAt: serverTimestamp() }, { merge: true });
        }

        rememberUserProfile(mergedProfile);
        setUser(firebaseUser);
        setProfile(mergedProfile);
      } catch (error) {
        console.warn("Using local auth profile fallback:", error);
        rememberUserProfile(fallbackProfile);
        setUser(firebaseUser);
        setProfile(fallbackProfile);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const register = useCallback(async (username, email, password) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: username });

    const profileData = {
      uid: credential.user.uid,
      email,
      displayName: username,
      role: "user",
      createdAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, "users", credential.user.uid), profileData, { merge: true });
    } catch (error) {
      console.warn("Could not save user profile to Firestore:", error);
    }

    rememberUserProfile({ ...profileData, createdAt: new Date().toISOString() });
    return credential.user;
  }, []);

  const login = useCallback((email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const adminLogin = useCallback((email, password) => {
    if (email.trim().toLowerCase() !== ADMIN_EMAIL.toLowerCase() || password !== ADMIN_PASSWORD) {
      throw new Error("Invalid admin credentials");
    }

    localStorage.setItem("studyquestAdmin", "true");
    setAdminSession(true);
  }, []);

  const adminLogout = useCallback(() => {
    localStorage.removeItem("studyquestAdmin");
    setAdminSession(false);
  }, []);

  const value = useMemo(() => ({
    user,
    profile,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: adminSession,
    register,
    login,
    logout,
    adminLogin,
    adminLogout,
  }), [adminLogin, adminLogout, adminSession, loading, login, logout, profile, register, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

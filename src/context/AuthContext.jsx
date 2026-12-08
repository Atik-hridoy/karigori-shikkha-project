import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db, isFirebaseConfigured } from '../firebase.js'

const AuthContext = createContext({
  user: null,
  profile: null,
  loading: false,
  isConfigured: false,
  signUp: async () => {},
  signIn: async () => {},
  logout: async () => {},
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(isFirebaseConfigured)

  useEffect(() => {
    if (!auth) {
      setLoading(false)
      return
    }
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser)
      if (currentUser && db) {
        try {
          const snap = await getDoc(doc(db, 'karigori_shikkha_users', currentUser.uid))
          setProfile(snap.exists() ? snap.data() : null)
        } catch {
          setProfile(null)
        }
      } else {
        setProfile(null)
      }
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const signUp = async ({ email, password, name, mobile, role, extra = {} }) => {
    if (!auth) throw new Error('Firebase is not configured yet.')
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    if (name) {
      await updateProfile(cred.user, { displayName: name })
    }
    const userProfile = {
      uid: cred.user.uid,
      email,
      name,
      mobile,
      role, // 'student' | 'instructor'
      ...extra,
      createdAt: serverTimestamp(),
    }
    if (db) {
      await setDoc(doc(db, 'karigori_shikkha_users', cred.user.uid), userProfile)
    }
    setProfile(userProfile)
    return cred.user
  }

  const signIn = async (email, password) => {
    if (!auth) throw new Error('Firebase is not configured yet.')
    const cred = await signInWithEmailAndPassword(auth, email, password)
    if (db) {
      try {
        const snap = await getDoc(doc(db, 'karigori_shikkha_users', cred.user.uid))
        if (snap.exists()) setProfile(snap.data())
      } catch {}
    }
    return cred.user
  }

  const logout = async () => {
    if (!auth) return
    await signOut(auth)
    setProfile(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isConfigured: isFirebaseConfigured,
        signUp,
        signIn,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

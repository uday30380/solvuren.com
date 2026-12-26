import { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase/config';
import { checkAdminAuthorization } from '../firebase/firestore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(Boolean(isFirebaseConfigured && auth));

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const authorized = await checkAdminAuthorization(currentUser);
        setIsAdmin(authorized);
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  async function signIn(email, password) {
    if (!isFirebaseConfigured || !auth) {
      const err = new Error(
        'Firebase Authentication is not configured. Populate .env with your Firebase project values.'
      );
      err.code = 'CONFIG_MISSING';
      throw err;
    }
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    const authorized = await checkAdminAuthorization(credential.user);
    setUser(credential.user);
    setIsAdmin(authorized);
    return { user: credential.user, isAdmin: authorized };
  }

  async function logout() {
    if (auth) {
      await signOut(auth);
    }
    setUser(null);
    setIsAdmin(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        isFirebaseConfigured,
        signIn,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}

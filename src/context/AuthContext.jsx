import { createContext, useContext, useEffect, useState } from 'react';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  linkWithCredential,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase/config';
import { checkAdminAuthorization } from '../firebase/firestore';
import { logAdminAction } from '../firebase/audit';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(Boolean(isFirebaseConfigured && auth));
  const [hasPasswordProvider, setHasPasswordProvider] = useState(false);

  const syncUserState = (currentUser) => {
    setUser(currentUser);
    setHasPasswordProvider(
      Boolean(currentUser?.providerData?.some((p) => p.providerId === 'password'))
    );
  };

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      syncUserState(currentUser);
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
    syncUserState(credential.user);
    setIsAdmin(authorized);
    return { user: credential.user, isAdmin: authorized };
  }

  async function signInWithGoogle() {
    if (!isFirebaseConfigured || !auth) {
      const err = new Error(
        'Firebase Authentication is not configured. Populate .env with your Firebase project values.'
      );
      err.code = 'CONFIG_MISSING';
      throw err;
    }
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const credential = await signInWithPopup(auth, provider);
    const authorized = await checkAdminAuthorization(credential.user);
    syncUserState(credential.user);
    setIsAdmin(authorized);
    return { user: credential.user, isAdmin: authorized };
  }

  async function sendPasswordReset(email) {
    if (!isFirebaseConfigured || !auth) {
      throw new Error('Firebase Authentication is not configured.');
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) {
      throw new Error('Enter your authorized admin email address first.');
    }
    await sendPasswordResetEmail(auth, cleanEmail);
  }

  /**
   * Securely attaches or updates an Email/Password login inside Firebase Authentication
   * (passwords are hashed server-side by Firebase Auth and NEVER stored in Firestore).
   */
  async function setOrUpdatePassword(newPassword) {
    if (!auth?.currentUser) {
      throw new Error('You must be signed in to update your password.');
    }
    const pwd = String(newPassword || '');
    if (pwd.length < 10) {
      throw new Error('Password must be at least 10 characters long.');
    }
    const current = auth.currentUser;
    const alreadyHasPassword = current.providerData?.some((p) => p.providerId === 'password');

    if (alreadyHasPassword) {
      await updatePassword(current, pwd);
      await logAdminAction('password_updated', 'auth/currentUser', 'Updated Email/Password credential');
    } else {
      const cred = EmailAuthProvider.credential(current.email, pwd);
      await linkWithCredential(current, cred);
      await logAdminAction('password_linked', 'auth/currentUser', 'Added Email/Password login');
    }

    await current.reload();
    syncUserState(auth.currentUser);
  }

  async function logout() {
    if (auth) {
      await signOut(auth);
    }
    syncUserState(null);
    setIsAdmin(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        hasPasswordProvider,
        isFirebaseConfigured,
        signIn,
        signInWithGoogle,
        sendPasswordReset,
        setOrUpdatePassword,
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

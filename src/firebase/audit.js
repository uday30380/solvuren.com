import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from './config';

export const AUDIT_LOGS_COLLECTION = 'admin_audit_logs';

/**
 * Appends an immutable audit entry for privileged admin actions.
 * Firestore security rules lock actorUid, actorEmail, and createdAt to the
 * authenticated caller and server clock, and forbid updates/deletes.
 */
export async function logAdminAction(action, target, summary = '') {
  try {
    if (!isFirebaseConfigured || !db || !auth?.currentUser) return;
    const { uid, email } = auth.currentUser;
    if (!uid || !email) return;

    await addDoc(collection(db, AUDIT_LOGS_COLLECTION), {
      action: String(action || 'unknown').slice(0, 60),
      target: String(target || 'unknown').slice(0, 160),
      summary: String(summary || '').slice(0, 500),
      actorUid: uid,
      actorEmail: email,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Primary authorized write already succeeded; never break admin UI if audit write is blocked.
  }
}

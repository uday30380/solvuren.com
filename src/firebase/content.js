import {
  collection,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';
import { DEFAULT_SITE_CONTENT } from '../data/defaultContent';
import { logAdminAction } from './audit';

export const SITE_CONTENT_COLLECTION = 'site_content';

/**
 * Merges a Firestore document over defaults while strictly preserving:
 * - empty arrays [] (when an admin deletes every item!)
 * - empty strings "" (when an admin clears a text field!)
 * - false booleans (when an admin hides/removes a section!)
 */
export function mergeContentDoc(defaults, remote) {
  if (remote === undefined) return defaults;
  if (remote === null) return defaults;
  if (Array.isArray(defaults)) {
    return Array.isArray(remote) ? remote : defaults;
  }
  if (typeof defaults === 'object' && defaults !== null) {
    if (typeof remote !== 'object' || Array.isArray(remote)) return defaults;
    const out = {};
    for (const key of Object.keys(defaults)) {
      out[key] = mergeContentDoc(defaults[key], remote[key]);
    }
    for (const key of Object.keys(remote)) {
      if (!(key in out) && key !== 'updatedAt' && key !== 'updatedBy') {
        out[key] = remote[key];
      }
    }
    return out;
  }
  return remote;
}

export function subscribeSiteContent(onUpdate, onError) {
  if (!isFirebaseConfigured || !db) {
    onUpdate(DEFAULT_SITE_CONTENT, { fromFirestore: false, docExists: {} });
    return () => {};
  }

  return onSnapshot(
    collection(db, SITE_CONTENT_COLLECTION),
    (snapshot) => {
      const merged = {};
      const docExists = {};
      const rawMap = new Map();
      snapshot.forEach((docSnap) => {
        rawMap.set(docSnap.id, docSnap.data());
        docExists[docSnap.id] = true;
      });
      for (const key of Object.keys(DEFAULT_SITE_CONTENT)) {
        merged[key] = mergeContentDoc(DEFAULT_SITE_CONTENT[key], rawMap.get(key));
      }
      onUpdate(merged, { fromFirestore: true, docExists });
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function saveSiteContentDoc(docId, data, authorEmail = 'admin') {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  if (!(docId in DEFAULT_SITE_CONTENT)) {
    throw new Error(`Unsupported content document: ${docId}`);
  }
  const cleanData = JSON.parse(JSON.stringify(data));
  await setDoc(doc(db, SITE_CONTENT_COLLECTION, docId), {
    ...cleanData,
    updatedAt: serverTimestamp(),
    updatedBy: authorEmail,
  });
  await logAdminAction('content_saved', `${SITE_CONTENT_COLLECTION}/${docId}`, 'Updated website section');
}

export async function seedAllDefaultContent(authorEmail = 'admin') {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  const batch = writeBatch(db);
  for (const [docId, payload] of Object.entries(DEFAULT_SITE_CONTENT)) {
    const cleanData = JSON.parse(JSON.stringify(payload));
    batch.set(doc(db, SITE_CONTENT_COLLECTION, docId), {
      ...cleanData,
      updatedAt: serverTimestamp(),
      updatedBy: authorEmail,
    });
  }
  await batch.commit();
  await logAdminAction('content_seeded', `${SITE_CONTENT_COLLECTION}/*`, 'Reset website defaults');
}

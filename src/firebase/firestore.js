import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { db, functions, isFirebaseConfigured, useCloudFunctions } from './config';
import { sanitizeText, validateConsultationForm, validateContactForm } from '../utils/validation';
import { LEAD_STATUS_OPTIONS } from '../utils/formatters';
import { logAdminAction } from './audit';

export const COLLECTIONS = {
  CONSULTATIONS: 'consultations',
  CONTACT_INQUIRIES: 'contact_inquiries',
  ADMINS: 'admins',
};

export const ALLOWED_ADMIN_EMAILS = new Set([
  'udaykiranvempati123@gmail.com',
  'sune.haveesh@gmail.com',
]);

function createBackendError(code, message) {
  const err = new Error(message);
  err.code = code;
  return err;
}

function assertConfigured() {
  if (!isFirebaseConfigured || !db) {
    throw createBackendError(
      'CONFIG_MISSING',
      'Form submissions are not connected to Firebase yet. Please configure the required environment variables (see .env.example) or contact our team directly.'
    );
  }
}

export async function submitConsultation(values) {
  if (values.website) {
    throw createBackendError('SPAM_REJECTED', 'Submission could not be processed.');
  }

  const errors = validateConsultationForm(values);
  if (Object.keys(errors).length > 0) {
    const err = createBackendError('VALIDATION_FAILED', 'Please review the highlighted fields.');
    err.fieldErrors = errors;
    throw err;
  }

  assertConfigured();

  const cleanPayload = {
    companyName: sanitizeText(values.companyName),
    monthlyRevenue: sanitizeText(values.monthlyRevenue),
    city: sanitizeText(values.city),
    firstName: sanitizeText(values.firstName),
    lastName: sanitizeText(values.lastName),
    businessEmail: sanitizeText(values.businessEmail).toLowerCase(),
    phoneNumber: sanitizeText(values.phoneNumber),
    practiceSpecialty: sanitizeText(values.practiceSpecialty),
    privacyConsent: true,
  };

  if (useCloudFunctions && functions) {
    const callable = httpsCallable(functions, 'submitConsultation');
    const result = await callable(cleanPayload);
    return { id: result.data?.id };
  }

  const docRef = await addDoc(collection(db, COLLECTIONS.CONSULTATIONS), {
    ...cleanPayload,
    status: 'New',
    source: 'Website',
    notes: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return { id: docRef.id };
}

export async function submitContactInquiry(values) {
  if (values.website) {
    throw createBackendError('SPAM_REJECTED', 'Submission could not be processed.');
  }

  const errors = validateContactForm(values);
  if (Object.keys(errors).length > 0) {
    const err = createBackendError('VALIDATION_FAILED', 'Please review the highlighted fields.');
    err.fieldErrors = errors;
    throw err;
  }

  assertConfigured();

  const cleanPayload = {
    name: sanitizeText(values.name),
    email: sanitizeText(values.email).toLowerCase(),
    phone: sanitizeText(values.phone),
    subject: sanitizeText(values.subject),
    message: sanitizeText(values.message, { preserveNewlines: true }),
  };

  if (useCloudFunctions && functions) {
    const callable = httpsCallable(functions, 'submitContactInquiry');
    const result = await callable(cleanPayload);
    return { id: result.data?.id };
  }

  const docRef = await addDoc(collection(db, COLLECTIONS.CONTACT_INQUIRIES), {
    ...cleanPayload,
    status: 'New',
    source: 'Website',
    notes: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return { id: docRef.id };
}

/**
 * Verifies whether a signed-in Firebase user is authorized as an administrator
 * either via custom claim (admin: true) or an active document in /admins/{uid}.
 */
export async function checkAdminAuthorization(user) {
  if (!user || !isFirebaseConfigured || !db) return false;

  try {
    const tokenResult = await user.getIdTokenResult(true);
    if (tokenResult?.claims?.admin === true) {
      return true;
    }
  } catch {
    // Fall back to verified email allowlist / /admins/{uid} lookup if token refresh fails.
  }

  if (
    user.emailVerified === true &&
    typeof user.email === 'string' &&
    ALLOWED_ADMIN_EMAILS.has(user.email.trim().toLowerCase())
  ) {
    return true;
  }

  try {
    const adminDoc = await getDoc(doc(db, COLLECTIONS.ADMINS, user.uid));
    return adminDoc.exists() && adminDoc.data()?.active !== false;
  } catch {
    return false;
  }
}

export async function fetchConsultations() {
  assertConfigured();
  const q = query(collection(db, COLLECTIONS.CONSULTATIONS), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchContactInquiries() {
  assertConfigured();
  const q = query(collection(db, COLLECTIONS.CONTACT_INQUIRIES), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function updateLeadStatus(collectionName, id, nextStatus) {
  assertConfigured();
  if (![COLLECTIONS.CONSULTATIONS, COLLECTIONS.CONTACT_INQUIRIES].includes(collectionName)) {
    throw createBackendError('INVALID_COLLECTION', 'Unsupported lead collection.');
  }
  if (!LEAD_STATUS_OPTIONS.includes(nextStatus)) {
    throw createBackendError('INVALID_STATUS', 'Unsupported lead status.');
  }

  await updateDoc(doc(db, collectionName, id), {
    status: nextStatus,
    updatedAt: serverTimestamp(),
  });
  await logAdminAction('lead_status_updated', `${collectionName}/${id}`, `Status -> ${nextStatus}`);
}

export async function addLeadNote(collectionName, id, text, authorEmail) {
  assertConfigured();
  if (![COLLECTIONS.CONSULTATIONS, COLLECTIONS.CONTACT_INQUIRIES].includes(collectionName)) {
    throw createBackendError('INVALID_COLLECTION', 'Unsupported lead collection.');
  }
  const cleanText = sanitizeText(text, { preserveNewlines: true });
  if (!cleanText || cleanText.length > 1000) {
    throw createBackendError('INVALID_NOTE', 'Note must be between 1 and 1,000 characters.');
  }

  const note = {
    id:
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    text: cleanText,
    author: authorEmail || 'admin',
    createdAt: new Date().toISOString(),
  };

  await updateDoc(doc(db, collectionName, id), {
    notes: arrayUnion(note),
    updatedAt: serverTimestamp(),
  });
  await logAdminAction('lead_note_added', `${collectionName}/${id}`, `Note length: ${cleanText.length}`);

  return note;
}

export async function deleteLead(collectionName, id) {
  assertConfigured();
  if (![COLLECTIONS.CONSULTATIONS, COLLECTIONS.CONTACT_INQUIRIES].includes(collectionName)) {
    throw createBackendError('INVALID_COLLECTION', 'Unsupported lead collection.');
  }
  await deleteDoc(doc(db, collectionName, id));
  await logAdminAction('lead_deleted', `${collectionName}/${id}`, 'Deleted lead record');
}

const { onCall, HttpsError } = require('firebase-functions/v2/https');
const admin = require('firebase-admin');

if (!admin.apps.length) {
  admin.initializeApp();
}

const db = admin.firestore();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_REVENUES = new Set([
  'under-25k',
  '25k-75k',
  '75k-200k',
  '200k-500k',
  'over-500k',
]);
const ALLOWED_SPECIALTIES = new Set([
  'primary-care',
  'cardiology',
  'dermatology',
  'orthopedics',
  'surgery-hospital',
  'pediatrics',
  'obgyn',
  'chiropractic',
  'physical-therapy',
  'mental-health',
  'urgent-care',
  'telehealth',
  'other',
]);

function str(val) {
  return typeof val === 'string' ? val.trim() : '';
}

function phoneDigits(val) {
  return str(val).replace(/\D/g, '');
}

async function hasRecentDuplicate(collectionName, emailField, emailValue) {
  const twoMinutesAgo = admin.firestore.Timestamp.fromMillis(Date.now() - 2 * 60 * 1000);
  const snap = await db
    .collection(collectionName)
    .where(emailField, '==', emailValue)
    .where('createdAt', '>=', twoMinutesAgo)
    .limit(1)
    .get();
  return !snap.empty;
}

const ALLOWED_ORIGINS = [
  'https://solvuren.com',
  'https://www.solvuren.com',
  'https://solvuren.web.app',
  'https://solvuren.firebaseapp.com',
];

exports.submitConsultation = onCall({ cors: ALLOWED_ORIGINS, region: 'us-central1' }, async (request) => {
  const data = request.data || {};
  const companyName = str(data.companyName);
  const monthlyRevenue = str(data.monthlyRevenue);
  const city = str(data.city);
  const firstName = str(data.firstName);
  const lastName = str(data.lastName);
  const businessEmail = str(data.businessEmail).toLowerCase();
  const phoneNumber = str(data.phoneNumber);
  const practiceSpecialty = str(data.practiceSpecialty);
  const privacyConsent = data.privacyConsent === true;

  if (companyName.length < 2 || companyName.length > 150) {
    throw new HttpsError('invalid-argument', 'Company Name is required (2–150 characters).');
  }
  if (!ALLOWED_REVENUES.has(monthlyRevenue)) {
    throw new HttpsError('invalid-argument', 'Invalid monthly revenue selection.');
  }
  if (city.length < 2 || city.length > 120) {
    throw new HttpsError('invalid-argument', 'City is required.');
  }
  if (firstName.length < 1 || firstName.length > 80) {
    throw new HttpsError('invalid-argument', 'First Name is required.');
  }
  if (lastName.length < 1 || lastName.length > 80) {
    throw new HttpsError('invalid-argument', 'Last Name is required.');
  }
  if (!EMAIL_REGEX.test(businessEmail) || businessEmail.length > 254) {
    throw new HttpsError('invalid-argument', 'Enter a valid business email address.');
  }
  const digits = phoneDigits(phoneNumber);
  if (digits.length < 10 || digits.length > 15 || phoneNumber.length > 25) {
    throw new HttpsError('invalid-argument', 'Enter a valid phone number.');
  }
  if (!ALLOWED_SPECIALTIES.has(practiceSpecialty)) {
    throw new HttpsError('invalid-argument', 'Invalid practice specialty selection.');
  }
  if (!privacyConsent) {
    throw new HttpsError('invalid-argument', 'Privacy consent is required.');
  }

  const duplicate = await hasRecentDuplicate('consultations', 'businessEmail', businessEmail);
  if (duplicate) {
    throw new HttpsError(
      'already-exists',
      'A consultation request with this email was submitted recently. Please wait a couple of minutes before trying again.'
    );
  }

  const docRef = await db.collection('consultations').add({
    companyName,
    monthlyRevenue,
    city,
    firstName,
    lastName,
    businessEmail,
    phoneNumber,
    practiceSpecialty,
    privacyConsent: true,
    status: 'New',
    source: 'Website',
    notes: [],
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  return { id: docRef.id };
});

exports.submitContactInquiry = onCall({ cors: ALLOWED_ORIGINS, region: 'us-central1' }, async (request) => {
  const data = request.data || {};
  const name = str(data.name);
  const email = str(data.email).toLowerCase();
  const phone = str(data.phone);
  const subject = str(data.subject);
  const message = str(data.message);

  if (name.length < 2 || name.length > 120) {
    throw new HttpsError('invalid-argument', 'Full Name is required.');
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    throw new HttpsError('invalid-argument', 'Enter a valid email address.');
  }
  const digits = phoneDigits(phone);
  if (digits.length < 10 || digits.length > 15 || phone.length > 25) {
    throw new HttpsError('invalid-argument', 'Enter a valid phone number.');
  }
  if (subject.length < 2 || subject.length > 150) {
    throw new HttpsError('invalid-argument', 'Subject is required.');
  }
  if (message.length < 10 || message.length > 2500) {
    throw new HttpsError('invalid-argument', 'Message must be 10–2,500 characters.');
  }

  const duplicate = await hasRecentDuplicate('contact_inquiries', 'email', email);
  if (duplicate) {
    throw new HttpsError(
      'already-exists',
      'An inquiry with this email was submitted recently. Please wait a couple of minutes before trying again.'
    );
  }

  const docRef = await db.collection('contact_inquiries').add({
    name,
    email,
    phone,
    subject,
    message,
    status: 'New',
    source: 'Website',
    notes: [],
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  return { id: docRef.id };
});

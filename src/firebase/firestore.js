import {
  collection, doc, setDoc, addDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp,
} from 'firebase/firestore';
import { db } from './config';
import {
  EMPLOYEES, PROFILES, UPLOADS, DUPLICATE_RECORDS, FAILED_RECORDS, ACTIVITY_LOG,
} from '../data/mockData';

export function updateDocById(collectionName, id, patch) {
  return updateDoc(doc(db, collectionName, id), patch);
}

export function deleteDocById(collectionName, id) {
  return deleteDoc(doc(db, collectionName, id));
}

export function logActivity({ who, action, target, type }) {
  return addDoc(collection(db, 'activityLog'), {
    who, action, target, type,
    time: 'Just now',
    createdAt: serverTimestamp(),
  });
}

export async function addProfileDoc(profile) {
  const ref = await addDoc(collection(db, 'profiles'), {
    ...profile,
    createdAt: serverTimestamp(),
  });
  await logActivity({ who: profile.by, action: 'added a profile manually', target: profile.name, type: 'profile' });
  return ref.id;
}

export async function addUploadDoc(upload) {
  const ref = await addDoc(collection(db, 'uploads'), {
    ...upload,
    createdAt: serverTimestamp(),
  });
  await logActivity({ who: upload.by, action: 'uploaded a file', target: upload.file, type: 'upload' });
  return ref.id;
}

export async function seedDatabase() {
  const batch = writeBatch(db);

  EMPLOYEES.forEach((e) => batch.set(doc(db, 'employees', e.id), e));
  PROFILES.forEach((p) => batch.set(doc(db, 'profiles', p.id), { ...p, byUid: null }));
  UPLOADS.forEach((u) => batch.set(doc(db, 'uploads', u.id), { ...u, byUid: null, storagePath: null }));
  DUPLICATE_RECORDS.forEach((d) => batch.set(doc(db, 'duplicates', d.id), { ...d, resolved: false }));
  FAILED_RECORDS.forEach((f) => batch.set(doc(db, 'failedRecords', f.id), { ...f, fixed: false }));
  ACTIVITY_LOG.forEach((a) => batch.set(doc(db, 'activityLog', a.id), a));

  await batch.commit();
}

export async function setUserDoc(uid, data) {
  await setDoc(doc(db, 'users', uid), data, { merge: true });
}

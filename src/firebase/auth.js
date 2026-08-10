import {
  signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile,
} from 'firebase/auth';
import { auth } from './config';
import { setUserDoc } from './firestore';

export function signIn(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signUp(name, email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name });
  await setUserDoc(cred.user.uid, { name, email, role: 'employee' });
  return cred;
}

export function logout() {
  return signOut(auth);
}

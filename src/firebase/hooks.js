import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, collection, query, orderBy as fbOrderBy } from 'firebase/firestore';
import { auth, db } from './config';

export function useAuthUser() {
  const [authUser, setAuthUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      if (!user) {
        setProfile(null);
        setLoading(false);
      }
    });
    return unsubAuth;
  }, []);

  useEffect(() => {
    if (!authUser) return undefined;
    setLoading(true);
    const unsubDoc = onSnapshot(doc(db, 'users', authUser.uid), (snap) => {
      setProfile(snap.exists() ? snap.data() : null);
      setLoading(false);
    });
    return unsubDoc;
  }, [authUser]);

  return { authUser, profile, loading };
}

export function useCollection(name, { orderByField } = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const colRef = collection(db, name);
    const q = orderByField ? query(colRef, fbOrderBy(orderByField)) : colRef;
    const unsub = onSnapshot(q, (snap) => {
      setData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, [name, orderByField]);

  return { data, loading };
}

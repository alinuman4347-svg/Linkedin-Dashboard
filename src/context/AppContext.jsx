import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useAuthUser } from '../firebase/hooks';
import { addProfileDoc } from '../firebase/firestore';
import { logout as firebaseLogout } from '../firebase/auth';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { authUser, profile, loading: authLoading } = useAuthUser();
  const [collapsed, setCollapsed] = useState(false);
  const [route, setRoute] = useState('dashboard');
  const [toast, setToast] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const openUpload = useCallback(() => setUploadOpen(true), []);
  const closeUpload = useCallback(() => setUploadOpen(false), []);
  const addProfile = useCallback((profile) => addProfileDoc({ ...profile, byUid: authUser?.uid || null }), [authUser]);
  const logout = useCallback(() => firebaseLogout(), []);

  const role = profile?.role === 'admin' ? 'admin' : 'employee';
  const isAdmin = role === 'admin';
  const currentUser = {
    name: profile?.name || authUser?.displayName || authUser?.email || '',
    email: profile?.email || authUser?.email || '',
    roleLabel: isAdmin ? 'Administrator' : 'Employee',
  };

  const value = {
    authUser, authLoading,
    role,
    isAdmin,
    collapsed, setCollapsed,
    route, setRoute,
    toast, showToast,
    uploadOpen, openUpload, closeUpload,
    currentUser,
    currentEmployeeName: currentUser.name,
    addProfile,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

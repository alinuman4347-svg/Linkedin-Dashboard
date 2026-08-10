import { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import ToastHost from './components/common/ToastHost';
import UploadModal from './components/upload/UploadModal';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import AllProfilesPage from './pages/AllProfilesPage';
import AddProfilePage from './pages/AddProfilePage';
import UploadHistoryPage from './pages/UploadHistoryPage';
import EmployeesPage from './pages/EmployeesPage';
import ReportsPage from './pages/ReportsPage';
import DuplicatesPage from './pages/DuplicatesPage';
import FailedRecordsPage from './pages/FailedRecordsPage';
import ActivityLogPage from './pages/ActivityLogPage';
import DataExportPage from './pages/DataExportPage';
import SettingsPage from './pages/SettingsPage';

const ADMIN_ONLY_ROUTES = ['employees', 'reports', 'activity', 'export'];

const PAGES = {
  dashboard: Dashboard,
  profiles: AllProfilesPage,
  add: AddProfilePage,
  history: UploadHistoryPage,
  employees: EmployeesPage,
  reports: ReportsPage,
  duplicates: DuplicatesPage,
  failed: FailedRecordsPage,
  activity: ActivityLogPage,
  export: DataExportPage,
  settings: SettingsPage,
};

function Shell() {
  const { isAdmin, route, setRoute } = useApp();

  useEffect(() => {
    if (!isAdmin && ADMIN_ONLY_ROUTES.includes(route)) setRoute('dashboard');
  }, [isAdmin, route, setRoute]);

  const Page = PAGES[route] || Dashboard;

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <Header />
        <main className="app-content">
          <Page />
        </main>
      </div>
      <UploadModal />
      <ToastHost />
    </div>
  );
}

function Root() {
  const { authUser, authLoading } = useApp();

  if (authLoading) {
    return <div className="login-screen">Loading…</div>;
  }
  if (!authUser) {
    return <LoginPage />;
  }
  return <Shell />;
}

export default function App() {
  return (
    <AppProvider>
      <Root />
    </AppProvider>
  );
}

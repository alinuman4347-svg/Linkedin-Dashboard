import { useApp } from '../context/AppContext';
import KpiCards from '../components/dashboard/KpiCards';
import ActivityChart from '../components/dashboard/ActivityChart';
import DonutChart from '../components/dashboard/DonutChart';
import LocationBarChart from '../components/dashboard/LocationBarChart';
import CompanyBarChart from '../components/dashboard/CompanyBarChart';
import QuickActions from '../components/dashboard/QuickActions';
import EmployeeTable from '../components/tables/EmployeeTable';
import UploadsTable from '../components/tables/UploadsTable';
import ProfilesTable from '../components/tables/ProfilesTable';

export default function Dashboard() {
  const { isAdmin, setRoute } = useApp();

  return (
    <div className="page-stack">
      <KpiCards />

      <div className="grid-2-1">
        <ActivityChart />
        <DonutChart />
      </div>

      <div className="grid-1-1">
        <LocationBarChart />
        <CompanyBarChart />
      </div>

      {isAdmin && <EmployeeTable limit={8} onViewAll={() => setRoute('employees')} />}

      <UploadsTable limit={6} />

      <ProfilesTable limit={10} showLeadFilter />

      <QuickActions />
    </div>
  );
}

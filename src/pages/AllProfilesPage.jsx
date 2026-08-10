import ProfilesTable from '../components/tables/ProfilesTable';

export default function AllProfilesPage() {
  return (
    <div className="page-stack">
      <ProfilesTable title="All Profiles" showLeadFilter />
    </div>
  );
}

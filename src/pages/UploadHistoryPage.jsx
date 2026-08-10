import UploadsTable from '../components/tables/UploadsTable';

export default function UploadHistoryPage() {
  return (
    <div className="page-stack">
      <UploadsTable title="Upload History" showFilters />
    </div>
  );
}

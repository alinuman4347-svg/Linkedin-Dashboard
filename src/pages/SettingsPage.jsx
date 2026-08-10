import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { setUserDoc, seedDatabase } from '../firebase/firestore';

export default function SettingsPage() {
  const { authUser, isAdmin, currentUser, showToast } = useApp();
  const [name, setName] = useState(currentUser.name);
  const email = currentUser.email;
  const [notifs, setNotifs] = useState({ uploads: true, duplicates: true, weeklyReport: false });
  const [seeding, setSeeding] = useState(false);

  async function save(e) {
    e.preventDefault();
    await setUserDoc(authUser.uid, { name: name.trim() });
    showToast('Settings saved');
  }

  async function handleSeed() {
    setSeeding(true);
    try {
      await seedDatabase();
      showToast('Sample data seeded into Firestore');
    } catch (err) {
      showToast(`Seed failed: ${err.message}`);
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div className="page-stack">
      <form className="panel form-panel" style={{ maxWidth: 560 }} onSubmit={save}>
        <div className="panel-title" style={{ marginBottom: 4 }}>Account Settings</div>
        <div className="form-hint">{currentUser.roleLabel} account</div>

        <div className="form-grid" style={{ marginTop: 18 }}>
          <label className="field field-wide">
            <span>Full Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field field-wide">
            <span>Email Address</span>
            <input value={email} readOnly disabled />
          </label>
        </div>

        <div className="panel-title" style={{ fontSize: 14, margin: '22px 0 10px' }}>Notification Preferences</div>
        <label className="checkbox-row">
          <input type="checkbox" checked={notifs.uploads} onChange={() => setNotifs((n) => ({ ...n, uploads: !n.uploads }))} />
          <span>Email me when an upload finishes processing</span>
        </label>
        <label className="checkbox-row">
          <input type="checkbox" checked={notifs.duplicates} onChange={() => setNotifs((n) => ({ ...n, duplicates: !n.duplicates }))} />
          <span>Notify me about new duplicate profiles</span>
        </label>
        <label className="checkbox-row">
          <input type="checkbox" checked={notifs.weeklyReport} onChange={() => setNotifs((n) => ({ ...n, weeklyReport: !n.weeklyReport }))} />
          <span>Send me a weekly data-quality report</span>
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Save Changes</button>
        </div>
      </form>

      {isAdmin && (
        <div className="panel form-panel" style={{ maxWidth: 560 }}>
          <div className="panel-title" style={{ marginBottom: 4 }}>Sample Data</div>
          <div className="form-hint">
            Populate Firestore with the built-in demo dataset (employees, profiles, uploads, duplicates, failed
            records, activity log). Safe to run again — it overwrites the same sample records rather than
            duplicating them.
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-primary" onClick={handleSeed} disabled={seeding}>
              {seeding ? 'Seeding…' : 'Seed Sample Data'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

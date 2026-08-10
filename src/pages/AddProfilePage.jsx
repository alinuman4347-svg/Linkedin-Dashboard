import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LEAD_STATUS_STYLE } from '../data/mockData';

const EMPTY = {
  name: '', email: '', location: '', company: '', title: '', industry: '',
  url: '', website: '', phone: '', lead: 'New', notes: '',
};

const LEAD_OPTIONS = Object.keys(LEAD_STATUS_STYLE);

export default function AddProfilePage() {
  const { showToast, addProfile, currentUser, setRoute } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required';
    if (!form.email.trim()) nextErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    addProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      location: form.location.trim() || '—',
      company: form.company.trim() || '—',
      title: form.title.trim() || '—',
      url: form.url.trim() || 'https://linkedin.com/in/unknown',
      by: currentUser.name,
      date: 'Jul 28, 2026',
      lead: form.lead,
    });
    showToast(`${form.name.trim()} added to profiles`);
    setForm(EMPTY);
    setRoute('profiles');
  }

  return (
    <div className="page-stack">
      <div className="panel form-panel">
        <div className="panel-title" style={{ marginBottom: 4 }}>New LinkedIn Profile</div>
        <div className="form-hint">Fields marked with * are required.</div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field">
            <span>Full Name *</span>
            <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Jane Doe" />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>
          <label className="field">
            <span>Email *</span>
            <input value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="jane.doe@company.com" />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>
          <label className="field">
            <span>Location</span>
            <input value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="Germany" />
          </label>
          <label className="field">
            <span>Company</span>
            <input value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="Microsoft" />
          </label>
          <label className="field">
            <span>Job Title</span>
            <input value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="Product Manager" />
          </label>
          <label className="field">
            <span>Industry</span>
            <input value={form.industry} onChange={(e) => update('industry', e.target.value)} placeholder="Software" />
          </label>
          <label className="field">
            <span>LinkedIn Profile URL</span>
            <input value={form.url} onChange={(e) => update('url', e.target.value)} placeholder="https://linkedin.com/in/janedoe" />
          </label>
          <label className="field">
            <span>Company Website</span>
            <input value={form.website} onChange={(e) => update('website', e.target.value)} placeholder="https://company.com" />
          </label>
          <label className="field">
            <span>Phone Number</span>
            <input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+49 30 1234 5678" />
          </label>
          <label className="field">
            <span>Lead Status</span>
            <select className="select" value={form.lead} onChange={(e) => update('lead', e.target.value)}>
              {LEAD_OPTIONS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </label>
          <label className="field field-wide">
            <span>Notes</span>
            <textarea rows={4} value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Additional context about this lead…" />
          </label>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setForm(EMPTY)}>Clear Form</button>
            <button type="submit" className="btn btn-primary">
              <UserPlus size={15} strokeWidth={2} />
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useRef, useState } from 'react';
import { X, UploadCloud, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { STEP_LABELS } from '../../data/mockData';
import { uploadFile } from '../../firebase/storage';
import { addUploadDoc } from '../../firebase/firestore';

const MOCK_SHEETS = [
  { name: 'Sheet1 - Leads', rows: 612 },
  { name: 'Sheet2 - Archive', rows: 340 },
  { name: 'Sheet3 - Notes', rows: 58 },
];

const PREVIEW_ROWS = [
  { name: 'Anna Keller', email: 'anna.keller@microsoft.com', company: 'Microsoft', location: 'Germany' },
  { name: 'David Osei', email: 'david.osei@amazon.co.uk', company: 'Amazon', location: 'United Kingdom' },
  { name: 'Sophie Laurent', email: 'sophie.laurent@sap.com', company: 'SAP', location: 'France' },
  { name: 'Ravi Kapoor', email: 'ravi.kapoor@siemens.com', company: 'Siemens', location: 'United Kingdom' },
];

const COLUMN_MAP = [
  { source: 'Column A: full_name', target: 'Full Name' },
  { source: 'Column B: email_addr', target: 'Email' },
  { source: 'Column C: org', target: 'Company' },
  { source: 'Column D: city_country', target: 'Location' },
  { source: 'Column E: role_title', target: 'Job Title' },
  { source: 'Column F: li_url', target: 'LinkedIn Profile URL' },
];

const VALIDATION_SUMMARY = [
  { label: 'Valid rows', value: 578, bg: '#f0fdf4', color: '#16a34a' },
  { label: 'Missing required fields', value: 22, bg: '#fffbeb', color: '#d97706' },
  { label: 'Invalid emails', value: 8, bg: '#fef2f2', color: '#dc2626' },
  { label: 'Ready to review', value: 612, bg: '#eef4ff', color: '#2563eb' },
];

const DUPLICATE_PREVIEW = [
  { name: 'Anna Keller', email: 'anna.keller@microsoft.com' },
  { name: "Liam O'Brien", email: 'liam.obrien@sap.com' },
  { name: 'Nina Weber', email: 'nina.weber@siemens.com' },
];

const IMPORT_TOTALS = { total: 612, ready: 578, dup: 22, failed: 12 };
const FALLBACK_FILE_NAME = 'linkedin_leads_july_w5.xlsx';

export default function UploadModal() {
  const { uploadOpen, closeUpload, showToast, authUser, currentUser } = useApp();
  const [step, setStep] = useState(1);
  const [sheet, setSheet] = useState(0);
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  if (!uploadOpen) return null;

  const fileName = file?.name || FALLBACK_FILE_NAME;

  function reset() {
    setStep(1);
    setSheet(0);
    setFile(null);
    setDragOver(false);
    setSubmitting(false);
  }

  function handleClose() {
    closeUpload();
    reset();
  }

  function pickFile(picked) {
    if (!picked) return;
    setFile(picked);
    setStep(2);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    pickFile(e.dataTransfer.files?.[0]);
  }

  async function handleConfirmImport() {
    setSubmitting(true);
    try {
      let storagePath = null;
      if (file) {
        const { path } = await uploadFile(file, authUser.uid);
        storagePath = path;
      }
      await addUploadDoc({
        file: fileName,
        by: currentUser.name,
        byUid: authUser.uid,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        rows: IMPORT_TOTALS.total,
        imported: IMPORT_TOTALS.ready,
        dup: IMPORT_TOTALS.dup,
        failed: IMPORT_TOTALS.failed,
        status: 'Completed',
        storagePath,
      });
      setStep(8);
    } catch (err) {
      showToast(`Upload failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  function handleDone() {
    closeUpload();
    reset();
    showToast(`Import complete: ${IMPORT_TOTALS.ready} of ${IMPORT_TOTALS.total} records imported`);
  }

  const next = () => setStep((s) => Math.min(8, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="modal-title">Upload Excel File</div>
            <div className="modal-subtitle">Step {step} of 8 — {STEP_LABELS[step - 1]}</div>
          </div>
          <button type="button" className="icon-btn" onClick={handleClose} aria-label="Close">
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        <div className="step-dots">
          {STEP_LABELS.map((label, i) => (
            <div key={label} className={`step-dot${i + 1 <= step ? ' filled' : ''}`} />
          ))}
        </div>

        <div className="modal-body">
          {step === 1 && (
            <div
              className={`dropzone${dragOver ? ' drag-over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              <UploadCloud size={34} strokeWidth={1.8} color="#2563eb" />
              <div className="dropzone-title">Drag &amp; drop your file here</div>
              <div className="dropzone-sub">Supports .xlsx, .xls, .csv — up to 25MB</div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                style={{ display: 'none' }}
                onChange={(e) => pickFile(e.target.files?.[0])}
              />
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: 16 }}
                onClick={() => fileInputRef.current?.click()}
              >
                Browse Files
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="step-intro">Select the worksheet to import from <b>{fileName}</b></div>
              {MOCK_SHEETS.map((sh, i) => (
                <div
                  key={sh.name}
                  className={`sheet-row${sheet === i ? ' selected' : ''}`}
                  onClick={() => setSheet(i)}
                >
                  <div className={`radio-dot${sheet === i ? ' checked' : ''}`} />
                  <span className="sheet-name">{sh.name}</span>
                  <span className="sheet-rows">{sh.rows} rows</span>
                </div>
              ))}
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="step-intro">Preview of the first rows</div>
              <div className="table-scroll" style={{ border: '1px solid #eef0f6', borderRadius: 10 }}>
                <table className="data-table compact">
                  <thead>
                    <tr><th>Name</th><th>Email</th><th>Company</th><th>Location</th></tr>
                  </thead>
                  <tbody>
                    {PREVIEW_ROWS.map((r) => (
                      <tr key={r.email}>
                        <td>{r.name}</td><td className="cell-muted">{r.email}</td>
                        <td className="cell-muted">{r.company}</td><td className="cell-muted">{r.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div className="step-intro">Map spreadsheet columns to system fields</div>
              {COLUMN_MAP.map((m) => (
                <div className="column-map-row" key={m.source}>
                  <div className="map-source">{m.source}</div>
                  <ChevronRight size={14} strokeWidth={2} color="#8a90a3" />
                  <div className="map-target">{m.target}</div>
                </div>
              ))}
            </div>
          )}

          {step === 5 && (
            <div>
              <div className="step-intro">Validation results</div>
              <div className="validation-grid">
                {VALIDATION_SUMMARY.map((v) => (
                  <div key={v.label} className="validation-card" style={{ background: v.bg }}>
                    <div className="validation-value" style={{ color: v.color }}>{v.value}</div>
                    <div className="validation-label">{v.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div>
              <div className="step-intro">{DUPLICATE_PREVIEW.length} possible duplicates found — choose how to handle them</div>
              {DUPLICATE_PREVIEW.map((d) => (
                <div className="dup-row" key={d.email}>
                  <div>
                    <div className="cell-name">{d.name}</div>
                    <div className="cell-sub">{d.email} · matches existing record</div>
                  </div>
                  <span className="badge" style={{ background: '#fef3c7', color: '#b45309' }}>Duplicate</span>
                </div>
              ))}
            </div>
          )}

          {step === 7 && (
            <div>
              <div className="step-intro">Confirm import summary before proceeding</div>
              <div className="summary-box">
                <div className="summary-row"><span>Source file</span><b>{fileName}</b></div>
                <div className="summary-row"><span>Worksheet</span><b>{MOCK_SHEETS[sheet].name}</b></div>
                <div className="summary-row"><span>Total rows</span><b>{IMPORT_TOTALS.total}</b></div>
                <div className="summary-row"><span style={{ color: '#16a34a' }}>Ready to import</span><b>{IMPORT_TOTALS.ready}</b></div>
                <div className="summary-row"><span style={{ color: '#f59e0b' }}>Duplicates flagged</span><b>{IMPORT_TOTALS.dup}</b></div>
              </div>
            </div>
          )}

          {step === 8 && (
            <div className="import-result">
              <div className="result-check"><CheckCircle2 size={28} strokeWidth={2.2} color="#16a34a" /></div>
              <div className="result-title">Import Completed</div>
              <div className="result-sub">{IMPORT_TOTALS.ready} of {IMPORT_TOTALS.total} records imported successfully</div>
              <div className="result-grid">
                <div className="result-card" style={{ background: '#f0fdf4' }}><div style={{ color: '#16a34a' }}>{IMPORT_TOTALS.ready}</div><span>Imported</span></div>
                <div className="result-card" style={{ background: '#fffbeb' }}><div style={{ color: '#f59e0b' }}>{IMPORT_TOTALS.dup}</div><span>Duplicates</span></div>
                <div className="result-card" style={{ background: '#fef2f2' }}><div style={{ color: '#ef4444' }}>{IMPORT_TOTALS.failed}</div><span>Failed</span></div>
              </div>
            </div>
          )}
        </div>

        <div className="modal-foot">
          <button type="button" className="btn btn-ghost" style={{ visibility: step === 1 ? 'hidden' : 'visible' }} onClick={back}>
            Back
          </button>
          {step === 8 ? (
            <button type="button" className="btn btn-success" onClick={handleDone}>Done</button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={step === 7 ? handleConfirmImport : next}
              disabled={submitting}
            >
              {step === 7 ? (submitting ? 'Importing…' : 'Confirm Import') : 'Next'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

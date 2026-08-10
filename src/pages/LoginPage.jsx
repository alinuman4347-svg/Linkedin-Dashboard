import { useState } from 'react';
import { LogIn, UserPlus } from 'lucide-react';
import { signIn, signUp } from '../firebase/auth';

export default function LoginPage() {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'signin') {
        await signIn(email, password);
      } else {
        await signUp(name, email, password);
      }
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-screen">
      <form className="panel form-panel login-panel" onSubmit={handleSubmit}>
        <div className="brand-mark" style={{ marginBottom: 16 }}>LD</div>
        <div className="panel-title" style={{ marginBottom: 4 }}>
          {mode === 'signin' ? 'Sign in to LinkedIn DCS' : 'Create your account'}
        </div>
        <div className="form-hint">
          {mode === 'signin' ? 'Use your workspace email and password.' : 'New accounts start with employee access.'}
        </div>

        <div className="form-grid" style={{ marginTop: 18 }}>
          {mode === 'signup' && (
            <label className="field field-wide">
              <span>Full Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" required />
            </label>
          )}
          <label className="field field-wide">
            <span>Email Address</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane.doe@company.com" required />
          </label>
          <label className="field field-wide">
            <span>Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" minLength={6} required />
          </label>
        </div>

        {error && <div className="field-error" style={{ marginTop: 12 }}>{error}</div>}

        <div className="form-actions" style={{ justifyContent: 'space-between' }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); }}
          >
            {mode === 'signin' ? 'Need an account? Sign up' : 'Have an account? Sign in'}
          </button>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {mode === 'signin' ? <LogIn size={15} strokeWidth={2} /> : <UserPlus size={15} strokeWidth={2} />}
            {busy ? 'Please wait…' : mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </form>
    </div>
  );
}

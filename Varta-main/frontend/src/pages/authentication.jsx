import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import '../App.css';

export default function Authentication() {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const [error, setError] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [formState, setFormState] = React.useState(0);
  const [busy, setBusy] = React.useState(false);
  const { handleRegister, handleLogin } = React.useContext(AuthContext);
  const navigate = useNavigate();

  const handleAuth = async (event) => {
    event.preventDefault(); setError(''); setMessage(''); setBusy(true);
    try {
      if (formState === 0) {
        await handleLogin(username, password);
      } else {
        const result = await handleRegister(name, username, password);
        setMessage(result || 'Account created. Please sign in.');
        setFormState(0); setPassword('');
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Something went wrong. Please try again.');
    } finally { setBusy(false); }
  };

  return (
    <main className="auth-page">
      <div className="auth-orb auth-orb-one"/><div className="auth-orb auth-orb-two"/>
      <Link className="brand auth-brand" to="/"><span className="brand-mark">V</span><span>VARTA</span></Link>
      <section className="auth-layout">
        <div className="auth-story"><div className="eyebrow"><span className="live-dot"/> YOUR SPACE TO CONNECT</div><h1>Closer is just<br/><span>one call away.</span></h1><p>Sign in and pick up where your conversations left off.</p><div className="auth-story-line"><span>✦</span> Every conversation connects.</div></div>
        <div className="auth-card">
          <div className="auth-card-heading"><span className="auth-symbol">V</span><h2>{formState === 0 ? 'Welcome back' : 'Create your account'}</h2><p>{formState === 0 ? 'Enter your details to continue to VARTA.' : 'A better way to stay connected starts here.'}</p></div>
          <div className="auth-tabs"><button className={formState === 0 ? 'active' : ''} onClick={() => {setFormState(0);setError('');}}>Sign in</button><button className={formState === 1 ? 'active' : ''} onClick={() => {setFormState(1);setError('');}}>Create account</button></div>
          <form onSubmit={handleAuth} className="auth-form">
            {formState === 1 && <label>Full name<input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required autoComplete="name"/></label>}
            <label>Username<input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your username" required autoComplete="username"/></label>
            <label>Password<input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Enter your password" required autoComplete={formState === 0 ? 'current-password' : 'new-password'}/></label>
            {error && <p className="auth-error" role="alert">{error}</p>}{message && <p className="auth-success" role="status">{message}</p>}
            <button className="primary-cta auth-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : formState === 0 ? 'Sign in' : 'Create account'} <span>↗</span></button>
          </form>
          <p className="auth-back">Just visiting? <button onClick={() => navigate('/aljk23')}>Join as a guest</button></p>
        </div>
      </section>
      <footer className="varta-footer auth-footer"><span>VARTA © {new Date().getFullYear()}</span><span>Private conversations. Real connections.</span></footer>
    </main>
  );
}

import React, { useContext, useState } from 'react';
import withAuth from '../utils/withAuth';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {
  const navigate = useNavigate();
  const [meetingCode, setMeetingCode] = useState('');
  const { addToUserHistory } = useContext(AuthContext);
  const handleJoinVideoCall = async (event) => {
    event.preventDefault();
    const code = meetingCode.trim();
    if (!code) return;
    try { await addToUserHistory(code); } catch (error) { console.error('Could not save meeting history:', error); }
    navigate(`/${code}`);
  };
  const handleLogout = () => { localStorage.removeItem('token'); navigate('/auth'); };
  return (
    <main className="app-shell">
      <header className="dashboard-nav"><Link className="brand" to="/"><span className="brand-mark">V</span><span>VARTA</span></Link><div className="dashboard-nav-actions"><button className="text-nav-button" onClick={() => navigate('/history')}>◷ <span>History</span></button><button className="logout-button" onClick={handleLogout}>Log out</button></div></header>
      <section className="dashboard-content">
        <div className="dashboard-copy"><div className="eyebrow"><span className="live-dot"/> YOUR MEETING SPACE</div><h1>Make room for<br/><span>good conversations.</span></h1><p>Start a new conversation or join your team with a meeting code. Your next great idea could be one call away.</p>
          <form className="join-card" onSubmit={handleJoinVideoCall}><label htmlFor="meeting-code">Have a meeting code?</label><div className="join-input-row"><input id="meeting-code" value={meetingCode} onChange={e => setMeetingCode(e.target.value)} placeholder="Enter meeting code"/><button className="primary-cta" type="submit">Join meeting <span>↗</span></button></div><small>Enter the code shared by your host to join a room.</small></form>
        </div>
        <div className="dashboard-art"><div className="dashboard-art-glow"/><div className="dashboard-art-card"><div className="art-top"><span>VARTA ROOM</span><span className="secure-label">● READY</span></div><div className="art-main-icon">V</div><strong>Good to see you.</strong><small>Your next conversation starts here.</small><div className="art-bottom"><i/><i/><i/><i/></div></div><div className="art-caption">✦ Stay close, wherever you are.</div></div>
      </section>
      <footer className="varta-footer dashboard-footer"><span>VARTA © {new Date().getFullYear()}</span><span>Every conversation connects.</span></footer>
    </main>
  );
}
export default withAuth(HomeComponent);

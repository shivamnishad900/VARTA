import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css';

export default function History() {
  const { getHistoryOfUser } = useContext(AuthContext);
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    const fetchHistory = async () => {
      try { const history = await getHistoryOfUser(); if (active) setMeetings(Array.isArray(history) ? history : []); }
      catch (error) { console.error('Could not load meeting history:', error); }
      finally { if (active) setLoading(false); }
    };
    fetchHistory(); return () => { active = false; };
  }, []);
  const formatDate = (value) => { const date = new Date(value); return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString(undefined, {day:'numeric',month:'short',year:'numeric'}); };
  return (
    <main className="app-shell history-page"><header className="dashboard-nav"><Link className="brand" to="/"><span className="brand-mark">V</span><span>VARTA</span></Link><button className="logout-button" onClick={() => navigate('/home')}>← Back to dashboard</button></header>
      <section className="history-content"><div className="eyebrow"><span className="live-dot"/> YOUR RECENT CONNECTIONS</div><h1>Meeting <span>history.</span></h1><p className="history-intro">Pick up a previous conversation whenever you're ready.</p>
        {loading ? <div className="empty-history">Loading your meetings…</div> : meetings.length ? <div className="history-grid">{meetings.map((meeting, index) => <article className="history-card" key={meeting._id || `${meeting.meetingCode}-${index}`}><div className="history-card-icon">◷</div><div className="history-card-info"><small>MEETING ROOM</small><strong>{meeting.meetingCode || 'Meeting'}</strong><span>{formatDate(meeting.date)}</span></div><button onClick={() => navigate(`/${meeting.meetingCode}`)}>Rejoin ↗</button></article>)}</div> : <div className="empty-history"><span>◷</span><strong>No meetings yet</strong><p>Your meeting history will appear here after you join a room.</p><button className="primary-cta" onClick={() => navigate('/home')}>Go to dashboard ↗</button></div>}
      </section><footer className="varta-footer dashboard-footer"><span>VARTA © {new Date().getFullYear()}</span><span>Every conversation connects.</span></footer>
    </main>
  );
}

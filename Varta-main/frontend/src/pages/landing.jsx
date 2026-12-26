import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <main className="varta-landing">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <nav className="varta-nav">
        <Link className="brand" to="/"><span className="brand-mark">V</span><span>VARTA</span></Link>
        <div className="nav-links">
          <a href="#features">Features</a>
          <button className="nav-guest" onClick={() => navigate('/aljk23')}>Join as Guest</button>
          <button className="nav-login" onClick={() => navigate('/auth')}>Log in</button>
          <button className="nav-signup" onClick={() => navigate('/auth')}>Get started <span>↗</span></button>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> SIMPLE. CLEAR. CONNECTED.</div>
          <h1>Bring every<br/><span>conversation</span><br/>closer.</h1>
          <p className="hero-description">Meaningful conversations shouldn't have a distance. Meet face-to-face, share ideas, and stay connected with VARTA.</p>
          <div className="hero-actions">
            <button className="primary-cta" onClick={() => navigate('/auth')}>Start a meeting <span>↗</span></button>
            <button className="secondary-cta" onClick={() => navigate('/aljk23')}>Join as guest <span>→</span></button>
          </div>
          <div className="hero-note"><span className="avatar-stack"><i>V</i><i>+</i><i>∞</i></span><span>Good conversations start here.</span></div>
        </div>
        <div className="hero-visual" aria-label="Illustration of a video meeting">
          <div className="visual-glow" />
          <div className="call-window">
            <div className="call-top"><div className="window-dots"><i/><i/><i/></div><span>VARTA · TEAM ROOM</span><span className="secure-label">● LIVE</span></div>
            <div className="participant-grid">
              <div className="participant participant-a"><div className="person person-a">A</div><span>Alex Morgan</span><b>●</b></div>
              <div className="participant participant-b"><div className="person person-b">J</div><span>Jordan Lee</span><b>●</b></div>
              <div className="participant participant-c"><div className="person person-c">S</div><span>Sam Taylor</span><b>●</b></div>
              <div className="participant participant-d"><div className="person person-d">Y</div><span>You</span><b>●</b></div>
            </div>
            <div className="call-controls"><span>⌕</span><span>◖</span><span className="end-call">×</span><span>▣</span><span>•••</span></div>
          </div>
          <div className="floating-card"><span className="floating-icon">✦</span><div><strong>You're connected</strong><small>Make this moment count.</small></div><span className="signal-bars">▂▅▇</span></div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        </div>
      </section>

      <section className="feature-strip" id="features">
        <div><span className="feature-icon">◎</span><p><strong>Face-to-face</strong><small>See the people you miss</small></p></div>
        <div><span className="feature-icon">⌁</span><p><strong>Easy to join</strong><small>Connect with a simple link</small></p></div>
        <div><span className="feature-icon">✧</span><p><strong>Stay in sync</strong><small>Conversations that flow</small></p></div>
      </section>
      <footer className="varta-footer"><span>VARTA © {new Date().getFullYear()}</span><span>Every conversation connects.</span></footer>
    </main>
  );
}

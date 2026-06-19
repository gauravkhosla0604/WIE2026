import { useEffect, useState } from 'react';
import './TransitionPage.css';

export default function TransitionPage({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [activePhase, setActivePhase] = useState(0);
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    const phases = [
      { duration: 1500, text: 'INITIALIZING CREWMATE PROTOCOL...' },
      { duration: 1500, text: 'ESTABLISHING SECURE CONNECTION...' },
      { duration: 1500, text: 'DECRYPTING MISSION FILES...' },
      { duration: 1000, text: 'TRANSMISSION LOCKED...' },
    ];

    let currentPhase = 0;
    let currentProgress = 0;
    let phaseStartTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const elapsed = now - phaseStartTime;
      const phase = phases[currentPhase];

      // Progress within current phase
      const phaseProgress = Math.min(elapsed / phase.duration, 1);
      currentProgress = (currentPhase / phases.length) * 100 + (phaseProgress / phases.length) * 100;

      setProgress(currentProgress);
      setActivePhase(currentPhase);

      // Random glitch effect
      if (Math.random() > 0.85) {
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 100);
      }

      // Move to next phase
      if (phaseProgress >= 1) {
        currentPhase++;
        if (currentPhase >= phases.length) {
          // Complete - transition to game
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 800);
          return;
        }
        phaseStartTime = Date.now();
      }

      requestAnimationFrame(animate);
    };

    const frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  const phases = [
    'INITIALIZING CREWMATE PROTOCOL...',
    'ESTABLISHING SECURE CONNECTION...',
    'DECRYPTING MISSION FILES...',
    'TRANSMISSION LOCKED...',
  ];

  return (
    <div className="transition-container">
      {/* Scanlines overlay */}
      <div className="scanlines"></div>

      {/* Animated stars background */}
      <div className="transition-stars" aria-hidden="true"></div>

      <div className="transition-content">
        {/* Top accent */}
        <div className="top-accent"></div>

        {/* Title */}
        <div className={`transition-title ${glitchActive ? 'glitch' : ''}`}>
          <span className="title-text">CREWMATE</span>
          <div className="title-divider"></div>
          <span className="title-text">PROTOCOL</span>
        </div>

        {/* Main status display */}
        <div className="status-panel">
          <div className="status-header">
            <span className="status-label">▸ SYSTEM STATUS</span>
            <div className="status-indicator">
              <div className="indicator-dot"></div>
              <span>ONLINE</span>
            </div>
          </div>

          {/* Phase display */}
          <div className="phase-display">
            {phases.map((phase, idx) => (
              <div
                key={idx}
                className={`phase-line ${
                  idx < activePhase ? 'completed' : idx === activePhase ? 'active' : 'pending'
                }`}
              >
                <span className="phase-marker">[{idx === activePhase ? '•' : idx < activePhase ? '✓' : '○'}]</span>
                <span className="phase-text">{phase}</span>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="progress-container">
            <div className="progress-label">
              <span>COMPLETION</span>
              <span className="progress-percent">{Math.floor(progress)}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              <div className="progress-segments">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="segment"></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Data stream effect */}
        <div className="data-stream">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="stream-line" style={{ '--delay': `${i * 0.3}s` }}>
              <span className="stream-char">{'░'.repeat(Math.random() * 20 + 10)}</span>
            </div>
          ))}
        </div>

        {/* Bottom accent */}
        <div className="bottom-accent"></div>

        {/* Loading dots */}
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="corner corner-tl"></div>
      <div className="corner corner-tr"></div>
      <div className="corner corner-bl"></div>
      <div className="corner corner-br"></div>
    </div>
  );
}

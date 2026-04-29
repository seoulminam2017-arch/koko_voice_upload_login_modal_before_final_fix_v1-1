import '../styles/feed.css';
import { useEffect, useState } from 'react';

interface Props {
  onNext: () => void;
}

export default function Splash({ onNext }: Props) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="splash-screen">
      {/* 장식 점 */}
      <div className="deco-dot" />
      <div className="deco-dot" />
      <div className="deco-dot" />
      <div className="deco-dot" />

      <div className="splash-top">
        <div className="splash-logo">
          <span className="splash-koko">KOKO</span>
          <span className="splash-voice">VOICE</span>
        </div>
        <div className="splash-tagline">GLOBAL K-POP AUDITION PLATFORM</div>
      </div>

      <div className="splash-emblem">
        <div className="emblem-ring-outer" />
        <div className="emblem-ring-middle" />
        <div className="emblem-ring-inner" />
        <div className="emblem-center">
          <div className="emblem-text-global">
            GLOBAL
            <br />
            K-POP
            <br />
            AUDITION
          </div>
          <div className="emblem-divider" />
          <div className="emblem-flag">🇰🇷</div>
        </div>
      </div>

      <div className="splash-bottom">
        <div className="splash-origin">
          SEOUL, <span>KOREA</span>
        </div>
        <div className="splash-mission">
          <em>Born in Seoul.</em>
          <br />
          Made for the World.
        </div>
      </div>

      <div className="splash-loader">
        <div className="splash-loader-fill" />
      </div>

      {loaded && (
        <div className="splash-cta" onClick={onNext}>
          <div className="splash-cta-btn">START YOUR AUDITION</div>
          <div className="splash-cta-sub">TAP TO CONTINUE</div>
        </div>
      )}
    </div>
  );
}

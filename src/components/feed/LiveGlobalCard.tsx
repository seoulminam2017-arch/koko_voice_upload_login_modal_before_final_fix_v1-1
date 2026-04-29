import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/feed.css';
import { useI18n } from '../../lib/i18n';

const COUNTRIES = [
  {
    flag: '🇺🇸',
    name: 'USA',
    count: '3.1k',
    pct: 92,
    color: 'linear-gradient(90deg,#4361ff,#6b8aff)',
  },
  {
    flag: '🇰🇷',
    name: 'KOREA',
    count: '2.4k',
    pct: 80,
    color: 'linear-gradient(90deg,#ff0000,#ff6666)',
  },
  {
    flag: '🇧🇷',
    name: 'BRAZIL',
    count: '1.8k',
    pct: 65,
    color: 'linear-gradient(90deg,#00e676,#69f0ae)',
  },
  {
    flag: '🇮🇩',
    name: 'INDO',
    count: '1.1k',
    pct: 42,
    color: 'linear-gradient(90deg,#ffd60a,#ffe566)',
  },
  {
    flag: '🇯🇵',
    name: 'JAPAN',
    count: '1.2k',
    pct: 38,
    color: 'linear-gradient(90deg,#ffd60a,#ffe566)',
  },
];

const MAP_POINTS = [
  { cls: 'pt-kr', left: '76%', top: '38%', label: 'KR' },
  { cls: 'pt-us', left: '22%', top: '42%', label: 'US' },
  { cls: 'pt-br', left: '28%', top: '72%', label: 'BR' },
  { cls: 'pt-jp', left: '80%', top: '40%', label: 'JP' },
  { cls: 'pt-fr', left: '46%', top: '32%', label: 'FR' },
  { cls: 'pt-th', left: '70%', top: '52%', label: 'TH' },
];

export default function LiveGlobalCard() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [count, setCount] = useState(14847);

  // 실시간 카운터 증가
  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 3));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="lg-card">
      {/* 배경 */}
      <div className="lg-bg" />

      {/* 헤더 */}
      <div className="lg-header">
        <div className="lg-live-badge">
          <div className="lg-live-dot" />
          <span className="lg-live-text">LIVE NOW</span>
        </div>
        <div className="lg-title-wrap">
          <div className="lg-eyebrow">🌍 GLOBAL AUDITION</div>
          <div className="lg-title">LIVE GLOBAL</div>
        </div>
      </div>

      {/* 세계 지도 */}
      <div className="lg-map">
        <div className="lg-map-inner">
          {/* 간략 대륙 SVG */}
          <svg
            className="lg-world-svg"
            viewBox="0 0 360 180"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 30 40 Q 50 30 80 35 Q 100 30 110 50 Q 115 70 100 85 Q 80 95 60 90 Q 40 85 30 70 Z"
              fill="#4361ff"
              opacity="0.4"
            />
            <path
              d="M 70 100 Q 90 95 100 110 Q 105 130 95 155 Q 80 165 65 155 Q 55 140 60 120 Z"
              fill="#00e676"
              opacity="0.4"
            />
            <path
              d="M 155 30 Q 175 25 185 35 Q 190 50 180 60 Q 165 65 155 55 Z"
              fill="#a855f7"
              opacity="0.4"
            />
            <path
              d="M 160 70 Q 185 65 195 80 Q 200 105 190 130 Q 175 145 160 135 Q 148 115 150 90 Z"
              fill="#ffd60a"
              opacity="0.3"
            />
            <path
              d="M 195 25 Q 250 20 290 35 Q 310 50 305 70 Q 290 85 260 80 Q 230 75 205 65 Q 190 50 195 25 Z"
              fill="#ff6b6b"
              opacity="0.35"
            />
            <path
              d="M 270 110 Q 300 105 315 120 Q 320 135 305 145 Q 285 148 272 135 Z"
              fill="#4361ff"
              opacity="0.3"
            />
          </svg>

          {/* 국가 포인트 */}
          {MAP_POINTS.map((p) => (
            <div
              key={p.cls}
              className={`lg-map-point ${p.cls}`}
              style={{ left: p.left, top: p.top }}
            >
              <div className="lg-point-ring" />
              <div className="lg-point-dot" />
              <div className="lg-point-label">{p.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 실시간 카운터 */}
      <div className="lg-counter">
        <div className="lg-counter-num">{count.toLocaleString()}</div>
        <div className="lg-counter-suffix">
          <div className="lg-counter-unit">{t('liveCard.counter')}</div>
          <div className="lg-counter-label">AUDITION NOW</div>
        </div>
      </div>

      {/* 국가별 바 차트 */}
      <div className="lg-bars">
        {COUNTRIES.map((c, i) => (
          <div key={c.name} className="lg-bar-row">
            <span className="lg-bar-flag">{c.flag}</span>
            <span className="lg-bar-country">{c.name}</span>
            <div className="lg-bar-track">
              <div
                className="lg-bar-fill"
                style={{
                  width: `${c.pct}%`,
                  background: c.color,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            </div>
            <span className="lg-bar-count">{c.count}</span>
          </div>
        ))}
      </div>

      {/* 하단 메시지 */}
      <div className="lg-footer">
        <div className="lg-footer-globe">🌍</div>
        <div>
          <div className="lg-footer-main">
            {t('liveCard.globalMsg')}
          </div>
          <div className="lg-footer-sub">
            {t('liveCard.participants').replace('{count}', count.toLocaleString())}
            <br />
            {t('liveCard.showTalent')}
          </div>
        </div>
      </div>

      {/* 참가 버튼 */}
      <button className="lg-join-btn" onClick={() => navigate('/upload')}>
        🎤 {t('liveCard.joinNow')}
      </button>
    </div>
  );
}

import { useState } from 'react';
import '../styles/feed.css';

type ProfileTab = 'videos' | 'liked' | 'stats';

interface Video {
  id: string;
  title: string;
  category: 'VOCAL' | 'DANCE' | 'RAP';
  likes: string;
  date: string;
  emoji: string;
  thumbType: 'vocal' | 'dance' | 'rap';
}

const MY_VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'Attention 커버',
    category: 'VOCAL',
    likes: '12.5k',
    date: '2025.01.15',
    emoji: '🎤',
    thumbType: 'vocal',
  },
  {
    id: 'v2',
    title: 'Rush Hour 댄스',
    category: 'DANCE',
    likes: '8.3k',
    date: '2025.01.08',
    emoji: '💃',
    thumbType: 'dance',
  },
  {
    id: 'v3',
    title: 'Starlight 발라드',
    category: 'VOCAL',
    likes: '5.1k',
    date: '2024.12.28',
    emoji: '🌟',
    thumbType: 'vocal',
  },
];

export default function Profile() {
  const [tab, setTab] = useState<ProfileTab>('videos');

  return (
    <div className="pf-screen pf-myvoice-screen">
      <div className="pf-myvoice-hero">
        <button className="pf-settings">⚙️</button>

        <div className="pf-avatar-wrap">
          <div className="pf-avatar">
            🇧🇷
            <div className="pf-avatar-edit">✏️</div>
          </div>

          <div className="pf-name">@KokoStar_Maria</div>
          <div className="pf-country">🇧🇷 BRAZIL · SAO PAULO</div>
          <div className="pf-koko-badge">⭐ KOKO PICK</div>
        </div>

        <div className="pf-myvoice-stats">
          {[
            { num: '8', label: 'VIDEOS' },
            { num: '12.5k', label: 'LIKES' },
            { num: '3.2k', label: 'FANS' },
          ].map((s) => (
            <div key={s.label} className="pf-myvoice-stat-item">
              <div className="pf-myvoice-stat-num">{s.num}</div>
              <div className="pf-myvoice-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pf-myvoice-card">
        <div className="pf-myvoice-card-eyebrow">✨ MY VOICE</div>
        <div className="pf-myvoice-card-title">Your story is building</div>
        <div className="pf-myvoice-card-text">
          업로드한 영상이 쌓이고 있고,
          <br />
          글로벌 팬들이 당신을 발견하고 있어요.
        </div>

        <button className="pf-myvoice-secondary-btn">
          View My Star Potential
        </button>
      </div>

      <div className="pf-tabs">
        {(['videos', 'liked', 'stats'] as ProfileTab[]).map((tabType) => (
          <button
            key={tabType}
            className={`pf-tab ${tab === tabType ? 'active' : ''}`}
            onClick={() => setTab(tabType)}
          >
            {tabType === 'videos'
              ? '🎬 내 영상'
              : tabType === 'liked'
              ? '❤️ 좋아요'
              : '📊 통계'}
          </button>
        ))}
      </div>

      {tab === 'videos' && (
        <div className="pf-video-list">
          {MY_VIDEOS.map((v) => (
            <div key={v.id} className="pf-video-item pf-myvoice-video-item">
              <div className={`pf-video-thumb pf-thumb-${v.thumbType}`}>
                {v.emoji}
                <div className="pf-play-overlay">
                  <div className="pf-play-circle">▶</div>
                </div>
              </div>

              <div className="pf-video-info">
                <div className="pf-video-top">
                  <div className="pf-video-title">{v.title}</div>
                  <div className="pf-video-date">{v.date}</div>
                </div>

                <div className="pf-video-meta">
                  <span
                    className={`pf-video-cat cat-${
                      v.category.toLowerCase()[0]
                    }`}
                  >
                    {v.category}
                  </span>
                  <span className="pf-video-votes">❤️ {v.likes} likes</span>
                </div>

                <div className="pf-video-bar">
                  <div
                    className="pf-video-fill"
                    style={{
                      width:
                        v.id === 'v1' ? '82%' : v.id === 'v2' ? '58%' : '36%',
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'liked' && (
        <div className="pf-empty">
          <div className="pf-empty-icon">❤️</div>
          <div className="pf-empty-text">좋아요한 영상이 없습니다</div>
        </div>
      )}

      {tab === 'stats' && (
        <div className="pf-empty">
          <div className="pf-empty-icon">📊</div>
          <div className="pf-empty-text">통계는 다음 단계에서 연결합니다</div>
        </div>
      )}
    </div>
  );
}

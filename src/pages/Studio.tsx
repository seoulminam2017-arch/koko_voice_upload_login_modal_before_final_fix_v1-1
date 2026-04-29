import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../lib/i18n';
import '../styles/feed.css';
import AiMusicVaultModal from '../features/ai-music/AiMusicVaultModal';

type Category = 'VOCAL' | 'DANCE' | 'RAP';
type PartType = 'VOCAL' | 'DANCE' | 'RAP';

interface Track {
  id: string;
  name: string;
  category: Category;
  duration: string;
  mood: string;
  emoji: string;
  coverType: 'vocal' | 'dance' | 'rap';
  difficulty: number;
}

const TRACKS: Track[] = [
  {
    id: 't1',
    name: 'ATTENTION',
    category: 'VOCAL',
    duration: '3:24',
    mood: '강렬한 팝 · 따라 부르기 쉬워요',
    emoji: '🎤',
    coverType: 'vocal',
    difficulty: 3,
  },
  {
    id: 't2',
    name: 'NEON DREAMS',
    category: 'DANCE',
    duration: '3:11',
    mood: '몽환적 R&B · 춤추고 싶어지는 곡',
    emoji: '💃',
    coverType: 'dance',
    difficulty: 2,
  },
  {
    id: 't3',
    name: 'FIRE FLOW',
    category: 'RAP',
    duration: '2:58',
    mood: '강한 힙합 · 자신있게 질러봐요',
    emoji: '🎧',
    coverType: 'rap',
    difficulty: 4,
  },
  {
    id: 't4',
    name: 'STARLIGHT',
    category: 'VOCAL',
    duration: '4:02',
    mood: '감성 발라드 · 감정을 담아보세요',
    emoji: '🌟',
    coverType: 'vocal',
    difficulty: 5,
  },
  {
    id: 't5',
    name: 'RUSH HOUR',
    category: 'DANCE',
    duration: '3:33',
    mood: '신나는 댄스 · 기분 업되는 곡',
    emoji: '⚡',
    coverType: 'dance',
    difficulty: 3,
  },
];

const WAVE_HEIGHTS = [
  8, 14, 20, 10, 24, 16, 28, 12, 18, 22, 10, 26, 14, 20, 8, 24, 18, 12, 28, 16,
  10, 22, 14, 26, 8, 20, 16, 12, 24, 18,
];

function TrackCard({
  track,
  isActive,
  onSelect,
}: {
  track: Track;
  isActive: boolean;
  onSelect: () => void;
}) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const [selectedPart, setSelectedPart] = useState<PartType>(track.category);

  const catClass =
    track.category === 'VOCAL'
      ? 'cat-v'
      : track.category === 'DANCE'
      ? 'cat-d'
      : 'cat-r';

  return (
    <div
      className={`st-track-card ${isActive ? 'active' : ''}`}
      onClick={onSelect}
    >
      <div className="st-track-top">
        <div className={`st-track-cover st-cover-${track.coverType}`}>
          {track.emoji}
        </div>

        <div className="st-track-meta">
          <div className="st-track-name">{track.name}</div>
          <div className="st-track-info-row">
            <span className={`st-track-cat ${catClass}`}>{track.category}</span>
            <span className="st-track-duration">{track.duration}</span>
          </div>
          <div className="st-track-mood">{track.mood}</div>
        </div>

        <div className="st-difficulty">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className={`st-diff-dot ${i < track.difficulty ? 'filled' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="st-mr-player">
        <div className="st-mr-controls">
          <button
            className={`st-mr-play ${playing ? 'playing' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setPlaying((p) => !p);
            }}
          >
            {playing ? '⏸' : '▶'}
          </button>

          <div className="st-mr-waveform">
            {WAVE_HEIGHTS.map((h, i) => (
              <div
                key={i}
                className={`st-mr-bar ${playing && i < 10 ? 'played' : ''} ${
                  playing && i === 10 ? 'current' : ''
                }`}
                style={{ height: `${h}px` }}
              />
            ))}
          </div>

          <span className="st-mr-time">{track.duration}</span>
        </div>
      </div>

      <div className="st-part-select">
        {(['VOCAL', 'DANCE', 'RAP'] as PartType[]).map((part) => {
          const partClass =
            selectedPart === part
              ? part === 'VOCAL'
                ? 'active-v'
                : part === 'DANCE'
                ? 'active-d'
                : 'active-r'
              : '';

          const partEmoji =
            part === 'VOCAL' ? '🎤' : part === 'DANCE' ? '💃' : '🎧';

          return (
            <button
              key={part}
              className={`st-part-btn ${partClass}`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPart(part);
              }}
            >
              {partEmoji} {part}
            </button>
          );
        })}
      </div>

      <button
        className="st-audition-btn"
        onClick={(e) => {
          e.stopPropagation();
          navigate('/upload');
        }}
      >
        🎬 {t('studio.joinAudition')}
      </button>
    </div>
  );
}

function CreateCard({
  variant,
  title,
  subtitle,
  buttonText,
  onClick,
}: {
  variant: 'official' | 'justsing' | 'producer';
  title: string;
  subtitle: string;
  buttonText: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`create-card create-card-${variant}`}
      onClick={onClick}
    >
      <div className="create-card-overlay" />
      <div className="create-card-content">
        <div className="create-card-kicker">
          {variant === 'official' && '🎤 OFFICIAL'}
          {variant === 'justsing' && '🎵 JUST SING'}
          {variant === 'producer' && '🎧 PRODUCER'}
        </div>

        <div className="create-card-title">{title}</div>
        <div className="create-card-subtitle">{subtitle}</div>

        <div className="create-card-button">
          <span>{buttonText}</span>
          <span>→</span>
        </div>
      </div>
    </button>
  );
}

export default function Studio() {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState<string>('t1');
  const [showVault, setShowVault] = useState(false);

  return (
    <div className="st-screen">
      <div className="st-hero">
        <div className="st-hero-texture" />
        <div className="st-hero-glow" />

        <div className="st-on-air">
          <div className="st-on-air-dot" />
          <span className="st-on-air-text">ON AIR</span>
        </div>

        <button
          onClick={() => navigate('/songs')}
          style={{
            position: 'absolute',
            top: 16,
            left: 20,
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#c0c0d0',
            fontSize: 15,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
          }}
        >
          ✕
        </button>

        <div className="st-mic-wrap">
          <div className="st-mic">🎙️</div>
          <div className="st-mic-stand" />
          <div className="st-mic-base" />
        </div>

        <div className="st-title-wrap">
          <div className="st-title">C R E A T E</div>
          <div className="st-subtitle">SING · AUDITION · PRODUCE</div>
        </div>
      </div>

      <div className="st-body">
        {/* 🎵 AI MUSIC STUDIO */}
        <button
          onClick={() => setShowVault(true)}
          style={{
            width: '100%',
            marginBottom: '16px',
            padding: '16px',
            borderRadius: 16,
            background: 'linear-gradient(135deg, #ff0000, #7f77dd)',
            border: 'none',
            color: '#fff',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          🎵 AI MUSIC STUDIO
          <div style={{ fontSize: 11, opacity: 0.8, marginTop: 4 }}>
            AI 음악 생성 / 업로드 / 오디션 연결
          </div>
        </button>

        <div className="create-section">
          <CreateCard
            variant="official"
            title="OFFICIAL AUDITION"
            subtitle="공식 오디션에 바로 참여하세요"
            buttonText="START"
            onClick={() => navigate('/producer')}
          />

          <div className="create-row">
            <CreateCard
              variant="justsing"
              title="JUST SING"
              subtitle="트랙을 고르고 자유롭게 노래하세요"
              buttonText="SELECT TRACK"
              onClick={() => {
                const trackSection =
                  document.getElementById('track-list-section');
                if (trackSection) {
                  const y =
                    trackSection.getBoundingClientRect().top +
                    window.scrollY -
                    120;

                  window.scrollTo({
                    top: y,
                    behavior: 'smooth',
                  });
                }
              }}
            />

            <CreateCard
              variant="producer"
              title="PRODUCER"
              subtitle="트랙을 만들고 바로 불러보세요"
              buttonText="CREATE TRACK"
              onClick={() => navigate('/producer')}
            />
          </div>
        </div>

        <div id="track-list-section" className="st-section-label">
          🎵 TRACKS TO SING
        </div>

        {TRACKS.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            isActive={activeId === track.id}
            onSelect={() => setActiveId(track.id)}
          />
        ))}
      </div>

      <AiMusicVaultModal
        isOpen={showVault}
        onClose={() => setShowVault(false)}
        onStartAudition={(track) => {
          console.log('Start audition:', track);
          setShowVault(false);
          navigate('/mr', {
            state: {
              selectedTrack: track,
            },
          });
        }}
      />
    </div>
  );
}

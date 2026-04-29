import './styles/feed.css';
import { useState } from 'react';
import { useI18n } from './lib/i18n';

interface Song {
  id: number;
  title: string;
  category: 'VOCAL' | 'DANCE' | 'RAP';
  duration: string;
  mood: string;
  emoji: string;
  coverType: 'vocal' | 'dance' | 'rap';
}

const SONGS: Song[] = [
  {
    id: 1,
    title: 'Attention',
    category: 'VOCAL',
    duration: '3:24',
    mood: '강렬한 팝 · 따라 부르기 쉬워요',
    emoji: '🎤',
    coverType: 'vocal',
  },
  {
    id: 2,
    title: 'Neon Dreams',
    category: 'DANCE',
    duration: '3:11',
    mood: '몽환적 R&B · 춤추고 싶어지는 곡',
    emoji: '💃',
    coverType: 'dance',
  },
  {
    id: 3,
    title: 'Fire Flow',
    category: 'RAP',
    duration: '2:58',
    mood: '강한 힙합 · 자신있게 질러봐요',
    emoji: '🎧',
    coverType: 'rap',
  },
  {
    id: 4,
    title: 'Starlight',
    category: 'VOCAL',
    duration: '4:02',
    mood: '감성 발라드 · 감정을 담아보세요',
    emoji: '🌟',
    coverType: 'vocal',
  },
  {
    id: 5,
    title: 'Rush Hour',
    category: 'DANCE',
    duration: '3:33',
    mood: '신나는 댄스 · 기분 업되는 곡',
    emoji: '⚡',
    coverType: 'dance',
  },
];

const WAVE_HEIGHTS = Array.from({ length: 30 }, () =>
  Math.floor(Math.random() * 20 + 8)
);

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (song: Song) => void;
}

export default function SongModal({ isOpen, onClose, onSelect }: Props) {
  const { t } = useI18n();
  const [selectedId, setSelectedId] = useState<number>(1);
  const [playingId, setPlayingId] = useState<number | null>(1);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleTogglePlay = (e: React.MouseEvent, songId: number) => {
    e.stopPropagation();
    setPlayingId((prev) => (prev === songId ? null : songId));
  };

  const handleJoin = (e: React.MouseEvent, song: Song) => {
    e.stopPropagation();
    onSelect(song);
    onClose();
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className="modal-sheet">
        <div className="modal-handle" />

        {/* 닫기 버튼 */}
        <button className="modal-close-btn" onClick={onClose}>
          ✕
        </button>

        {/* 헤더 */}
        <div className="modal-hero">
          <div className="modal-vibe">🎤 KOKO ORIGINAL SONGS</div>
          <div className="modal-title">
            {t('songModal.title')}
          </div>
          <div className="modal-subtitle">
            {t('songModal.subtitle')}
            <br />
            <em>KOKO</em> {t('songModal.waiting')}
          </div>
        </div>

        {/* 곡 목록 */}
        <div className="song-list">
          {SONGS.map((song) => (
            <div
              key={song.id}
              className={`song-card ${
                selectedId === song.id ? 'selected' : ''
              }`}
              onClick={() => setSelectedId(song.id)}
            >
              <div className="song-card-top">
                <div className={`song-cover ${song.coverType}`}>
                  {song.emoji}
                </div>
                <div className="song-meta">
                  <div className="song-title">{song.title}</div>
                  <div className="song-info-row">
                    <span className={`song-category cat-${song.coverType}`}>
                      {song.category}
                    </span>
                    <span className="song-duration">{song.duration}</span>
                  </div>
                  <div className="song-mood">{song.mood}</div>
                </div>
              </div>

              <div className="mr-section">
                <div className="mr-bar-wrap">
                  <button
                    className={`mr-play-btn ${
                      playingId === song.id ? 'playing' : ''
                    }`}
                    onClick={(e) => handleTogglePlay(e, song.id)}
                  >
                    {playingId === song.id ? '⏸' : '▶'}
                  </button>
                  <div className="mr-waveform">
                    {WAVE_HEIGHTS.map((h, i) => (
                      <div
                        key={i}
                        className={`wave-bar ${
                          playingId === song.id && i / 30 < 0.35 ? 'played' : ''
                        }`}
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                  <span className="mr-time">{song.duration}</span>
                </div>
                <button
                  className="join-btn"
                  onClick={(e) => handleJoin(e, song)}
                >
                  {t('studio.joinAudition')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 하단 메시지 */}
        <div className="modal-footer">
          <div className="footer-msg">
            <div className="footer-emoji">🌍</div>
            <div className="footer-text">
              <strong>{t('songModal.globalUpload')}</strong>
              <br />{t('songModal.anyWhere')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useRef } from 'react';
import '../styles/feed.css';
import { useI18n } from '../lib/i18n';

interface Comment {
  id: string;
  name: string;
  country: string;
  flag: string;
  text: string;
  time: string;
  likes: number;
  liked: boolean;
  isKokoPick?: boolean;
  replies?: Reply[];
}

interface Reply {
  id: string;
  name: string;
  flag: string;
  text: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  totalCount?: string;
  onVote?: () => void;
}

const INITIAL_COMMENTS: Comment[] = [
  {
    id: 'c1',
    name: '@KokoStar_Maria',
    country: 'BR',
    flag: '🇧🇷',
    text: '목소리가 너무 좋아요!! 브라질에서 응원합니다 🔥🔥',
    time: '2시간 전',
    likes: 892,
    liked: true,
    isKokoPick: true,
    replies: [
      {
        id: 'r1',
        name: '@DanceKing_Seoul',
        flag: '🇰🇷',
        text: '감사합니다!! 브라질 팬 최고 ❤️',
      },
    ],
  },
  {
    id: 'c2',
    name: '@RapperJay_NYC',
    country: 'US',
    flag: '🇺🇸',
    text: 'This is INSANE!! Voted 10 times already 🗳️🔥',
    time: '4시간 전',
    likes: 543,
    liked: false,
  },
  {
    id: 'c3',
    name: '@StarGirl_Tokyo',
    country: 'JP',
    flag: '🇯🇵',
    text: '最高すぎる！！毎日投票してます 💕',
    time: '6시간 전',
    likes: 421,
    liked: false,
  },
  {
    id: 'c4',
    name: '@CoolDancer_Paris',
    country: 'FR',
    flag: '🇫🇷',
    text: 'Incroyable!! Je vote tous les jours 🌟',
    time: '8시간 전',
    likes: 318,
    liked: false,
  },
  {
    id: 'c5',
    name: '@BaliStar_99',
    country: 'ID',
    flag: '🇮🇩',
    text: 'Suara kamu luar biasa!! Support dari Indonesia 🇮🇩❤️',
    time: '10시간 전',
    likes: 287,
    liked: false,
  },
];

type SortType = 'hot' | 'recent' | 'country';

export default function CommentSheet({
  isOpen,
  onClose,
  totalCount = '4.3K',
  onVote,
}: Props) {
  const { t } = useI18n();
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);
  const [sort, setSort] = useState<SortType>('hot');
  const [inputText, setInputText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleLike = (id: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              liked: !c.liked,
              likes: c.liked ? c.likes - 1 : c.likes + 1,
            }
          : c
      )
    );
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newComment: Comment = {
      id: `c${Date.now()}`,
      name: '@나',
      country: 'KR',
      flag: '🇰🇷',
      text: inputText.trim(),
      time: '방금',
      likes: 0,
      liked: false,
    };
    setComments((prev) => [newComment, ...prev]);
    setInputText('');
  };

  const sortedComments = [...comments].sort((a, b) => {
    if (sort === 'hot') return b.likes - a.likes;
    if (sort === 'recent') return a.time === '방금' ? -1 : 1;
    return a.country.localeCompare(b.country);
  });

  return (
    <>
      {/* 배경 딤 */}
      <div className="cm-backdrop" onClick={onClose} />

      {/* 댓글 시트 */}
      <div className="cm-sheet">
        <div className="cm-handle" />

        {/* 헤더 */}
        <div className="cm-header">
          <div className="cm-title">COMMENTS</div>
          <div className="cm-count">{totalCount}</div>
          <button className="cm-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* 정렬 탭 */}
        <div className="cm-sort-tabs">
          {(
            [
              { key: 'hot', label: `🔥 ${t('comments.popular')}` },
              { key: 'recent', label: `🕐 ${t('comments.recent')}` },
              { key: 'country', label: `🌍 ${t('comments.byCountry')}` },
            ] as { key: SortType; label: string }[]
          ).map((t) => (
            <button
              key={t.key}
              className={`cm-sort-tab ${sort === t.key ? 'active' : ''}`}
              onClick={() => setSort(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 투표 유도 배너 */}
        <div className="cm-vote-banner">
          <div className="cm-vote-icon">❤️</div>
          <div className="cm-vote-text">
            {t('comments.votePrompt')}
          </div>
          <button className="cm-vote-btn" onClick={onVote}>
            {t('comments.voteButton')}
          </button>
        </div>

        {/* 댓글 목록 */}
        <div className="cm-list">
          {sortedComments.map((c) => (
            <div key={c.id} className="cm-item">
              <div className={`cm-avatar ${c.isKokoPick ? 'koko-pick' : ''}`}>
                {c.flag}
              </div>
              <div className="cm-body">
                <div className="cm-item-top">
                  <span className="cm-name">{c.name}</span>
                  <span className="cm-flag">{c.flag}</span>
                  {c.isKokoPick && (
                    <span className="cm-pick-badge">⭐ KOKO PICK</span>
                  )}
                </div>
                <div className="cm-text">{c.text}</div>
                <div className="cm-item-bottom">
                  <span className="cm-time">{c.time}</span>
                  <button
                    className={`cm-like-btn ${c.liked ? 'liked' : ''}`}
                    onClick={() => handleLike(c.id)}
                  >
                    <span>{c.liked ? '❤️' : '🤍'}</span>
                    <span className="cm-like-count">
                      {c.likes.toLocaleString()}
                    </span>
                  </button>
                  <button
                    className="cm-reply-btn"
                    onClick={() => inputRef.current?.focus()}
                  >
                    {t('comments.reply')}
                  </button>
                </div>

                {/* 대댓글 */}
                {c.replies && c.replies.length > 0 && (
                  <div className="cm-replies">
                    {c.replies.map((r) => (
                      <div key={r.id} className="cm-reply-item">
                        <div className="cm-reply-avatar">{r.flag}</div>
                        <div className="cm-reply-body">
                          <div className="cm-reply-name">{r.name}</div>
                          <div className="cm-reply-text">{r.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 댓글 입력창 */}
        <div className="cm-input-wrap">
          <div className="cm-input-avatar">🙂</div>
          <input
            ref={inputRef}
            className="cm-input-box"
            type="text"
            placeholder={t('comments.placeholder')}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button
            className={`cm-send-btn ${inputText.trim() ? 'active' : ''}`}
            onClick={handleSend}
          >
            ➤
          </button>
        </div>
      </div>
    </>
  );
}

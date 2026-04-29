import { useState } from 'react';
import '../styles/feed.css';
import { useI18n } from '../lib/i18n';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
  songTitle?: string;
  likes?: string;
  progress?: number;
}

const SNS_LIST = [
  { key: 'tiktok', icon: '🎵', label: 'TikTok', cls: 'sns-tiktok' },
  { key: 'insta', icon: '📸', label: 'Instagram', cls: 'sns-insta' },
  { key: 'youtube', icon: '▶️', label: 'YouTube', cls: 'sns-youtube' },
  { key: 'twitter', icon: '🐦', label: 'X', cls: 'sns-twitter' },
  { key: 'kakao', icon: '💬', label: 'KakaoTalk', cls: 'sns-kakao' },
];

export default function ShareSheet({
  isOpen,
  onClose,
  userName = '@KokoStar_Maria',
  songTitle = 'Attention - KOKO Original',
  likes = '12.5k',
  progress = 85,
}: Props) {
  const { t } = useI18n();
  const [linkCopied, setLinkCopied] = useState(false);
  const [textCopied, setTextCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl = `kokovoice.app/v/${userName.replace('@', '')}`;

  const shareText = t('share.message').replace('@KOKO_OFFICIAL', userName).replace('kokovoice.app/v/KOKO_OFFICIAL', shareUrl);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // fallback
    }
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // fallback
    }
    setTextCopied(true);
    setTimeout(() => setTextCopied(false), 2000);
  };

  const handleSns = (key: string) => {
    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(`https://${shareUrl}`);
    const urls: Record<string, string> = {
      tiktok: `https://www.tiktok.com/`,
      insta: `https://www.instagram.com/`,
      youtube: `https://www.youtube.com/`,
      twitter: `https://twitter.com/intent/tweet?text=${encodedText}`,
      kakao: `https://sharer.kakao.com/talk/friends/picker/link?url=${encodedUrl}`,
    };
    window.open(urls[key], '_blank');
  };

  return (
    <>
      {/* 배경 딤 */}
      <div className="sh-backdrop" onClick={onClose} />

      {/* 공유 시트 */}
      <div className="sh-sheet">
        <div className="sh-handle" />

        {/* 헤더 */}
        <div className="sh-header">
          <div className="sh-title">SHARE</div>
          <button className="sh-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* 영상 미리보기 */}
        <div className="sh-preview">
          <div className="sh-preview-thumb">🎤</div>
          <div className="sh-preview-info">
            <div className="sh-preview-name">{userName}</div>
            <div className="sh-preview-song">🎵 {songTitle}</div>
            <div className="sh-preview-stats">
              <span className="sh-preview-stat">❤️ {likes}</span>
              <span className="sh-preview-stat">🗳️ 투표 {progress}%</span>
            </div>
          </div>
        </div>

        {/* 링크 복사 */}
        <div className="sh-link-wrap">
          <div className="sh-section-label">🔗 LINK</div>
          <div className="sh-link-box">
            <div className="sh-link-url">{shareUrl}</div>
            <button
              className={`sh-copy-btn ${linkCopied ? 'copied' : ''}`}
              onClick={handleCopyLink}
            >
              {linkCopied ? `✓ ${t('share.copy')}` : t('share.copy')}
            </button>
          </div>
        </div>

        {/* SNS 공유 */}
        <div className="sh-sns-section">
          <div className="sh-section-label">📲 SNS SHARE</div>
          <div className="sh-sns-grid">
            {SNS_LIST.map((s) => (
              <button
                key={s.key}
                className="sh-sns-btn"
                onClick={() => handleSns(s.key)}
              >
                <div className={`sh-sns-icon ${s.cls}`}>{s.icon}</div>
                <div className="sh-sns-label">{s.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 투표 유도 */}
        <div className="sh-vote-msg">
          <div className="sh-vote-icon">🌍</div>
          <div className="sh-vote-text">
            {t('share.voteBoost')}
          </div>
        </div>

        {/* 공유 문구 */}
        <div className="sh-text-section">
          <div className="sh-section-label">✍️ {t('share.messageTitle')}</div>
          <div className="sh-text-box">
            <div className="sh-text-content">
              {shareText.split('\n').map((line, idx) => (
                <span key={idx}>
                  {line.includes(userName) ? <em>{line}</em> : line}
                  {idx < shareText.split('\n').length - 1 && <br />}
                </span>
              ))}
            </div>
            <button
              className={`sh-text-copy ${textCopied ? 'copied' : ''}`}
              onClick={handleCopyText}
            >
              {textCopied ? `✓ ${t('share.copy')}` : t('share.copyMessage')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

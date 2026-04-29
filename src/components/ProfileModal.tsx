import { useEffect } from 'react';
import { useI18n } from '../lib/i18n';
import '../styles/feed.css';
interface Props {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (page: string) => void;
}

export default function ProfileModal({ isOpen, onClose, onNavigate }: Props) {
  const { t } = useI18n();
  // 모달 열릴 때 스크롤 잠금
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNav = (page: string) => {
    onClose();
    onNavigate?.(page);
  };

  return (
    <>
      {/* 딤 배경 */}
      <div className="pm-backdrop" onClick={onClose} />

      {/* 드롭다운 시트 */}
      <div className="pm-sheet">
        {/* 배경 글로우 */}
        <div className="pm-bg-glow" />

        {/* 헤더 — 로고 + 닫기 */}
        <div className="pm-header">
          <div className="pm-logo">
            <span className="pm-logo-k">KOKO</span>
            <span className="pm-logo-v">VOICE</span>
          </div>
          <button className="pm-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* 프로필 카드 */}
        <div className="pm-profile">
          <div className="pm-avatar">
            😊
            <div className="pm-online-dot" />
          </div>
          <div className="pm-profile-info">
            <div className="pm-name">MINA_SEOUL</div>
            <div className="pm-meta-row">
              <span className="pm-country">🇰🇷 KOREA</span>
              <span className="pm-koko-badge">⭐ KOKO PICK</span>
            </div>
            <div className="pm-song-tag">🎵 Attention</div>
          </div>
          <button className="pm-edit-btn" onClick={() => handleNav('profile')}>
            EDIT
          </button>
        </div>

        {/* 스탯 3종 */}
        <div className="pm-stats">
          <div className="pm-stat-item">
            <div className="pm-stat-num">1,284</div>
            <div className="pm-stat-label">VOTES</div>
          </div>
          <div className="pm-stat-item">
            <div className="pm-stat-num">847</div>
            <div className="pm-stat-label">FOLLOWERS</div>
          </div>
          <div className="pm-stat-item">
            <div className="pm-stat-num pm-stat-gold">72%</div>
            <div className="pm-stat-label">CONTRACT</div>
          </div>
        </div>

        {/* Star Potential 바 */}
        <div className="pm-contract-card">
          <div className="pm-contract-glow" />
          <div className="pm-contract-top">
            <div>
              <div className="pm-contract-eyebrow">STAR POTENTIAL</div>
              <div className="pm-contract-title">CONTRACT PROGRESS</div>
            </div>
            <div className="pm-contract-pct">72%</div>
          </div>
          <div className="pm-contract-bar-wrap">
            <div className="pm-contract-bar-fill" style={{ width: '72%' }}>
              <span className="pm-contract-star">⭐</span>
            </div>
          </div>
          <div className="pm-contract-hint">
            {t('profileModal.nextLevel').split('{votes}')[0]}
            <em>280 VOTES</em>
            {t('profileModal.nextLevel').split('{votes}')[1]}
          </div>
        </div>

        {/* 퀵 메뉴 */}
        <div className="pm-menu">
          <button className="pm-menu-item" onClick={() => handleNav('profile')}>
            <div className="pm-menu-icon pm-mi-profile">👤</div>
            <div className="pm-menu-text">
              <div className="pm-menu-label">MY PROFILE</div>
              <div className="pm-menu-desc">{t('profileModal.myProfileDesc')}</div>
            </div>
            <span className="pm-menu-arrow">›</span>
          </button>

          <button className="pm-menu-item" onClick={() => handleNav('upload')}>
            <div className="pm-menu-icon pm-mi-upload">🎬</div>
            <div className="pm-menu-text">
              <div className="pm-menu-label">UPLOAD VIDEO</div>
              <div className="pm-menu-desc">{t('profileModal.uploadDesc')}</div>
            </div>
            <span className="pm-badge-new">NEW</span>
            <span className="pm-menu-arrow">›</span>
          </button>

          <button className="pm-menu-item" onClick={() => handleNav('votes')}>
            <div className="pm-menu-icon pm-mi-vote">⭐</div>
            <div className="pm-menu-text">
              <div className="pm-menu-label">MY VOTES</div>
              <div className="pm-menu-desc">{t('profileModal.myVotesDesc')}</div>
            </div>
            <span className="pm-badge-count">3</span>
            <span className="pm-menu-arrow">›</span>
          </button>

          <div className="pm-menu-sep" />

          <button
            className="pm-menu-item"
            onClick={() => handleNav('settings')}
          >
            <div className="pm-menu-icon pm-mi-settings">⚙️</div>
            <div className="pm-menu-text">
              <div className="pm-menu-label">SETTINGS</div>
              <div className="pm-menu-desc">{t('profileModal.settingsDesc')}</div>
            </div>
            <span className="pm-menu-arrow">›</span>
          </button>

          <button
            className="pm-menu-item pm-logout"
            onClick={() => handleNav('logout')}
          >
            <div className="pm-menu-icon pm-mi-logout">🚪</div>
            <div className="pm-menu-text">
              <div className="pm-menu-label pm-logout-label">LOG OUT</div>
              <div className="pm-menu-desc">{t('profileModal.logoutDesc')}</div>
            </div>
            <span className="pm-menu-arrow">›</span>
          </button>
        </div>
      </div>
    </>
  );
}

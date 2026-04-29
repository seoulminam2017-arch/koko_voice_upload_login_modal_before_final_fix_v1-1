import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileModal from '../ProfileModal';
import LanguageModal from '../LanguageModal';
import { Globe, User } from 'lucide-react';
import { useI18n } from '../../lib/i18n';

interface HeaderProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  hidden?: boolean;
}

export default function Header({
  activeCategory,
  onCategoryChange,
  hidden = false,
}: HeaderProps) {
  const { t } = useI18n();
  const [showProfile, setShowProfile] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = (page: string) => {
    setShowProfile(false);
    if (page === 'profile') navigate('/profile');
    if (page === 'upload') navigate('/upload');
    if (page === 'votes') navigate('/profile');
    if (page === 'settings') navigate('/profile');
    if (page === 'logout') navigate('/');
  };

  const rawCats = ['ALL', 'VOCAL', 'DANCE', 'RAP'];
  const catKeys = ['common.all', 'common.vocal', 'common.dance', 'common.rap'];

  return (
    <>
      <div
        className="header-wrap"
        style={{
          opacity: hidden ? 0 : 1,
          pointerEvents: hidden ? 'none' : 'auto',
          transition: 'opacity 0.3s ease',
        }}
      >
        <header className="header">
          <div className="header-logo">
            <span className="logo-koko">KOKO</span>
            <span className="logo-voice">VOICE</span>
          </div>
          <div className="header-actions">
            <button
              className="icon-btn"
              aria-label={t('header.selectLanguage')}
              onClick={() => setShowLanguage(true)}
            >
              <Globe size={22} />
            </button>
            <button
              className="icon-btn"
              aria-label={t('header.profile')}
              onClick={() => setShowProfile(true)}
            >
              <User size={22} />
            </button>
          </div>
        </header>
        {false && (
          <div className="category-filter">
            {rawCats.map((cat, i) => (
              <button
                key={cat}
                className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat)}
              >
                {t(catKeys[i])}
              </button>
            ))}
          </div>
        )}
      </div>

      <ProfileModal
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
        onNavigate={handleNavigate}
      />

      <LanguageModal
        isOpen={showLanguage}
        onClose={() => setShowLanguage(false)}
      />
    </>
  );
}

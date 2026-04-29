import { Home, Search, Plus, Mic, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useI18n } from '../../lib/i18n';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useI18n();

  const tabs = [
    { icon: Home, label: t('nav.home'), path: '/' },
    { icon: Search, label: t('nav.search'), path: '/search' },
    { icon: Plus, label: t('nav.upload'), path: '/upload', isCta: true },
    { icon: Mic, label: t('nav.create'), path: '/studio' },
    { icon: User, label: t('nav.profile'), path: '/profile' },
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(({ icon: Icon, label, path, isCta }) => (
        <button
          key={path}
          className={`nav-btn ${isCta ? 'nav-btn-cta' : ''} ${
            location.pathname === path ? 'active' : ''
          }`}
          onClick={() => navigate(path)}
          aria-label={label}
        >
          <Icon size={isCta ? 26 : 22} />
          {!isCta && <span className="nav-label">{label}</span>}
        </button>
      ))}
    </nav>
  );
}

import { useI18n, LANGUAGES } from '../lib/i18n';
import type { Language } from '../lib/i18n';

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LanguageModal({ isOpen, onClose }: LanguageModalProps) {
  const { lang, setLang, t } = useI18n();

  if (!isOpen) return null;

  const handleSelect = (code: Language) => {
    setLang(code);
    onClose();
  };

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          zIndex: 9998,
          backdropFilter: 'blur(4px)',
        }}
      />
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '85%',
          maxWidth: '340px',
          background: '#1a1a1a',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '20px',
          zIndex: 9999,
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
        }}
      >
        <div
          style={{
            padding: '20px 20px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>🌐</span>
            <span
              style={{ color: '#ffffff', fontSize: '16px', fontWeight: '600' }}
            >
              {t('language.title')}
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'rgba(255,255,255,0.5)',
              fontSize: '20px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ padding: '8px' }}>
          {LANGUAGES.map(({ code, flag, nativeName }) => (
            <button
              key={code}
              onClick={() => handleSelect(code)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '14px 16px',
                background:
                  lang === code ? 'rgba(229,57,53,0.15)' : 'transparent',
                border:
                  lang === code
                    ? '1px solid rgba(229,57,53,0.4)'
                    : '1px solid transparent',
                borderRadius: '12px',
                cursor: 'pointer',
                marginBottom: '4px',
              }}
            >
              <span style={{ fontSize: '24px' }}>{flag}</span>
              <span
                style={{
                  color: lang === code ? '#ff6b6b' : '#ffffff',
                  fontSize: '16px',
                  fontWeight: lang === code ? '600' : '400',
                  flex: 1,
                  textAlign: 'left',
                }}
              >
                {nativeName}
              </span>
              {lang === code && <span style={{ color: '#e53935' }}>✓</span>}
            </button>
          ))}
        </div>
        <div style={{ height: '8px' }} />
      </div>
    </>
  );
}

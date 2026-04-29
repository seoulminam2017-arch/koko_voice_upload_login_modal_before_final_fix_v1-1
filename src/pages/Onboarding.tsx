import { useState } from 'react';
import '../styles/feed.css';
import { signInWithGoogle, signInWithEmail, signUp } from '../lib/auth';

interface Props {
  onStart: () => void;
  onBack: () => void;
  onLogin: () => void;
}

export default function Onboarding({ onStart, onBack, onLogin }: Props) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      await signInWithGoogle();
    } catch (err: any) {
      setError(err.message || 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');

      try {
        await signInWithEmail(email, password);
        onLogin();
        return;
      } catch (signInError: any) {
        if (signInError.message?.includes('Invalid login credentials')) {
          try {
            await signUp(email, password);
            onLogin();
            return;
          } catch (signUpError: any) {
            if (signUpError.message?.includes('User already registered')) {
              setError('이미 가입된 계정입니다. 비밀번호를 확인해주세요');
            } else {
              setError(signUpError.message || 'Authentication failed');
            }
          }
        } else {
          setError(signInError.message || 'Authentication failed');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="onboarding-screen">
      <button className="onboard-back-btn" onClick={onBack}>
        ← BACK
      </button>

      <div className="onboard-icon-wrap">🎤</div>

      <div className="onboard-title">
        YOUR STAGE
        <br />
        IS THE WORLD
      </div>

      <div className="onboard-desc">
        Global K-POP Audition from Seoul. No matter where you are, the stage is
        always open.
      </div>

      <div className="onboard-steps-row">
        <div className="step-card">
          <div className="step-num">01</div>
          <div className="step-label">
            Choose
            <br />
            KOKO Song
          </div>
        </div>
        <div className="step-card">
          <div className="step-num">02</div>
          <div className="step-label">
            Upload
            <br />
            Video
          </div>
        </div>
        <div className="step-card">
          <div className="step-num">03</div>
          <div className="step-label">
            Become a
            <br />
            Star
          </div>
        </div>
      </div>

      <button className="onboard-start-btn" onClick={onStart}>
        START YOUR AUDITION
      </button>

      <div className="onboard-login" onClick={() => setShowLoginModal(true)}>
        Already have an account? <strong>LOG IN</strong>
      </div>

      {showLoginModal && (
        <div
          className="login-modal-overlay"
          onClick={() => setShowLoginModal(false)}
        >
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="login-modal-close"
              onClick={() => setShowLoginModal(false)}
            >
              ✕
            </button>

            <div className="login-modal-header">
              <div className="login-modal-icon">🎤</div>
              <div className="login-modal-title">KOKO VOICE</div>
              <div className="login-modal-subtitle">환영합니다!</div>
            </div>

            <button
              className="google-login-btn"
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>

            <button className="apple-login-btn" disabled={loading}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Continue with Apple
            </button>

            <button className="tiktok-login-btn" disabled={loading}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
              Continue with TikTok
            </button>

            <div className="login-divider">
              <span>OR</span>
            </div>

            <form onSubmit={handleEmailAuth} className="login-form">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-input"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
                required
              />

              {error && <div className="login-error">{error}</div>}

              <button
                type="submit"
                className="login-submit-btn"
                disabled={loading}
              >
                {loading ? 'LOADING...' : 'Continue with Email'}
              </button>
            </form>

            <div className="login-modal-footer">
              By continuing you agree to our Terms & Privacy Policy
            </div>
          </div>
        </div>
      )}

      <style>{`
        .login-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }

        .login-modal {
          background: #0D0D0D;
          border: 2px solid #E50914;
          border-radius: 16px;
          padding: 40px 32px;
          max-width: 420px;
          width: 100%;
          position: relative;
          box-shadow: 0 8px 32px rgba(229, 9, 20, 0.4);
        }

        .login-modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: none;
          border: none;
          color: #fff;
          font-size: 24px;
          cursor: pointer;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.7;
          transition: opacity 0.2s;
        }

        .login-modal-close:hover {
          opacity: 1;
        }

        .login-modal-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .login-modal-icon {
          font-size: 48px;
          margin-bottom: 12px;
        }

        .login-modal-title {
          font-size: 24px;
          font-weight: 800;
          color: #E50914;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .login-modal-subtitle {
          font-size: 16px;
          color: #999;
          font-weight: 500;
        }

        .google-login-btn,
        .apple-login-btn,
        .tiktok-login-btn {
          width: 100%;
          border: none;
          border-radius: 8px;
          padding: 14px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: transform 0.2s;
          margin-bottom: 12px;
        }

        .google-login-btn {
          background: #fff;
          color: #000;
        }

        .apple-login-btn {
          background: #000;
          color: #fff;
          border: 1px solid #333;
        }

        .tiktok-login-btn {
          background: #000;
          color: #fff;
          border: 1px solid #333;
        }

        .google-login-btn:hover:not(:disabled),
        .apple-login-btn:hover:not(:disabled),
        .tiktok-login-btn:hover:not(:disabled) {
          transform: scale(1.02);
        }

        .google-login-btn:disabled,
        .apple-login-btn:disabled,
        .tiktok-login-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .login-divider {
          margin: 24px 0;
          text-align: center;
          position: relative;
        }

        .login-divider::before,
        .login-divider::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 42%;
          height: 1px;
          background: #333;
        }

        .login-divider::before {
          left: 0;
        }

        .login-divider::after {
          right: 0;
        }

        .login-divider span {
          color: #666;
          font-size: 12px;
          font-weight: 700;
          padding: 0 12px;
          background: #0D0D0D;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .login-input {
          width: 100%;
          background: #1A1A1A;
          border: 1px solid #333;
          border-radius: 8px;
          padding: 14px;
          color: #fff;
          font-size: 15px;
          outline: none;
          transition: border-color 0.2s;
        }

        .login-input:focus {
          border-color: #E50914;
        }

        .login-input::placeholder {
          color: #666;
        }

        .login-error {
          color: #E50914;
          font-size: 13px;
          text-align: center;
          padding: 8px;
          background: rgba(229, 9, 20, 0.15);
          border-radius: 6px;
        }

        .login-submit-btn {
          width: 100%;
          background: #E50914;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 14px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          margin-top: 8px;
          transition: transform 0.2s;
        }

        .login-submit-btn:hover:not(:disabled) {
          transform: scale(1.02);
        }

        .login-submit-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .login-modal-footer {
          text-align: center;
          font-size: 11px;
          color: #666;
          margin-top: 24px;
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
}

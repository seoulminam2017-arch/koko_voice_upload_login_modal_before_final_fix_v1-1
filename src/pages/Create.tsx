import { useState } from 'react';
import AiMusicVaultModal from '../features/ai-music/AiMusicVaultModal';

export default function Create() {
  const [showVault, setShowVault] = useState(false);

  return (
    <div
      style={{
        padding: '16px',
        minHeight: '100vh',
        background: '#050816',
        color: '#fff',
      }}
    >
      {/* 🎯 타이틀 */}
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          marginBottom: 20,
        }}
      >
        🎬 CREATE STUDIO
      </div>

      {/* 🎵 STUDIO 버튼 */}
      <button
        onClick={() => setShowVault(true)}
        style={{
          width: '100%',
          padding: '18px',
          borderRadius: 16,
          background: 'linear-gradient(135deg, #ff0000, #7f77dd)',
          border: 'none',
          color: '#fff',
          fontSize: 16,
          fontWeight: 600,
          cursor: 'pointer',
          marginBottom: 16,
        }}
      >
        🎵 AI MUSIC STUDIO
        <div style={{ fontSize: 12, opacity: 0.8 }}>
          AI 음악 생성 / 업로드 / 오디션 연결
        </div>
      </button>

      {/* 🎵 모달 */}
      <AiMusicVaultModal
        isOpen={showVault}
        onClose={() => setShowVault(false)}
        onStartAudition={(track) => {
          console.log('Start audition:', track);
        }}
      />
    </div>
  );
}

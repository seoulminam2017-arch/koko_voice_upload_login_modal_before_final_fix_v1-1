import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProducerTracksPage() {
  const navigate = useNavigate();

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [trackTitle, setTrackTitle] = useState('');
  const [creatorName, setCreatorName] = useState('');
  const [country, setCountry] = useState('KR');
  const [aiTool, setAiTool] = useState('Suno AI');
  const [visibility, setVisibility] = useState('공개');

  useEffect(() => {
    if (showUploadModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showUploadModal]);

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '100%',
        height: '100dvh',
        overflowY: 'auto',
        overflowX: 'hidden',
        WebkitOverflowScrolling: 'touch',
        background: 'linear-gradient(180deg, #07070c 0%, #12101b 100%)',
        color: '#fff',
        padding: '20px 16px calc(180px + env(safe-area-inset-bottom))',
        boxSizing: 'border-box',
      }}
    >
      {/* 상단 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'rgba(255,255,255,0.06)',
            color: '#fff',
            fontSize: '18px',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          ←
        </button>

        <div>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: '#8b5cf6',
              letterSpacing: '0.08em',
            }}
          >
            PRODUCER
          </div>

          <div
            style={{
              fontSize: '28px',
              fontWeight: 900,
              lineHeight: 1.05,
            }}
          >
            OFFICIAL <span style={{ color: '#ff2b54' }}>KOKO</span> TRACKS
          </div>

          <div
            style={{
              marginTop: '6px',
              fontSize: '14px',
              opacity: 0.72,
            }}
          >
            Choose a track. Practice. Become a Star.
          </div>
        </div>
      </div>

      {/* 상단 필터 */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          overflowX: 'auto',
          overflowY: 'hidden',
          paddingBottom: '4px',
          marginBottom: '18px',
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
        }}
      >
        {[
          '🔥 TRENDING',
          '✨ NEW TRACKS',
          '🌍 GLOBAL PICKS',
          '🎵 MY PRACTICE',
        ].map((item, idx) => (
          <button
            key={item}
            style={{
              whiteSpace: 'nowrap',
              border: 'none',
              borderRadius: '999px',
              padding: '10px 14px',
              background: idx === 0 ? '#ff2b54' : 'rgba(255,255,255,0.07)',
              color: '#fff',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* 트랙 카드 1 */}
      <div
        style={{
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '22px',
          padding: '14px',
          marginBottom: '14px',
        }}
      >
        <div style={{ display: 'flex', gap: '14px' }}>
          <div
            style={{
              width: '88px',
              height: '88px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #312e81, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              flexShrink: 0,
            }}
          >
            🎵
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{ fontSize: '12px', color: '#ff8a00', fontWeight: 800 }}
            >
              🔥 TRENDING #1
            </div>
            <div
              style={{ fontSize: '28px', fontWeight: 900, marginTop: '4px' }}
            >
              Attention
            </div>
            <div
              style={{
                fontSize: '13px',
                opacity: 0.76,
                marginTop: '4px',
              }}
            >
              3:24 · 128 BPM · Female
            </div>
            <div
              style={{
                fontSize: '13px',
                opacity: 0.8,
                marginTop: '8px',
              }}
            >
              by KOKO Producer : LUNA
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginTop: '14px',
            width: '100%',
            minWidth: 0,
          }}
        >
          <button
            style={{
              flex: 1,
              minWidth: 0,
              height: '42px',
              borderRadius: '14px',
              border: 'none',
              background: 'rgba(255,255,255,0.08)',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            🎧 FULL LISTEN
          </button>

          <button
            onClick={() => navigate('/mr')}
            style={{
              flex: 1.3,
              minWidth: 0,
              height: '42px',
              borderRadius: '14px',
              border: 'none',
              background: '#ff2b54',
              color: '#fff',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 10px 24px rgba(255,43,84,0.25)',
            }}
          >
            🎤 PRACTICE THIS TRACK
          </button>
        </div>
      </div>

      {/* 트랙 카드 2 */}
      <div
        style={{
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '22px',
          padding: '14px',
          marginBottom: '14px',
        }}
      >
        <div style={{ display: 'flex', gap: '14px' }}>
          <div
            style={{
              width: '88px',
              height: '88px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #7c2d12, #f97316)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              flexShrink: 0,
            }}
          >
            🌴
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{ fontSize: '12px', color: '#38bdf8', fontWeight: 800 }}
            >
              NEW
            </div>
            <div
              style={{ fontSize: '28px', fontWeight: 900, marginTop: '4px' }}
            >
              Fire Night
            </div>
            <div
              style={{
                fontSize: '13px',
                opacity: 0.76,
                marginTop: '4px',
              }}
            >
              3:08 · 105 BPM · Male
            </div>
            <div
              style={{
                fontSize: '13px',
                opacity: 0.8,
                marginTop: '8px',
              }}
            >
              by KOKO Producer : JAKE
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginTop: '14px',
            width: '100%',
            minWidth: 0,
          }}
        >
          <button
            style={{
              flex: 1,
              minWidth: 0,
              height: '42px',
              borderRadius: '14px',
              border: 'none',
              background: 'rgba(255,255,255,0.08)',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            🎧 FULL LISTEN
          </button>

          <button
            onClick={() => navigate('/mr')}
            style={{
              flex: 1.3,
              minWidth: 0,
              height: '42px',
              borderRadius: '14px',
              border: 'none',
              background: '#6d4aff',
              color: '#fff',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 10px 24px rgba(109,74,255,0.22)',
            }}
          >
            🎤 PRACTICE THIS TRACK
          </button>
        </div>
      </div>

      {/* 하단 업로드 CTA */}
      <div
        style={{
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          marginTop: '22px',
          background:
            'linear-gradient(135deg, rgba(91,33,182,0.25), rgba(255,43,84,0.18))',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '24px',
          padding: '16px',
        }}
      >
        <div style={{ fontSize: '16px', fontWeight: 800, marginBottom: '6px' }}>
          Are you a Producer?
        </div>
        <div style={{ fontSize: '13px', opacity: 0.78, marginBottom: '14px' }}>
          Upload your original track and get discovered by singers around the
          world.
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '16px',
            border: 'none',
            background: '#ff2b54',
            color: '#fff',
            fontSize: '16px',
            fontWeight: 800,
            cursor: 'pointer',
            boxShadow: '0 10px 24px rgba(255,43,84,0.25)',
          }}
        >
          ⬆ UPLOAD YOUR TRACK
        </button>
      </div>

      {showUploadModal && (
        <div
          onClick={() => setShowUploadModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.72)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '420px',
              maxHeight: '88vh',
              overflowY: 'auto',
              background: 'linear-gradient(180deg, #07070c 0%, #12101b 100%)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '24px',
              padding: '18px 16px 16px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
              color: '#fff',
              boxSizing: 'border-box',
            }}
          >
            {/* 헤더 */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
              }}
            >
              <div
                style={{
                  fontSize: '18px',
                  fontWeight: 900,
                }}
              >
                🎵 새 트랙 업로드
              </div>

              <button
                onClick={() => setShowUploadModal(false)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  fontSize: '18px',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>

            {/* 파일 업로드 박스 */}
            <div
              style={{
                border: '1px dashed rgba(139,92,246,0.5)',
                borderRadius: '18px',
                padding: '28px 16px',
                textAlign: 'center',
                background: 'rgba(91,33,182,0.08)',
                marginBottom: '16px',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎵</div>
              <div
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  marginBottom: '4px',
                }}
              >
                MP3 / WAV 파일 선택
              </div>
              <div style={{ fontSize: '12px', opacity: 0.68 }}>최대 100MB</div>
            </div>

            {/* Track Title */}
            <div style={{ marginBottom: '12px' }}>
              <div
                style={{ fontSize: '12px', opacity: 0.8, marginBottom: '6px' }}
              >
                트랙 제목 *
              </div>
              <input
                value={trackTitle}
                onChange={(e) => setTrackTitle(e.target.value)}
                placeholder="Track Title"
                style={{
                  width: '100%',
                  height: '42px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  padding: '0 12px',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Creator Name */}
            <div style={{ marginBottom: '12px' }}>
              <div
                style={{ fontSize: '12px', opacity: 0.8, marginBottom: '6px' }}
              >
                크리에이터 이름 *
              </div>
              <input
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
                placeholder="Creator Name"
                style={{
                  width: '100%',
                  height: '42px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  padding: '0 12px',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Country */}
            <div style={{ marginBottom: '12px' }}>
              <div
                style={{ fontSize: '12px', opacity: 0.8, marginBottom: '6px' }}
              >
                국가
              </div>
              <input
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="KR"
                style={{
                  width: '100%',
                  height: '42px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  padding: '0 12px',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* AI Tool */}
            <div style={{ marginBottom: '14px' }}>
              <div
                style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}
              >
                AI 툴
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['Suno AI', 'Udio', 'Stable Audio', '기타'].map((tool) => (
                  <button
                    key={tool}
                    onClick={() => setAiTool(tool)}
                    style={{
                      border: 'none',
                      borderRadius: '999px',
                      padding: '8px 12px',
                      background:
                        aiTool === tool
                          ? 'linear-gradient(90deg, #ff2b54 0%, #8b5cf6 100%)'
                          : 'rgba(255,255,255,0.06)',
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>

            {/* 공개 설정 */}
            <div style={{ marginBottom: '18px' }}>
              <div
                style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}
              >
                공개 설정
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['공개', '비공개'].map((item) => (
                  <button
                    key={item}
                    onClick={() => setVisibility(item)}
                    style={{
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '999px',
                      padding: '8px 14px',
                      background:
                        visibility === item
                          ? 'linear-gradient(90deg, #ff2b54 0%, #8b5cf6 100%)'
                          : 'rgba(255,255,255,0.06)',
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* 버튼 */}
            <button
              onClick={() => {
                alert('등록하기 연결은 다음 단계에서 진행합니다.');
              }}
              style={{
                width: '100%',
                height: '46px',
                borderRadius: '14px',
                border: 'none',
                background: 'linear-gradient(90deg, #ff2b54 0%, #8b5cf6 100%)',
                color: '#fff',
                fontSize: '15px',
                fontWeight: 900,
                cursor: 'pointer',
                marginBottom: '10px',
                boxShadow: '0 10px 24px rgba(255,43,84,0.25)',
              }}
            >
              등록하기
            </button>

            <button
              onClick={() => setShowUploadModal(false)}
              style={{
                width: '100%',
                height: '42px',
                borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.12)',
                background: 'rgba(255,255,255,0.06)',
                color: '#fff',
                fontSize: '14px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              취소
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

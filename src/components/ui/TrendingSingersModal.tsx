import React from 'react';

type Singer = {
  id: number;
  rank: number;
  name: string;
  country: string;
  flag: string;
  style: string;
  likes: string;
  uploads: string;
};

interface TrendingSingersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const singers: Singer[] = [
  {
    id: 1,
    rank: 1,
    name: 'LUNA',
    country: 'Brazil',
    flag: '🇧🇷',
    style: 'Soul / R&B',
    likes: '12.3K',
    uploads: '45',
  },
  {
    id: 2,
    rank: 2,
    name: 'JAYDEN',
    country: 'United States',
    flag: '🇺🇸',
    style: 'Hip Hop',
    likes: '9.8K',
    uploads: '38',
  },
  {
    id: 3,
    rank: 3,
    name: 'MIYU',
    country: 'Japan',
    flag: '🇯🇵',
    style: 'Pop',
    likes: '7.6K',
    uploads: '29',
  },
];

export default function TrendingSingersModal({
  isOpen,
  onClose,
}: TrendingSingersModalProps) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.72)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '430px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '28px',
          background:
            'linear-gradient(180deg, rgba(10,13,28,0.98) 0%, rgba(7,10,22,0.98) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
          padding: '22px 18px 20px',
          color: '#fff',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          <div>
            <div
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: '#ff8a3d',
                marginBottom: '6px',
                letterSpacing: '0.08em',
              }}
            >
              🔥 DISCOVER
            </div>

            <div
              style={{
                fontSize: '34px',
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                background:
                  'linear-gradient(90deg, #ff5a7a 0%, #a855f7 45%, #6d8dff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              TRENDING SINGERS
            </div>

            <div
              style={{
                marginTop: '8px',
                fontSize: '15px',
                color: 'rgba(255,255,255,0.72)',
                lineHeight: 1.45,
              }}
            >
              지금 가장 뜨거운 KOKO 크리에이터
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(255,255,255,0.06)',
              color: '#fff',
              fontSize: '28px',
              lineHeight: 1,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            ×
          </button>
        </div>

        {/* Singer Cards */}
        <div style={{ display: 'grid', gap: '14px' }}>
          {singers.map((singer) => (
            <div
              key={singer.id}
              style={{
                borderRadius: '22px',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '14px',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '92px 1fr',
                  gap: '14px',
                  alignItems: 'start',
                }}
              >
                <div
                  style={{
                    width: '92px',
                    height: '112px',
                    borderRadius: '18px',
                    background:
                      singer.rank === 1
                        ? 'linear-gradient(180deg, #ff5a7a 0%, #7c3aed 100%)'
                        : singer.rank === 2
                        ? 'linear-gradient(180deg, #4f7cff 0%, #5b21b6 100%)'
                        : 'linear-gradient(180deg, #ff7a59 0%, #7c3aed 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '40px',
                    fontWeight: 900,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  🎤
                  <div
                    style={{
                      position: 'absolute',
                      top: '8px',
                      left: '8px',
                      fontSize: '13px',
                      fontWeight: 900,
                      background: 'rgba(0,0,0,0.35)',
                      borderRadius: '999px',
                      padding: '4px 8px',
                    }}
                  >
                    #{singer.rank}
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '28px',
                      fontWeight: 900,
                      lineHeight: 1,
                      marginBottom: '8px',
                    }}
                  >
                    {singer.name}
                  </div>

                  <div
                    style={{
                      fontSize: '16px',
                      color: 'rgba(255,255,255,0.78)',
                      marginBottom: '10px',
                    }}
                  >
                    {singer.flag} {singer.country}
                  </div>

                  <div
                    style={{
                      display: 'inline-block',
                      padding: '7px 12px',
                      borderRadius: '999px',
                      background: 'rgba(168,85,247,0.18)',
                      color: '#d5b6ff',
                      fontSize: '14px',
                      fontWeight: 700,
                      marginBottom: '14px',
                    }}
                  >
                    {singer.style}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '18px',
                      fontSize: '14px',
                      color: 'rgba(255,255,255,0.82)',
                      marginBottom: '14px',
                    }}
                  >
                    <div>
                      🔥 <strong>{singer.likes}</strong> Likes
                    </div>
                    <div>
                      🎵 <strong>{singer.uploads}</strong> Uploads
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      alert(
                        `${singer.name} 스타일 챌린지는 다음 단계에서 연결합니다.`
                      )
                    }
                    style={{
                      width: '100%',
                      border: 'none',
                      borderRadius: '16px',
                      padding: '14px 16px',
                      background:
                        'linear-gradient(90deg, #ff3b6b 0%, #ff4f88 45%, #a855f7 100%)',
                      color: '#fff',
                      fontSize: '17px',
                      fontWeight: 900,
                      cursor: 'pointer',
                      boxShadow: '0 8px 24px rgba(255,59,107,0.3)',
                    }}
                  >
                    🎤 Challenge This Singer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          style={{
            marginTop: '18px',
            borderRadius: '22px',
            padding: '16px',
            background:
              'linear-gradient(90deg, rgba(255,59,107,0.12) 0%, rgba(168,85,247,0.12) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div
            style={{
              fontSize: '24px',
              fontWeight: 900,
              marginBottom: '6px',
            }}
          >
            Ready to be the next star?
          </div>
          <div
            style={{
              fontSize: '14px',
              color: 'rgba(255,255,255,0.72)',
              lineHeight: 1.5,
              marginBottom: '14px',
            }}
          >
            지금 바로 당신의 목소리를 들려주세요.
          </div>

          <button
            type="button"
            onClick={() =>
              alert('Start Your Challenge 연결은 다음 단계에서 진행합니다.')
            }
            style={{
              width: '100%',
              border: 'none',
              borderRadius: '18px',
              padding: '16px',
              background:
                'linear-gradient(90deg, #ff3b6b 0%, #a855f7 50%, #6d8dff 100%)',
              color: '#fff',
              fontSize: '20px',
              fontWeight: 900,
              cursor: 'pointer',
            }}
          >
            Start Your Challenge →
          </button>
        </div>
      </div>
    </div>
  );
}

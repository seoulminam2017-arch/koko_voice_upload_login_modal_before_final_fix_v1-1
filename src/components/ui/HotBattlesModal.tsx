import React from 'react';

type Battle = {
  id: string;
  title: string;
  subtitle: string;
  leftName: string;
  rightName: string;
  leftFlag: string;
  rightFlag: string;
  votes: string;
  leftPercent: number;
  rightPercent: number;
  live: boolean;
};

interface HotBattlesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const battles: Battle[] = [
  {
    id: 'b1',
    title: 'Seoul Rap Clash',
    subtitle: 'Hip Hop · Rap · Korean',
    leftName: '95F',
    rightName: 'TRZ',
    leftFlag: '🇰🇷',
    rightFlag: '🇧🇷',
    votes: '8.7k VOTES',
    leftPercent: 52,
    rightPercent: 48,
    live: true,
  },
  {
    id: 'b2',
    title: 'US Team Flow',
    subtitle: 'Rap · Trap · Global',
    leftName: '99F',
    rightName: 'FRA TEAM',
    leftFlag: '🇺🇸',
    rightFlag: '🇫🇷',
    votes: '7.6k VOTES',
    leftPercent: 49,
    rightPercent: 51,
    live: true,
  },
  {
    id: 'b3',
    title: 'Tokyo Freestyle',
    subtitle: 'Pop Rap · East Asia',
    leftName: 'JPN CREW',
    rightName: 'CN TEAM',
    leftFlag: '🇯🇵',
    rightFlag: '🇨🇳',
    votes: '12.1k VOTES',
    leftPercent: 61,
    rightPercent: 39,
    live: false,
  },
];

export default function HotBattlesModal({
  isOpen,
  onClose,
}: HotBattlesModalProps) {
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
              🔥🔥 DISCOVER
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
              HOT BATTLES
            </div>

            <div
              style={{
                marginTop: '8px',
                fontSize: '15px',
                color: 'rgba(255,255,255,0.72)',
                lineHeight: 1.45,
              }}
            >
              지금 가장 뜨거운 배틀에 참여하세요!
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

        <div
          style={{
            display: 'flex',
            gap: '28px',
            marginBottom: '16px',
            padding: '0 4px',
            fontSize: '15px',
            fontWeight: 800,
          }}
        >
          <div
            style={{
              color: '#ff7b57',
              borderBottom: '3px solid #ff4d73',
              paddingBottom: '10px',
            }}
          >
            🔥 LIVE BATTLES
          </div>
          <div
            style={{ color: 'rgba(255,255,255,0.35)', paddingBottom: '10px' }}
          >
            ⏺ UPCOMING
          </div>
        </div>

        <div style={{ display: 'grid', gap: '16px' }}>
          {battles.map((battle) => (
            <div
              key={battle.id}
              style={{
                borderRadius: '24px',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '16px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '14px',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: battle.live
                      ? 'rgba(255,95,95,0.22)'
                      : 'rgba(168,85,247,0.18)',
                    color: battle.live ? '#ffb0b0' : '#d5b6ff',
                    fontSize: '13px',
                    fontWeight: 900,
                  }}
                >
                  {battle.live ? '🔥 LIVE NOW' : '⏺ UPCOMING'}
                </div>

                <div
                  style={{
                    fontSize: '14px',
                    fontWeight: 800,
                    color: 'rgba(255,255,255,0.76)',
                  }}
                >
                  {battle.votes}
                </div>
              </div>

              <div
                style={{
                  fontSize: '18px',
                  fontWeight: 900,
                  marginBottom: '4px',
                }}
              >
                {battle.title}
              </div>

              <div
                style={{
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.62)',
                  marginBottom: '16px',
                }}
              >
                {battle.subtitle}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 56px 1fr',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '14px',
                }}
              >
                <div
                  style={{
                    borderRadius: '20px',
                    background:
                      'linear-gradient(180deg, #ff734d 0%, #7c3aed 100%)',
                    padding: '12px 10px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '36px', marginBottom: '10px' }}>
                    🎤
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 900 }}>
                    {battle.leftName}
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      color: 'rgba(255,255,255,0.82)',
                    }}
                  >
                    {battle.leftFlag}
                  </div>
                </div>

                <div
                  style={{
                    textAlign: 'center',
                    fontSize: '30px',
                    fontWeight: 900,
                    color: '#fff',
                  }}
                >
                  VS
                </div>

                <div
                  style={{
                    borderRadius: '20px',
                    background:
                      'linear-gradient(180deg, #4f7cff 0%, #5b21b6 100%)',
                    padding: '12px 10px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '36px', marginBottom: '10px' }}>
                    🎤
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 900 }}>
                    {battle.rightName}
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      color: 'rgba(255,255,255,0.82)',
                    }}
                  >
                    {battle.rightFlag}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '10px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '15px',
                    fontWeight: 900,
                    marginBottom: '8px',
                  }}
                >
                  <span style={{ color: '#ff8a59' }}>
                    {battle.leftPercent}%
                  </span>
                  <span style={{ color: '#4f95ff' }}>
                    {battle.rightPercent}%
                  </span>
                </div>

                <div
                  style={{
                    height: '14px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.08)',
                    overflow: 'hidden',
                    display: 'flex',
                  }}
                >
                  <div
                    style={{
                      width: `${battle.leftPercent}%`,
                      background:
                        'linear-gradient(90deg, #ff7a59 0%, #ff4d73 100%)',
                    }}
                  />
                  <div
                    style={{
                      width: `${battle.rightPercent}%`,
                      background:
                        'linear-gradient(90deg, #7c3aed 0%, #3b82f6 100%)',
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  alert(`${battle.title} 배틀 연결은 다음 단계에서 진행합니다.`)
                }
                style={{
                  width: '100%',
                  border: 'none',
                  borderRadius: '18px',
                  padding: '15px 16px',
                  background:
                    'linear-gradient(90deg, #ff7a59 0%, #ff4d73 45%, #7c3aed 100%)',
                  color: '#fff',
                  fontSize: '18px',
                  fontWeight: 900,
                  cursor: 'pointer',
                  boxShadow: '0 8px 24px rgba(255,59,107,0.26)',
                }}
              >
                🏆 Vote Now
              </button>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: '18px',
            borderRadius: '22px',
            padding: '16px',
            background:
              'linear-gradient(90deg, rgba(255,122,89,0.12) 0%, rgba(168,85,247,0.12) 100%)',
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
            Join the hottest battle now
          </div>
          <div
            style={{
              fontSize: '14px',
              color: 'rgba(255,255,255,0.72)',
              lineHeight: 1.5,
              marginBottom: '14px',
            }}
          >
            지금 바로 도전하고 글로벌 배틀에 이름을 올려보세요.
          </div>

          <button
            type="button"
            onClick={() =>
              alert('Hot Battles 챌린지 연결은 다음 단계에서 진행합니다.')
            }
            style={{
              width: '100%',
              border: 'none',
              borderRadius: '18px',
              padding: '16px',
              background:
                'linear-gradient(90deg, #ff7a59 0%, #ff4d73 45%, #7c3aed 100%)',
              color: '#fff',
              fontSize: '20px',
              fontWeight: 900,
              cursor: 'pointer',
            }}
          >
            Start Battle Challenge →
          </button>
        </div>
      </div>
    </div>
  );
}

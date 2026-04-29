import { useState } from 'react';
import type { AiTrack, TrackStatus } from './AiMusicTypes';

const MOCK_TRACKS: AiTrack[] = [
  {
    id: '1',
    trackTitle: 'Neon Seoul',
    creatorName: '@user_koko',
    country: 'KR',
    aiToolUsed: 'Suno AI',
    generationType: 'AI',
    visibility: 'PUBLIC',
    collaborationAllowed: false,
    status: 'REGISTERED',
    canListen: true,
    canCover: false,
    isOfficialCoverTrack: false,
    registrationId: 'KOKO-2025-AI-0042831',
    fileHash: 'a3f9...d82c',
    uploadTime: '2025.03.21 09:14',
    fileUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: '2',
    trackTitle: 'K-Wave Flow',
    creatorName: '@user_koko',
    country: 'KR',
    aiToolUsed: 'Udio',
    generationType: 'AI_ASSISTED',
    visibility: 'PUBLIC',
    collaborationAllowed: true,
    status: 'DISCOVERY',
    canListen: true,
    canCover: false,
    isOfficialCoverTrack: false,
    registrationId: 'KOKO-2025-AI-0042832',
    fileHash: 'b7c2...e91f',
    uploadTime: '2025.03.20 14:22',
  },
  {
    id: '3',
    trackTitle: 'Star Potential',
    creatorName: '@user_koko',
    country: 'KR',
    aiToolUsed: 'Suno AI',
    generationType: 'AI',
    visibility: 'PUBLIC',
    collaborationAllowed: true,
    status: 'OFFICIAL_COVER',
    canListen: true,
    canCover: true,
    isOfficialCoverTrack: true,
    registrationId: 'KOKO-2025-AI-0042833',
    fileHash: 'c5d1...f73a',
    uploadTime: '2025.03.19 11:05',
  },
];

const STATUS_STYLE: Record<
  TrackStatus,
  { bg: string; color: string; label: string }
> = {
  REGISTERED: { bg: '#1a2a1a', color: '#639922', label: 'REGISTERED' },
  DISCOVERY: { bg: '#1a1a2a', color: '#afa9ec', label: 'DISCOVERY' },
  QUALIFIED: { bg: '#0d1a0d', color: '#5dcaa5', label: 'QUALIFIED' },
  APPROVED: { bg: '#0a1a14', color: '#1d9e75', label: 'APPROVED' },
  OFFICIAL_COVER: {
    bg: '#1a0a0a',
    color: '#ff6b8a',
    label: 'OFFICIAL COVER',
  },
};

interface CopyrightModalProps {
  track: AiTrack;
  onClose: () => void;
}

function CopyrightModal({ track, onClose }: CopyrightModalProps) {
  const stages: Array<{ key: TrackStatus; label: string; color: string }> = [
    { key: 'REGISTERED', label: 'REGISTERED', color: '#555555' },
    { key: 'DISCOVERY', label: 'DISCOVERY', color: '#ff8c00' },
    { key: 'QUALIFIED', label: 'QUALIFIED', color: '#1e90ff' },
    { key: 'APPROVED', label: 'APPROVED', color: '#8a2be2' },
    { key: 'OFFICIAL_COVER', label: 'OFFICIAL COVER', color: '#cc0000' },
  ];

  const currentStageIndex = stages.findIndex((s) => s.key === track.status);

  const canCover = track.status === 'OFFICIAL_COVER';
  const officialCover =
    track.status === 'OFFICIAL_COVER' ? 'Allowed' : 'Restricted';

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const formatHash = (hash: string) => {
    if (hash.length <= 12) return hash;
    return hash.substring(0, 8) + '...';
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        style={{
          background: '#0a0a0f',
          border: '1px solid #222',
          borderRadius: 16,
          width: '100%',
          maxWidth: 420,
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'none',
            border: 'none',
            color: '#888',
            fontSize: 24,
            cursor: 'pointer',
            padding: 0,
            lineHeight: 1,
            zIndex: 1,
          }}
        >
          ×
        </button>

        <div style={{ padding: '24px 20px 20px' }}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: '#fff',
              marginBottom: 20,
            }}
          >
            AI Music Track Details
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}>
                Track Title
              </div>
              <div style={{ fontSize: 15, color: '#fff', fontWeight: 600 }}>
                {track.trackTitle}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}>
                Registration ID
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#afa9ec',
                  fontFamily: 'monospace',
                  background: '#0d0a1a',
                  padding: '8px 12px',
                  borderRadius: 6,
                  border: '0.5px solid #533ab7',
                }}
              >
                {track.registrationId}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}>
                Creator
              </div>
              <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>
                {track.creatorName}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}
                >
                  Country
                </div>
                <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>
                  {track.country}
                </div>
              </div>
              <div>
                <div
                  style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}
                >
                  AI Tool Used
                </div>
                <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>
                  {track.aiToolUsed}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}
                >
                  Generation Type
                </div>
                <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>
                  {track.generationType === 'AI' ? 'AI' : 'AI Assisted'}
                </div>
              </div>
              <div>
                <div
                  style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}
                >
                  Uploaded On
                </div>
                <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>
                  {formatDate(track.uploadTime)}
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}>
                File Hash
              </div>
              <div
                style={{ fontSize: 13, color: '#888', fontFamily: 'monospace' }}
              >
                {formatHash(track.fileHash)}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, color: '#ffffff', marginBottom: 4 }}>
                Rights Status
              </div>
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: 12,
                    background: '#0d2818',
                    color: '#22c55e',
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  ● Registered
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 24,
              padding: '16px 0',
              borderTop: '1px solid #1a1a1a',
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: '#fff',
                fontWeight: 600,
                marginBottom: 14,
              }}
            >
              Track Status
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {stages.map((stage, idx) => {
                const isActive = idx === currentStageIndex;
                const stageStyles: Record<string, { background: string }> = {
                  REGISTERED: { background: '#555555' },
                  DISCOVERY: { background: '#ff8c00' },
                  QUALIFIED: { background: '#1e90ff' },
                  APPROVED: { background: '#8a2be2' },
                  OFFICIAL_COVER: { background: '#cc0000' },
                };
                const stageStyle = stageStyles[stage.key] || {
                  background: '#555555',
                };

                return (
                  <div
                    key={stage.key}
                    style={{
                      flex: 1,
                      padding: '8px 4px',
                      borderRadius: 8,
                      background: stageStyle.background,
                      opacity: isActive ? 1 : 0.25,
                      textAlign: 'center',
                      fontSize: 9,
                      fontWeight: 700,
                      color: '#ffffff',
                      WebkitTextFillColor: '#ffffff',
                      lineHeight: 1.2,
                      border: '1px solid transparent',
                    }}
                  >
                    {stage.key === 'OFFICIAL_COVER' && isActive
                      ? `✓ ${stage.label}`
                      : stage.label}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              marginTop: 20,
              padding: '16px 0',
              borderTop: '1px solid #1a1a1a',
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: '#fff',
                fontWeight: 600,
                marginBottom: 12,
              }}
            >
              Permissions
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 12, color: '#ffffff' }}>
                  Can Listen:
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: '#22c55e',
                    fontWeight: 500,
                  }}
                >
                  ✅ Yes
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 12, color: '#ffffff' }}>
                  Can Cover:
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: canCover ? '#22c55e' : '#ef4444',
                    fontWeight: 500,
                  }}
                >
                  {canCover ? '✅ Yes' : '❌ No'}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 12, color: '#ffffff' }}>
                  Official Cover:
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: officialCover === 'Allowed' ? '#22c55e' : '#888',
                    fontWeight: 500,
                  }}
                >
                  {officialCover === 'Allowed' ? '✅ Allowed' : '🔒 Restricted'}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 20,
              padding: '12px 14px',
              background: '#0a0a0f',
              border: '0.5px solid #1a1a1a',
              borderRadius: 8,
              fontSize: 11,
              color: '#666',
              textAlign: 'center',
            }}
          >
            This record is stored in the KOKO AI Music System.
          </div>
        </div>
      </div>
    </div>
  );
}

interface UploadFormProps {
  onClose: () => void;
  onSubmit: (track: AiTrack) => void;
}

function UploadForm({ onClose, onSubmit }: UploadFormProps) {
  const [title, setTitle] = useState('');
  const [creator, setCreator] = useState('');
  const [country, setCountry] = useState('KR');
  const [aiTool, setAiTool] = useState('Suno AI');
  const [genType, setGenType] = useState<'AI' | 'AI_ASSISTED'>('AI');
  const [visibility, setVisibility] = useState<'PUBLIC' | 'PRIVATE'>('PUBLIC');

  const handleSubmit = () => {
    if (!title || !creator) return;

    const newTrack: AiTrack = {
      id: Date.now().toString(),
      trackTitle: title,
      creatorName: creator,
      country,
      aiToolUsed: aiTool,
      generationType: genType,
      visibility,
      collaborationAllowed: false,
      status: 'REGISTERED',
      canListen: true,
      canCover: false,
      isOfficialCoverTrack: false,
      registrationId: `KOKO-2025-AI-${Math.floor(
        Math.random() * 9000000 + 1000000
      )}`,
      fileHash:
        Math.random().toString(36).slice(2, 6) +
        '...' +
        Math.random().toString(36).slice(2, 6),
      uploadTime: new Date().toLocaleString('ko-KR'),
    };

    onSubmit(newTrack);
  };

  const tagStyle = (selected: boolean) => ({
    padding: '6px 14px',
    borderRadius: 20,
    fontSize: 12,
    border: selected ? '0.5px solid #7f77dd' : '0.5px solid #333',
    background: selected ? '#2d1254' : 'transparent',
    color: selected ? '#afa9ec' : '#666',
    cursor: 'pointer',
  });

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.8)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: '#111118',
          borderRadius: '20px 20px 0 0',
          width: '100%',
          maxWidth: 480,
          padding: '0 0 32px',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            width: 36,
            height: 4,
            background: '#333',
            borderRadius: 2,
            margin: '12px auto 16px',
          }}
        />
        <div
          style={{
            padding: '0 16px 16px',
            borderBottom: '0.5px solid #222',
            fontSize: 16,
            fontWeight: 500,
            color: '#fff',
          }}
        >
          🎵 새 트랙 업로드
        </div>

        <div style={{ padding: 16 }}>
          <div
            style={{
              border: '1.5px dashed #533ab7',
              borderRadius: 12,
              padding: '24px 16px',
              textAlign: 'center',
              background: '#0d0a1a',
              marginBottom: 16,
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>🎵</div>
            <div style={{ fontSize: 13, color: '#afa9ec' }}>
              MP3 / WAV 파일 선택
            </div>
            <div style={{ fontSize: 11, color: '#555', marginTop: 4 }}>
              최대 100MB
            </div>
          </div>

          {[
            {
              label: '트랙 제목 *',
              value: title,
              setter: setTitle,
              placeholder: 'Track Title',
            },
            {
              label: '크리에이터 이름 *',
              value: creator,
              setter: setCreator,
              placeholder: 'Creator Name',
            },
            {
              label: '국가',
              value: country,
              setter: setCountry,
              placeholder: 'KR',
            },
          ].map(({ label, value, setter, placeholder }) => (
            <div key={label}>
              <div style={{ fontSize: 11, color: '#888', marginBottom: 6 }}>
                {label}
              </div>
              <input
                value={value}
                onChange={(e) => setter(e.target.value)}
                placeholder={placeholder}
                style={{
                  width: '100%',
                  background: '#1a1a2a',
                  border: '0.5px solid #333',
                  borderRadius: 8,
                  padding: '10px 12px',
                  fontSize: 13,
                  color: '#fff',
                  boxSizing: 'border-box',
                  marginBottom: 12,
                  outline: 'none',
                }}
              />
            </div>
          ))}

          <div style={{ fontSize: 11, color: '#888', marginBottom: 8 }}>
            AI 툴
          </div>
          <div
            style={{
              display: 'flex',
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 14,
            }}
          >
            {['Suno AI', 'Udio', 'Stable Audio', '기타'].map((tool) => (
              <button
                key={tool}
                onClick={() => setAiTool(tool)}
                style={tagStyle(aiTool === tool)}
              >
                {tool}
              </button>
            ))}
          </div>

          <div style={{ fontSize: 11, color: '#888', marginBottom: 8 }}>
            생성 타입
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button
              onClick={() => setGenType('AI')}
              style={tagStyle(genType === 'AI')}
            >
              AI 생성
            </button>
            <button
              onClick={() => setGenType('AI_ASSISTED')}
              style={tagStyle(genType === 'AI_ASSISTED')}
            >
              AI 보조
            </button>
          </div>

          <div style={{ fontSize: 11, color: '#888', marginBottom: 8 }}>
            공개 설정
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            <button
              onClick={() => setVisibility('PUBLIC')}
              style={tagStyle(visibility === 'PUBLIC')}
            >
              공개
            </button>
            <button
              onClick={() => setVisibility('PRIVATE')}
              style={tagStyle(visibility === 'PRIVATE')}
            >
              비공개
            </button>
          </div>

          <button
            onClick={handleSubmit}
            style={{
              width: '100%',
              padding: 14,
              background: 'linear-gradient(135deg, #533ab7, #7f77dd)',
              border: 'none',
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 500,
              color: '#fff',
              cursor: 'pointer',
              marginBottom: 10,
            }}
          >
            등록하기
          </button>
          <button
            onClick={onClose}
            style={{
              width: '100%',
              padding: 14,
              background: '#1a1a2a',
              border: 'none',
              borderRadius: 12,
              fontSize: 14,
              color: '#888',
              cursor: 'pointer',
            }}
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onStartAudition: (track: AiTrack) => void;
}

export default function AiMusicVaultModal({
  isOpen,
  onClose,
  onStartAudition,
}: Props) {
  const [tracks, setTracks] = useState<AiTrack[]>(MOCK_TRACKS);
  const [activeTab, setActiveTab] = useState<'MY' | 'PUBLIC'>('MY');
  const [showUpload, setShowUpload] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<AiTrack | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (track: AiTrack) => {
    setTracks((prev) => [track, ...prev]);
    setShowUpload(false);
    setSelectedTrack(track);
  };

  const displayTracks =
    activeTab === 'MY'
      ? tracks
      : tracks.filter((t) => t.visibility === 'PUBLIC');

  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.8)',
          zIndex: 900,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            background: '#111118',
            borderRadius: '20px 20px 0 0',
            width: '100%',
            maxWidth: 480,
            height: '85vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              width: 36,
              height: 4,
              background: '#333',
              borderRadius: 2,
              margin: '12px auto 0',
            }}
          />
          <div
            style={{
              padding: '12px 16px',
              borderBottom: '0.5px solid #222',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: '#7f77dd',
                fontSize: 20,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              ‹
            </button>
            <span style={{ fontSize: 16, fontWeight: 500, color: '#fff' }}>
              🎵 AI Music Vault
            </span>
            <button
              onClick={() => setShowUpload(true)}
              style={{
                marginLeft: 'auto',
                padding: '6px 14px',
                background: '#533ab7',
                border: 'none',
                borderRadius: 8,
                fontSize: 12,
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              + 업로드
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              borderBottom: '0.5px solid #222',
              padding: '0 16px',
            }}
          >
            {(['MY', 'PUBLIC'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '10px 16px',
                  fontSize: 13,
                  background: 'none',
                  border: 'none',
                  borderBottom:
                    activeTab === tab
                      ? '2px solid #7f77dd'
                      : '2px solid transparent',
                  color: activeTab === tab ? '#7f77dd' : '#666',
                  cursor: 'pointer',
                }}
              >
                {tab === 'MY' ? '내 트랙' : '공개 트랙'}
              </button>
            ))}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
            {displayTracks.map((track) => {
              const s = STATUS_STYLE[track.status];

              return (
                <div
                  key={track.id}
                  onClick={() => setSelectedTrack(track)}
                  style={{
                    background: '#16161f',
                    border: '0.5px solid #222',
                    borderRadius: 10,
                    padding: 12,
                    marginBottom: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background: '#2d1254',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 18,
                      flexShrink: 0,
                    }}
                  >
                    🎵
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        color: '#fff',
                        fontWeight: 500,
                      }}
                    >
                      {track.trackTitle}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: '#666',
                        marginTop: 2,
                      }}
                    >
                      {track.aiToolUsed} · {track.country}
                    </div>

                    <div style={{ marginTop: 8 }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartAudition(track);
                        }}
                        style={{
                          padding: '6px 10px',
                          background: '#533ab7',
                          border: 'none',
                          borderRadius: 8,
                          fontSize: 11,
                          color: '#fff',
                          cursor: 'pointer',
                          fontWeight: 600,
                        }}
                      >
                        🎤 Start Audition
                      </button>
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: 10,
                      padding: '3px 8px',
                      borderRadius: 10,
                      background: s.bg,
                      color: s.color,
                      flexShrink: 0,
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showUpload && (
        <UploadForm
          onClose={() => setShowUpload(false)}
          onSubmit={handleSubmit}
        />
      )}

      {selectedTrack && (
        <CopyrightModal
          track={selectedTrack}
          onClose={() => setSelectedTrack(null)}
        />
      )}
    </>
  );
}

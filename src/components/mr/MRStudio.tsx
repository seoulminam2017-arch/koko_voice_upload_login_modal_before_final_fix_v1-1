import React, { useMemo, useRef, useState } from 'react';

type TrackType = 'OFFICIAL' | 'OPEN' | 'PRODUCER';

type TrackInfo = {
  id: string;
  type: TrackType;
  title: string;
  duration: string;
  lyrics: string[];
  participants: number;
  mrUrl?: string;
};

type MRStudioProps = {
  onBack?: () => void;
  onStartRecording?: () => void;
};

const trackLibrary: TrackInfo[] = [
  {
    id: 'official-001',
    type: 'OFFICIAL',
    title: 'KOKO Official Track 01',
    duration: '01:20',
    lyrics: [
      'You are my fire, you are my light',
      'Running through the city night',
      'KOKO voice, we sing alive',
      'Dream it now, we feel the vibe',
    ],
    participants: 1284,
    mrUrl: '',
  },
  {
    id: 'official-002',
    type: 'OFFICIAL',
    title: 'KOKO Official Track 02',
    duration: '01:10',
    lyrics: [
      'Shine on stage, don’t be afraid',
      'Feel the beat we never fade',
      'Raise your voice into the sky',
      'Tonight we sing and fly',
    ],
    participants: 942,
    mrUrl: '',
  },
  {
    id: 'open-001',
    type: 'OPEN',
    title: 'Free Challenge Track',
    duration: '01:15',
    lyrics: [
      'We can run, we can glow',
      'Take this chance and let it show',
      'Every heartbeat starts the sound',
      'In this moment we are found',
    ],
    participants: 673,
    mrUrl: '',
  },
  {
    id: 'open-002',
    type: 'OPEN',
    title: 'Open Practice Track',
    duration: '01:05',
    lyrics: [
      'Step by step, find your tone',
      'Make this stage become your own',
      'Little spark becomes a flame',
      'Sing it loud and say your name',
    ],
    participants: 418,
    mrUrl: '',
  },
  {
    id: 'producer-001',
    type: 'PRODUCER',
    title: 'AI Producer Track 01',
    duration: '01:18',
    lyrics: [
      'Digital dream in neon light',
      'Human heart in endless night',
      'Code and melody collide',
      'Now your voice becomes the guide',
    ],
    participants: 351,
    mrUrl: '',
  },
  {
    id: 'producer-002',
    type: 'PRODUCER',
    title: 'AI Producer Track 02',
    duration: '01:12',
    lyrics: [
      'Future rhythm, future fire',
      'Built from hope and one desire',
      'Sing the line and break the frame',
      'Make the world recall your name',
    ],
    participants: 227,
    mrUrl: '',
  },
];

export default function MRStudio({ onBack, onStartRecording }: MRStudioProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [selectedType, setSelectedType] = useState<TrackType>('OFFICIAL');
  const [selectedTrackId, setSelectedTrackId] =
    useState<string>('official-001');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const filteredTracks = useMemo(() => {
    return trackLibrary.filter((track) => track.type === selectedType);
  }, [selectedType]);

  const selectedTrack = useMemo(() => {
    const found =
      filteredTracks.find((track) => track.id === selectedTrackId) ||
      filteredTracks[0];
    return found;
  }, [filteredTracks, selectedTrackId]);

  const participantLabel = useMemo(() => {
    if (!selectedTrack) return '0';

    const base = selectedTrack.participants;

    const stored = localStorage.getItem(`track_${selectedTrack.title}_count`);
    const extra = stored ? parseInt(stored, 10) : 0;

    return (base + extra).toLocaleString();
  }, [selectedTrack]);

  const handleTypeChange = (type: TrackType) => {
    setSelectedType(type);

    const nextTracks = trackLibrary.filter((track) => track.type === type);
    if (nextTracks.length > 0) {
      setSelectedTrackId(nextTracks[0].id);
    }

    setIsPlaying(false);
    setProgress(0);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const handleTrackSelect = (trackId: string) => {
    setSelectedTrackId(trackId);
    setIsPlaying(false);
    setProgress(0);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const handlePlayMR = () => {
    if (!selectedTrack?.mrUrl) {
      alert('No MR file connected');
      return;
    }

    if (!audioRef.current) {
      alert('Audio element not ready');
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    audioRef.current.currentTime = 0;

    audioRef.current
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch((err) => {
        alert('MR play failed: ' + (err?.message || 'unknown error'));
        setIsPlaying(false);
      });
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;

    const current = audioRef.current.currentTime || 0;
    const duration = audioRef.current.duration || 0;

    if (duration > 0) {
      setProgress((current / duration) * 100);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(100);
  };

  const typeDescriptionMap: Record<TrackType, string> = {
    OFFICIAL: 'KOKO official audition tracks',
    OPEN: 'Free challenge tracks for everyone',
    PRODUCER: 'Tracks created by producers',
  };
  return (
    <div
      style={{
        height: '100dvh',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
        background:
          'linear-gradient(180deg, #0b0b0f 0%, #12121a 45%, #181824 100%)',
        color: '#ffffff',
        padding: '20px 16px calc(80px + env(safe-area-inset-bottom))',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '480px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginTop: '8px',
          }}
        >
          <button
            onClick={onBack}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#ffffff',
              fontSize: '22px',
              cursor: 'pointer',
              padding: 0,
              lineHeight: 1,
            }}
          >
            ←
          </button>

          <div
            style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            KOKO Practice Room
          </div>
        </div>

        {/* Track Type Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '2px',
          }}
        >
          {(['OFFICIAL', 'OPEN', 'PRODUCER'] as TrackType[]).map((type) => {
            const isSelected = selectedType === type;
            return (
              <button
                key={type}
                onClick={() => handleTypeChange(type)}
                style={{
                  border: 'none',
                  cursor: 'pointer',
                  padding: '10px 14px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: 800,
                  whiteSpace: 'nowrap',
                  background: isSelected ? '#ff2b54' : 'rgba(255,255,255,0.08)',
                  color: '#ffffff',
                  boxShadow: isSelected
                    ? '0 8px 20px rgba(255, 43, 84, 0.28)'
                    : 'none',
                }}
              >
                {type === 'OFFICIAL' && '🔥 OFFICIAL'}
                {type === 'OPEN' && '🌍 OPEN'}
                {type === 'PRODUCER' && '🎧 PRODUCER'}
              </button>
            );
          })}
        </div>

        {/* Type Description */}
        <div
          style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.72)',
            marginTop: '-8px',
          }}
        >
          {typeDescriptionMap[selectedType]}
        </div>

        {/* Track List */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          {filteredTracks.map((track) => {
            const isSelected = selectedTrack?.id === track.id;

            return (
              <button
                key={track.id}
                onClick={() => handleTrackSelect(track.id)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  border: isSelected
                    ? '1px solid rgba(255, 43, 84, 0.6)'
                    : '1px solid rgba(255,255,255,0.08)',
                  background: isSelected
                    ? 'rgba(255, 43, 84, 0.12)'
                    : 'rgba(255,255,255,0.05)',
                  borderRadius: '18px',
                  padding: '14px 16px',
                  color: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    marginBottom: '4px',
                  }}
                >
                  🎵 {track.title}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.68)',
                  }}
                >
                  {track.duration} · 🔥 {track.participants.toLocaleString()}{' '}
                  joined
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Card */}
        <div
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '24px',
            padding: '16px',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.28)',
          }}
        >
          {/* Track Info */}
          <div style={{ marginBottom: '18px' }}>
            <div
              style={{
                fontSize: '14px',
                opacity: 0.72,
                marginBottom: '6px',
              }}
            >
              {selectedType === 'OFFICIAL' && 'Official Track'}
              {selectedType === 'OPEN' && 'Open Track'}
              {selectedType === 'PRODUCER' && 'Producer Track'}
            </div>

            <div
              style={{
                fontSize: '24px',
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: '8px',
              }}
            >
              {selectedTrack?.title}
            </div>

            <div
              style={{
                fontSize: '14px',
                opacity: 0.78,
              }}
            >
              Length: {selectedTrack?.duration}
            </div>
          </div>

          {/* MR Play Button */}
          <button
            onClick={handlePlayMR}
            style={{
              width: '100%',
              height: '56px',
              borderRadius: '16px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 700,
              background: '#ffffff',
              color: '#111111',
              marginBottom: '14px',
            }}
          >
            {isPlaying ? '⏸ Pause MR' : '▶ Play MR'}
          </button>

          {/* Progress */}
          <div style={{ marginBottom: '16px' }}>
            <div
              style={{
                width: '100%',
                height: '8px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  borderRadius: '999px',
                  background: '#ffffff',
                  transition: 'width 0.15s ease',
                }}
              />
            </div>
          </div>

          {/* Earphone Notice */}
          <div
            style={{
              fontSize: '14px',
              opacity: 0.85,
              marginBottom: '18px',
            }}
          >
            🎧 Earphones recommended for better recording
          </div>

          {/* Lyrics */}
          <div
            style={{
              background: 'rgba(255,255,255,0.04)',
              borderRadius: '18px',
              padding: '16px',
              marginBottom: '16px',
            }}
          >
            <div
              style={{
                fontSize: '14px',
                fontWeight: 700,
                opacity: 0.8,
                marginBottom: '10px',
              }}
            >
              Lyrics
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              {selectedTrack?.lyrics.map((line, index) => (
                <div
                  key={`${line}-${index}`}
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.5,
                    color: 'rgba(255,255,255,0.92)',
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Participants */}
          <div
            style={{
              fontSize: '15px',
              fontWeight: 600,
              marginBottom: '8px',
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            🔥 {participantLabel} joined this track
          </div>

          {/* Main CTA */}
          <button
            onClick={onStartRecording}
            style={{
              width: '100%',
              height: '50px',
              borderRadius: '18px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '17px',
              fontWeight: 800,
              background: '#ff2b54',
              color: '#ffffff',
              boxShadow: '0 10px 24px rgba(255, 43, 84, 0.35)',
            }}
          >
            Start Recording
          </button>
        </div>

        {/* Bottom Guidance */}
        <div
          style={{
            textAlign: 'center',
            fontSize: '13px',
            opacity: 0.58,
            paddingTop: '2px',
          }}
        >
          Simple. Focused. Ready to sing.
        </div>

        {/* Hidden audio for later MR connection */}
        <audio
          ref={audioRef}
          src={selectedTrack?.mrUrl || ''}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />
      </div>
    </div>
  );
}

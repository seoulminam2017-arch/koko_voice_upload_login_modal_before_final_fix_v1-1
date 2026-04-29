import React, { useEffect, useRef, useState } from 'react';

type RecordingScreenProps = {
  trackTitle?: string;
  fileUrl?: string;
  onBack?: () => void;
  onStop?: (blob: Blob) => void;
};

export default function RecordingScreen({
  trackTitle = 'KOKO Official Track 01',
  fileUrl = '',
  onBack,
  onStop,
}: RecordingScreenProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<BlobPart[]>([]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;

    if (isRecording) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRecording]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.src = fileUrl || '';
  }, [fileUrl]);

  useEffect(() => {
    const startCameraPreview = async () => {
      try {
        setCameraError(null);

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
          },
          audio: true,
        });

        cameraStreamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          try {
            await videoRef.current.play();
          } catch (err) {
            console.log('Video autoplay blocked:', err);
          }
        }
      } catch (err: any) {
        console.log('Camera preview error:', err);
        setCameraError(err?.message || 'Camera could not be started');
      }
    };

    startCameraPreview();

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }

      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== 'inactive'
      ) {
        mediaRecorderRef.current.stop();
      }

      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach((track) => track.stop());
        cameraStreamRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (countdown === null) return;

    if (countdown <= 0) {
      setCountdown(null);
      startRecordingNow();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const formatTime = (value: number) => {
    const mm = String(Math.floor(value / 60)).padStart(2, '0');
    const ss = String(value % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  const stopMrAudio = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };

  const resetRecordingState = () => {
    setIsRecording(false);
    setSeconds(0);
    setCountdown(null);
  };

  const startRecordingNow = () => {
    console.log('START recording');

    if (!cameraStreamRef.current) {
      alert('카메라 스트림이 없습니다.');
      return;
    }

    recordedChunksRef.current = [];

    try {
      const mediaRecorder = new MediaRecorder(cameraStreamRef.current, {
        mimeType: 'video/webm',
      });

      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, {
          type: 'video/webm',
        });
        console.log('🎥 Recorded Blob:', blob);

        if (blob.size > 0) {
          onStop?.(blob);
        } else {
          alert('녹화된 영상 데이터가 없습니다.');
        }
      };

      mediaRecorder.start();
      setSeconds(0);
      setIsRecording(true);

      if (audioRef.current && fileUrl) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch((err) => {
          console.log('MR play failed in RecordingScreen:', err);
        });
      }
    } catch (err) {
      console.log('MediaRecorder start error:', err);
      alert('녹화를 시작할 수 없습니다.');
    }
  };

  const handleRecordToggle = () => {
    console.log('CLICK', { isRecording, countdown, fileUrl });

    if (countdown !== null) {
      return;
    }

    if (isRecording) {
      console.log('STOP → go preview');
      stopMrAudio();
      resetRecordingState();

      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== 'inactive'
      ) {
        mediaRecorderRef.current.stop();
      }
      return;
    }

    setCountdown(3);
  };

  const handleBack = () => {
    if (countdown !== null || isRecording) {
      stopMrAudio();
      resetRecordingState();

      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== 'inactive'
      ) {
        mediaRecorderRef.current.stop();
      }
    }
    onBack?.();
  };

  const statusText =
    countdown !== null
      ? `Starting in ${countdown}...`
      : isRecording
      ? `REC ${formatTime(seconds)}`
      : 'Ready to record';

  const guideText =
    countdown !== null
      ? 'Get ready'
      : isRecording
      ? 'Tap to stop'
      : 'Tap to start recording';

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#05050a',
        color: '#ffffff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'stretch',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '480px',
          minHeight: '100vh',
          position: 'relative',
          overflow: 'hidden',
          background:
            'linear-gradient(180deg, rgba(12,12,18,1) 0%, rgba(18,18,28,1) 40%, rgba(8,8,12,1) 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '140px',
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.18) 65%, rgba(0,0,0,0) 100%)',
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '240px',
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.26) 30%, rgba(0,0,0,0.72) 100%)',
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 16px 8px',
          }}
        >
          <button
            onClick={handleBack}
            disabled={countdown !== null || isRecording}
            style={{
              border: 'none',
              background: 'transparent',
              color:
                countdown !== null || isRecording
                  ? 'rgba(255,255,255,0.35)'
                  : '#ffffff',
              fontSize: '28px',
              cursor: countdown !== null || isRecording ? 'default' : 'pointer',
              lineHeight: 1,
              padding: 0,
            }}
          >
            ←
          </button>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: 700,
              color:
                countdown !== null
                  ? '#ffd166'
                  : isRecording
                  ? '#ff4d6d'
                  : 'rgba(255,255,255,0.86)',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '999px',
                background:
                  countdown !== null
                    ? '#ffd166'
                    : isRecording
                    ? '#ff2b54'
                    : 'rgba(255,255,255,0.35)',
                boxShadow:
                  countdown !== null
                    ? '0 0 12px rgba(255,209,102,0.8)'
                    : isRecording
                    ? '0 0 12px rgba(255,43,84,0.8)'
                    : 'none',
                display: 'inline-block',
              }}
            />
            {statusText}
          </div>

          <div
            style={{
              width: '28px',
              height: '28px',
            }}
          />
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '78px',
          }}
        >
          <div
            style={{
              width: '78%',
              aspectRatio: '9 / 14',
              borderRadius: '28px',
              border: '1.5px solid rgba(255,255,255,0.20)',
              boxShadow:
                'inset 0 0 0 1px rgba(255,255,255,0.06), 0 10px 30px rgba(0,0,0,0.35)',
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
              backdropFilter: 'blur(2px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                background: '#101018',
              }}
            />

            {!cameraError && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0.06), rgba(0,0,0,0.14))',
                }}
              />
            )}

            {cameraError && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255,255,255,0.78)',
                  fontSize: '15px',
                  fontWeight: 600,
                  textAlign: 'center',
                  padding: '20px',
                  lineHeight: 1.5,
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
                }}
              >
                Camera preview unavailable
                <br />
                {cameraError}
              </div>
            )}

            {countdown !== null && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '88px',
                    fontWeight: 900,
                    color: '#ffffff',
                    textShadow: '0 8px 24px rgba(0,0,0,0.45)',
                    lineHeight: 1,
                  }}
                >
                  {countdown}
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: '144px',
            zIndex: 2,
            padding: '0 20px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '13px',
              opacity: 0.78,
              marginBottom: '8px',
              letterSpacing: '0.02em',
            }}
          >
            Recording with MR
          </div>

          <div
            style={{
              fontSize: '22px',
              fontWeight: 800,
              lineHeight: 1.25,
              marginBottom: '8px',
            }}
          >
            {trackTitle}
          </div>

          <div
            style={{
              fontSize: '14px',
              opacity: 0.7,
            }}
          >
            No filters. No effects. Just your voice.
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: '34px',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <button
            onClick={handleRecordToggle}
            disabled={countdown !== null}
            style={{
              width: '96px',
              height: '96px',
              borderRadius: '999px',
              border: isRecording
                ? '8px solid rgba(255,255,255,0.20)'
                : '8px solid rgba(255,255,255,0.16)',
              background: 'transparent',
              cursor: countdown !== null ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isRecording
                ? '0 0 30px rgba(255,43,84,0.30)'
                : '0 0 18px rgba(255,255,255,0.08)',
              opacity: countdown !== null ? 0.88 : 1,
            }}
          >
            <div
              style={{
                width: isRecording ? '30px' : '58px',
                height: isRecording ? '30px' : '58px',
                borderRadius: isRecording ? '10px' : '999px',
                background: countdown !== null ? '#ffd166' : '#ff2b54',
                transition: 'all 0.18s ease',
                boxShadow:
                  countdown !== null
                    ? '0 8px 20px rgba(255,209,102,0.35)'
                    : '0 8px 20px rgba(255,43,84,0.35)',
              }}
            />
          </button>

          <div
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: 'rgba(255,255,255,0.90)',
            }}
          >
            {guideText}
          </div>
        </div>

        <audio ref={audioRef} />
      </div>
    </div>
  );
}

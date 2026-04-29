import React, { useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MRStudio from '../components/mr/MRStudio';
import RecordingScreen from '../components/mr/RecordingScreen';
import PreviewScreen from '../components/mr/PreviewScreen';
import SubmitLoginModal from '../components/SubmitLoginModal';
import { UIContext } from '../App';
import { supabase } from '../lib/supabase';
import type { AiTrack } from '../features/ai-music/AiMusicTypes';

type Step = 'mr' | 'recording' | 'preview' | 'submitting' | 'done';

export default function MRFlowPage() {
  const [step, setStep] = useState<Step>('mr');
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [submittedVideo, setSubmittedVideo] = useState<Blob | null>(null);
  const [showSubmitLoginModal, setShowSubmitLoginModal] = useState(false);

  const { setUiHidden } = useContext(UIContext);
  const navigate = useNavigate();
  const location = useLocation();
  const isSubmittingRef = useRef(false);

  const selectedTrack =
    location.state && typeof location.state === 'object'
      ? (location.state as { selectedTrack?: AiTrack }).selectedTrack ?? null
      : null;

  const trackTitle = selectedTrack?.trackTitle || 'KOKO Official Track 01';
  const defaultMrUrl =
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
  const mrUrl = selectedTrack?.fileUrl || defaultMrUrl;
  const category = 'VOCAL';

  useEffect(() => {
    setUiHidden(true);
    return () => {
      setUiHidden(false);
    };
  }, [setUiHidden]);

  useEffect(() => {
    if (step !== 'submitting') return;
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;

    const submitAudition = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          console.error('No logged-in user found');
          navigate('/');
          return;
        }

        if (!recordedBlob) {
          console.error('No recorded video');
          return;
        }

        const fileName = `${user.id}/${Date.now()}.webm`;

        const { error: uploadError } = await supabase.storage
          .from('videos')
          .upload(fileName, recordedBlob, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) {
          console.error('Upload error:', uploadError.message);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from('videos')
          .getPublicUrl(fileName);

        const videoUrl = publicUrlData.publicUrl;

        const { error } = await supabase.from('videos').insert({
          user_id: user.id,
          title: trackTitle,
          video_url: videoUrl,
          category,
          vote_count: 0,
        });

        if (error) {
          console.error('Submit insert error:', error.message);
        }
      } catch (err) {
        console.error('Unexpected submit error:', err);
      } finally {
        setTimeout(() => {
          navigate('/');
        }, 1200);
      }
    };

    submitAudition();
  }, [step, navigate, trackTitle, recordedBlob]);

  if (step === 'recording') {
    return (
      <RecordingScreen
        trackTitle={trackTitle}
        fileUrl={mrUrl}
        onBack={() => setStep('mr')}
        onStop={(blob) => {
          setRecordedBlob(blob || null);
          setStep('preview');
        }}
      />
    );
  }

  if (step === 'preview') {
    return (
      <PreviewScreen
        trackTitle={trackTitle}
        onBack={() => setStep('recording')}
        onRerecord={() => setStep('recording')}
        onSubmit={() => {
          const trackKey = `track_${trackTitle}_count`;
          const currentCount = localStorage.getItem(trackKey);
          const parsedCount = currentCount ? parseInt(currentCount, 10) : 0;

          localStorage.setItem(trackKey, String(parsedCount + 1));

          setSubmittedVideo(recordedBlob);
          setStep('done');
        }}
      />
    );
  }

  if (step === 'done') {
    return (
      <>
        <div
          style={{
            minHeight: '100dvh',
            background:
              'linear-gradient(180deg, #05050a 0%, #101018 45%, #08080c 100%)',
            color: '#ffffff',
            padding: '24px 16px 40px',
            display: 'flex',
            justifyContent: 'center',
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
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginTop: '8px',
              }}
            >
              <button
                onClick={() => setStep('preview')}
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
                Upload Ready
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '24px',
                padding: '18px',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.28)',
              }}
            >
              <div
                style={{
                  fontSize: '24px',
                  fontWeight: 800,
                  marginBottom: '8px',
                  lineHeight: 1.2,
                }}
              >
                업로드 완료 준비 ✅
              </div>

              <div
                style={{
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.76)',
                  lineHeight: 1.6,
                  marginBottom: '16px',
                }}
              >
                녹화된 영상이 시스템에 유지되고 있습니다.
                <br />
                다음 단계는 홈 피드 연결입니다.
              </div>

              {submittedVideo ? (
                <video
                  src={URL.createObjectURL(submittedVideo)}
                  controls
                  autoPlay
                  playsInline
                  style={{
                    width: '100%',
                    borderRadius: '16px',
                    background: '#000',
                    marginBottom: '16px',
                  }}
                />
              ) : (
                <div
                  style={{
                    borderRadius: '16px',
                    background: 'rgba(255,255,255,0.04)',
                    padding: '20px',
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: '16px',
                  }}
                >
                  No recorded video available
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <button
                  onClick={async () => {
                    const {
                      data: { user },
                    } = await supabase.auth.getUser();

                    if (!user) {
                      setShowSubmitLoginModal(true);
                      return;
                    }

                    setStep('submitting');
                  }}
                  style={{
                    width: '100%',
                    height: '50px',
                    borderRadius: '16px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 800,
                    background: '#ff2b54',
                    color: '#ffffff',
                    boxShadow: '0 10px 24px rgba(255, 43, 84, 0.35)',
                  }}
                >
                  Submit Now
                </button>

                <button
                  onClick={() => setStep('recording')}
                  style={{
                    width: '100%',
                    height: '50px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: 700,
                    background: 'rgba(255,255,255,0.04)',
                    color: '#ffffff',
                  }}
                >
                  Re-record
                </button>
              </div>
            </div>
          </div>
        </div>

        <SubmitLoginModal
          isOpen={showSubmitLoginModal}
          onClose={() => setShowSubmitLoginModal(false)}
          onLoginSuccess={() => {
            setShowSubmitLoginModal(false);
          }}
        />
      </>
    );
  }

  if (step === 'submitting') {
    return (
      <div
        style={{
          minHeight: '100dvh',
          background:
            'linear-gradient(180deg, #05050a 0%, #101018 45%, #08080c 100%)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '420px',
            textAlign: 'center',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '24px',
            padding: '36px 24px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              margin: '0 auto 18px',
              borderRadius: '999px',
              border: '4px solid rgba(255,255,255,0.14)',
              borderTopColor: '#ff2b54',
              animation: 'kokoSpin 0.9s linear infinite',
            }}
          />

          <div
            style={{
              fontSize: '24px',
              fontWeight: 800,
              marginBottom: '10px',
              letterSpacing: '-0.02em',
            }}
          >
            Submitting...
          </div>

          <div
            style={{
              fontSize: '15px',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.72)',
            }}
          >
            Your audition is being sent to KOKO.
          </div>

          <style>
            {`
              @keyframes kokoSpin {
                to {
                  transform: rotate(360deg);
                }
              }
            `}
          </style>
        </div>
      </div>
    );
  }

  return (
    <MRStudio
      track={{
        id: selectedTrack?.id || 'track-001',
        title: trackTitle,
        duration: '01:20',
        lyrics: [
          'You are my fire, you are my light',
          'Running through the city night',
          'KOKO voice, we sing alive',
          'Dream it now, we feel the vibe',
        ],
        participants: 1284,
        mrUrl,
      }}
      onBack={() => window.history.back()}
      onStartRecording={() => setStep('recording')}
    />
  );
}

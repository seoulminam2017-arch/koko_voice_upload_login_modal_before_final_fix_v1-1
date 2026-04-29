import React, { useState } from 'react';
import MRStudio from './components/mr/MRStudio';
import RecordingScreen from './components/mr/RecordingScreen';
import PreviewScreen from './components/mr/PreviewScreen';

type Step = 'mr' | 'recording' | 'preview';

export default function TestMRPage() {
  const [step, setStep] = useState<Step>('mr');
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);

  if (step === 'recording') {
    return (
      <RecordingScreen
        onBack={() => setStep('mr')}
        onStop={(blob) => {
          alert('RecordingScreen → blob 전달됨');
          setRecordedBlob(blob);
          setStep('preview');
        }}
      />
    );
  }

  if (step === 'preview') {
    return (
      <PreviewScreen
        onBack={() => setStep('recording')}
        onReRecord={() => {
          alert('Re-record 클릭');
          setRecordedBlob(null);
          setStep('recording');
        }}
        onSubmit={() => {
          alert('TestMRPage onSubmit 진입');

          if (!recordedBlob) {
            alert('녹화된 영상이 없습니다.');
            return;
          }

          const videoUrl = URL.createObjectURL(recordedBlob);

          const newVideo = {
            id: Date.now().toString(),
            userName: '@YOU',
            userCountry: 'KR KOREA',
            userAvatar: '🇰🇷',
            songTitle: 'My Recording',
            category: 'VOCAL',
            type: 'STAGE',
            likes: 0,
            comments: 0,
            contractProgress: 10,
            isKokoPick: false,
            isMV: false,
            videoUrl: videoUrl,
          };

          const existing = JSON.parse(localStorage.getItem('videos') || '[]');
          localStorage.setItem(
            'videos',
            JSON.stringify([newVideo, ...existing])
          );

          alert('저장 테스트 완료');
          setStep('mr');
        }}
      />
    );
  }

  return (
    <MRStudio
      onBack={() => console.log('Back from MR')}
      onStartRecording={() => setStep('recording')}
    />
  );
}

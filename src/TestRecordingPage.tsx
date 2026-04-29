import React from 'react';
import RecordingScreen from './components/mr/RecordingScreen';

export default function TestRecordingPage() {
  return (
    <RecordingScreen
      onBack={() => console.log('Back from recording')}
      onStop={() => console.log('Recording stopped')}
    />
  );
}

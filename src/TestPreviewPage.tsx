import React from 'react';
import PreviewScreen from './components/mr/PreviewScreen';

export default function TestPreviewPage() {
  return (
    <PreviewScreen
      onBack={() => console.log('Back from preview')}
      onRerecord={() => console.log('Re-record clicked')}
      onSubmit={() => console.log('Submit clicked')}
    />
  );
}

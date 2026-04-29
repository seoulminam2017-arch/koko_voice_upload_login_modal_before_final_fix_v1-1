import { useState } from 'react';
import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import { I18nProvider } from './lib/i18n';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import Audition from './pages/Audition';
import Upload from './pages/Upload';
import Profile from './pages/Profile';
import SongLibrary from './pages/SongLibrary';
import Splash from './pages/Splash';
import Onboarding from './pages/Onboarding';
import Search from './pages/Search';
import Studio from './pages/Studio';
import OpenTrackFeed from './pages/OpenTrackFeed';
import MRFlowPage from './pages/MRFlowPage';
import Create from './pages/Create';
import ProducerTracksPage from './pages/ProducerTracksPage';

type AppState = 'splash' | 'onboarding' | 'app';

function UploadWithNav() {
  const navigate = useNavigate();
  return <Upload onBack={() => navigate(-1)} />;
}

export const UIContext = React.createContext<{
  uiHidden: boolean;
  setUiHidden: (v: boolean) => void;
}>({
  uiHidden: false,
  setUiHidden: () => {},
});

function AppContent() {
  const [appState, setAppState] = useState<AppState>('app');
  const [uiHidden, setUiHidden] = useState(false);

  if (appState === 'splash') {
    return <Splash onNext={() => setAppState('onboarding')} />;
  }

  if (appState === 'onboarding') {
    return (
      <Onboarding
        onStart={() => setAppState('app')}
        onBack={() => setAppState('splash')}
        onLogin={() => setAppState('app')}
      />
    );
  }

  return (
    <BrowserRouter>
      <UIContext.Provider value={{ uiHidden, setUiHidden }}>
        <div className="app-wrapper">
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/audition" element={<Audition />} />
              <Route path="/upload" element={<UploadWithNav />} />
              <Route path="/library" element={<SongLibrary />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/studio" element={<Studio />} />
              <Route path="/open" element={<OpenTrackFeed />} />
              <Route path="/mr" element={<MRFlowPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
              <Route path="/create" element={<Create />} />
              <Route path="/producer" element={<ProducerTracksPage />} />
            </Routes>
          </div>

          {!uiHidden && <BottomNav />}
        </div>
      </UIContext.Provider>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}

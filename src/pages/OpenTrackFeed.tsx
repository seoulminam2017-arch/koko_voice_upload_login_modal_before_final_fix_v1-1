import { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import VideoCard from '../components/feed/VideoCard';
import SongModal from '../SongModal';
import LiveGlobalCard from '../components/feed/LiveGlobalCard';
import { supabase } from '../lib/supabase';
import { UIContext } from '../App';

export default function OpenTrackFeed() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSongModal, setShowSongModal] = useState(false);
  const { uiHidden, setUiHidden } = useContext(UIContext);
  const [dbVideos, setDbVideos] = useState<any[]>([]);
  const touchStartY = useRef(0);
  const isScrolling = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      const { data } = await supabase
        .from('videos')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        const fetchedVideos = data.map((video): any => ({
          id: video.id,
          userName: '@OPEN_TRACK',
          userCountry: 'GLOBAL',
          userAvatar: '🌍',
          songTitle: video.title,
          category: 'VOCAL',
          type: 'STAGE',
          likes: 0,
          comments: 0,
          contractProgress: 0,
          isKokoPick: false,
          isMV: false,
          videoUrl: video.video_url,
        }));

        setDbVideos(fetchedVideos);
      }
    };

    fetchVideos();
  }, []);

  const slides = dbVideos.map((v, i) => ({
    type: 'video' as const,
    video: v,
    index: i,
  }));

  const goNext = () => {
    if (currentIndex < slides.length - 1 && !isScrolling.current) {
      isScrolling.current = true;
      setCurrentIndex((p) => p + 1);
      setTimeout(() => {
        isScrolling.current = false;
      }, 500);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0 && !isScrolling.current) {
      isScrolling.current = true;
      setCurrentIndex((p) => p - 1);
      setTimeout(() => {
        isScrolling.current = false;
      }, 500);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (diff > 50) goNext();
    else if (diff < -50) goPrev();
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY > 30) goNext();
    else if (e.deltaY < -30) goPrev();
  };

  return (
    <div className="home-wrap" style={{ position: 'relative' }}>
      {!uiHidden && (
        <Header
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
            setCurrentIndex(0);
          }}
          hidden={uiHidden}
        />
      )}

      <div
        className="feed-container"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.video.id}
            className="feed-slide"
            style={{
              transform: `translateY(${(index - currentIndex) * 100}%)`,
              transition:
                'transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          >
            <VideoCard
              video={slide.video}
              isActive={index === currentIndex}
              onSongClick={() => setShowSongModal(true)}
              onUIToggle={(hidden) => setUiHidden(hidden)}
            />
          </div>
        ))}
      </div>

      {!uiHidden && slides.length > 0 && (
        <div
          style={{
            position: 'absolute',
            left: '16px',
            bottom: '300px',
            zIndex: 30,
            color: 'white',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              fontSize: '15px',
              fontWeight: 700,
              marginBottom: '10px',
              textShadow: '0 2px 8px rgba(0,0,0,0.6)',
            }}
          >
            🔥 128 people joined
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate('/mr');
            }}
            style={{
              background: '#ff2d55',
              border: 'none',
              borderRadius: '999px',
              padding: '10px 18px',
              color: 'white',
              fontSize: '15px',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
            }}
          >
            🎤 Participate
          </button>
        </div>
      )}

      <SongModal
        isOpen={showSongModal}
        onClose={() => setShowSongModal(false)}
        onSelect={() => setShowSongModal(false)}
      />
    </div>
  );
}

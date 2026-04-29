import { useState, useRef, useEffect, useContext } from 'react';
import Header from '../components/layout/Header';
import VideoCard from '../components/feed/VideoCard';
import SongModal from '../SongModal';
import LiveGlobalCard from '../components/feed/LiveGlobalCard';
import { supabase } from '../lib/supabase';
import { UIContext } from '../App';
import { useNavigate } from 'react-router-dom';

const ALL_VIDEOS = [
  {
    id: 'mv1',
    userName: '@KOKO_OFFICIAL',
    userCountry: 'KR KOREA',
    userAvatar: '🎤',
    songTitle: 'Attention - KOKO Original MV',
    category: 'VOCAL' as const,
    type: 'STAGE' as const,
    likes: 125000,
    comments: 4280,
    contractProgress: 100,
    isKokoPick: true,
    isMV: true,
  },
  {
    id: 'mv2',
    userName: '@KOKO_OFFICIAL',
    userCountry: 'KR KOREA',
    userAvatar: '🎤',
    songTitle: 'Neon Dreams - KOKO Original MV',
    category: 'DANCE' as const,
    type: 'STAGE' as const,
    likes: 98000,
    comments: 3100,
    contractProgress: 100,
    isKokoPick: true,
    isMV: true,
  },
  {
    id: 'mv3',
    userName: '@KOKO_OFFICIAL',
    userCountry: 'KR KOREA',
    userAvatar: '🎤',
    songTitle: 'Fire Flow - KOKO Original MV',
    category: 'RAP' as const,
    type: 'STAGE' as const,
    likes: 87000,
    comments: 2900,
    contractProgress: 100,
    isKokoPick: true,
    isMV: true,
  },
  {
    id: 'mv4',
    userName: '@KOKO_OFFICIAL',
    userCountry: 'KR KOREA',
    userAvatar: '🎤',
    songTitle: 'Starlight - KOKO Original MV',
    category: 'VOCAL' as const,
    type: 'STAGE' as const,
    likes: 76000,
    comments: 2400,
    contractProgress: 100,
    isKokoPick: true,
    isMV: true,
  },
  {
    id: 'mv5',
    userName: '@KOKO_OFFICIAL',
    userCountry: 'KR KOREA',
    userAvatar: '🎤',
    songTitle: 'Rush Hour - KOKO Original MV',
    category: 'DANCE' as const,
    type: 'STAGE' as const,
    likes: 92000,
    comments: 3400,
    contractProgress: 100,
    isKokoPick: true,
    isMV: true,
  },
  {
    id: 'u1',
    userName: '@KokoStar_Maria',
    userCountry: 'BR BRAZIL',
    userAvatar: '🇧🇷',
    songTitle: 'Attention - KOKO Original',
    category: 'VOCAL' as const,
    type: 'STAGE' as const,
    likes: 12500,
    comments: 428,
    contractProgress: 85,
    isKokoPick: true,
    isMV: false,
  },
  {
    id: 'u2',
    userName: '@DanceKing_Seoul',
    userCountry: 'KR KOREA',
    userAvatar: '🇰🇷',
    songTitle: 'Neon Dreams - KOKO Original',
    category: 'DANCE' as const,
    type: 'PRACTICE' as const,
    likes: 8300,
    comments: 215,
    contractProgress: 62,
    isKokoPick: false,
    isMV: false,
  },
  {
    id: 'u3',
    userName: '@RapperJay_NYC',
    userCountry: 'US USA',
    userAvatar: '🇺🇸',
    songTitle: 'Fire Flow - KOKO Original',
    category: 'RAP' as const,
    type: 'STAGE' as const,
    likes: 19200,
    comments: 731,
    contractProgress: 91,
    isKokoPick: true,
    isMV: false,
  },
  {
    id: 'u4',
    userName: '@StarGirl_Tokyo',
    userCountry: 'JP JAPAN',
    userAvatar: '🇯🇵',
    songTitle: 'Starlight - KOKO Original',
    category: 'VOCAL' as const,
    type: 'PRACTICE' as const,
    likes: 6700,
    comments: 183,
    contractProgress: 44,
    isKokoPick: false,
    isMV: false,
  },
  {
    id: 'u5',
    userName: '@CoolDancer_Paris',
    userCountry: 'FR FRANCE',
    userAvatar: '🇫🇷',
    songTitle: 'Rush Hour - KOKO Original',
    category: 'DANCE' as const,
    type: 'STAGE' as const,
    likes: 14300,
    comments: 502,
    contractProgress: 73,
    isKokoPick: false,
    isMV: false,
  },
];

// LIVE GLOBAL 카드를 5번 인덱스(MV 마지막 다음)에 삽입
const LIVE_GLOBAL_INDEX = 5;

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSongModal, setShowSongModal] = useState(false);
  const { uiHidden, setUiHidden } = useContext(UIContext);

  const [dbVideos, setDbVideos] = useState<any[]>([]);
  const [localVideos, setLocalVideos] = useState<any[]>([]);

  const touchStartY = useRef(0);
  const isScrolling = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      const { data, error } = await supabase
        .from('videos')
        .select('*')
        .order('created_at', { ascending: false });

      console.log('Fetched videos:', data, error);

      if (error) {
        console.error('fetch error:', error.message);
      } else if (data) {
        const fetchedVideos = data.map((video): any => ({
          id: video.id,
          userName: '@user_' + String(video.user_id || 'user').slice(0, 8),
          userCountry: 'GLOBAL',
          userAvatar: '🎤',
          songTitle: video.title || 'Untitled',
          category: (video.category || 'VOCAL') as 'VOCAL' | 'DANCE' | 'RAP',
          type: 'STAGE' as const,
          likes: video.vote_count || 0,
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

    const stored = JSON.parse(localStorage.getItem('videos') || '[]');
    setLocalVideos(stored);
  }, []);

  const allVideos = [...localVideos, ...dbVideos, ...ALL_VIDEOS];

  const filtered =
    activeCategory === 'ALL'
      ? allVideos
      : allVideos.filter((v) => v.category === activeCategory);

  // LIVE GLOBAL 카드 포함한 전체 슬라이드 수
  const totalSlides = filtered.length + 1;

  const goNext = () => {
    if (currentIndex < totalSlides - 1 && !isScrolling.current) {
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

  // 슬라이드 배열 생성 (LIVE GLOBAL 카드를 5번 위치에 삽입)
  const slides = [
    ...filtered
      .slice(0, LIVE_GLOBAL_INDEX)
      .map((v, i) => ({ type: 'video' as const, video: v, index: i })),
    { type: 'live' as const, index: LIVE_GLOBAL_INDEX },
    ...filtered.slice(LIVE_GLOBAL_INDEX).map((v, i) => ({
      type: 'video' as const,
      video: v,
      index: LIVE_GLOBAL_INDEX + 1 + i,
    })),
  ];

  return (
    <div className="home-wrap">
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
            key={slide.type === 'video' ? slide.video.id : 'live-global'}
            className="feed-slide"
            style={{
              transform: `translateY(${(index - currentIndex) * 100}%)`,
              transition:
                'transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          >
            {slide.type === 'live' ? (
              <LiveGlobalCard />
            ) : (
              <VideoCard
                video={slide.video}
                isActive={index === currentIndex}
                onSongClick={() => setShowSongModal(true)}
                onUIToggle={(hidden) => setUiHidden(hidden)}
              />
            )}
          </div>
        ))}

        {!uiHidden && (
          <div className="page-indicator">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`indicator-dot ${
                  i === currentIndex ? 'active' : ''
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <SongModal
        isOpen={showSongModal}
        onClose={() => setShowSongModal(false)}
        onSelect={(song) => {
          console.log('선택된 곡:', song);
          setShowSongModal(false);
        }}
      />
    </div>
  );
}

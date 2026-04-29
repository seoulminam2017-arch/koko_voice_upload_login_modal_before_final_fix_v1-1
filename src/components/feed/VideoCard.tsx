import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CommentSheet from '../CommentSheet';
import ShareSheet from '../ShareSheet';
import { useI18n } from '../../lib/i18n';
import { supabase } from '../../lib/supabase';
import DeleteVideoButton from './DeleteVideoButton';

interface Props {
  video: {
    id: string;
    userName: string;
    userCountry: string;
    userAvatar: string;
    songTitle: string;
    category: 'VOCAL' | 'DANCE' | 'RAP';
    type: 'STAGE' | 'PRACTICE';
    likes: number;
    comments: number;
    contractProgress: number;
    isKokoPick: boolean;
    isMV: boolean;
    videoUrl?: string;
  };
  isActive: boolean;
  onSongClick?: () => void;
  onUIToggle?: (hidden: boolean) => void;
}

export default function VideoCard({ video, onSongClick, onUIToggle }: Props) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(video.likes);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [uiHidden, setUiHidden] = useState(false);
  const [muted, setMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [showManagerModal, setShowManagerModal] = useState(false);
  const [showManagerStep2, setShowManagerStep2] = useState(false);
  const [showManagerStep3, setShowManagerStep3] = useState(false);
  const [showRankingModal, setShowRankingModal] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const isPlayingRef = useRef(false);
  const touchStartY = useRef(0);
  const touchStartTime = useRef(0);
  const lastToggleTime = useRef(0);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) {
          videoElement.pause();
          videoElement.currentTime = 0;
          setIsPlaying(false);
          isPlayingRef.current = false;
        } else {
          videoElement.play().catch(() => {});
          setIsPlaying(true);
          isPlayingRef.current = true;
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(videoElement);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const checkVoteStatus = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLiked(false);
        return;
      }

      const { data } = await supabase
        .from('votes')
        .select('id')
        .eq('user_id', user.id)
        .eq('video_id', video.id)
        .maybeSingle();

      setLiked(!!data);
    };

    const fetchVoteCount = async () => {
      const { data } = await supabase
        .from('videos')
        .select('vote_count')
        .eq('id', video.id)
        .maybeSingle();

      if (data) {
        setLikes(data.vote_count);
      }
    };

    checkVoteStatus();
    fetchVoteCount();
  }, [video.id]);

  const handleLike = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (!video.id || !video.id.includes('-')) {
      return;
    }

    if (liked) {
      setLiked(false);
      setLikes((prev) => prev - 1);

      await supabase
        .from('votes')
        .delete()
        .eq('user_id', user.id)
        .eq('video_id', video.id);

      await supabase
        .from('videos')
        .update({ vote_count: Math.max(0, likes - 1) })
        .eq('id', video.id);
    } else {
      setLiked(true);
      setLikes((prev) => prev + 1);

      await supabase
        .from('votes')
        .insert({ user_id: user.id, video_id: video.id });

      await supabase
        .from('videos')
        .update({ vote_count: likes + 1 })
        .eq('id', video.id);
    }
  };

  const togglePlayPause = () => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isPlayingRef.current) {
      videoElement.pause();
      setIsPlaying(false);
      isPlayingRef.current = false;
    } else {
      videoElement.play().catch(() => {});
      setIsPlaying(true);
      isPlayingRef.current = true;
    }

    setShowPlayIcon(true);
    setTimeout(() => setShowPlayIcon(false), 1000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaY = Math.abs(e.changedTouches[0].clientY - touchStartY.current);
    const deltaTime = Date.now() - touchStartTime.current;

    if (deltaY > 10) return;
    if (deltaTime > 500) return;
    if (
      showComments ||
      showShare ||
      showChallengeModal ||
      showManagerModal ||
      showManagerStep2 ||
      showManagerStep3
    )
      return;

    e.preventDefault();
    lastToggleTime.current = Date.now();

    const next = !uiHidden;
    setUiHidden(next);
    onUIToggle?.(next);
  };

  const handleClick = () => {
    if (Date.now() - lastToggleTime.current < 500) return;
    if (
      showComments ||
      showShare ||
      showChallengeModal ||
      showManagerModal ||
      showManagerStep2 ||
      showManagerStep3
    )
      return;

    const next = !uiHidden;
    setUiHidden(next);
    onUIToggle?.(next);
  };

  const formatNum = (n: number) =>
    n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);

  const bgColors: Record<string, string> = {
    VOCAL: 'linear-gradient(160deg, #08081a 0%, #10082a 60%, #080810 100%)',
    DANCE: 'linear-gradient(160deg, #08081a 0%, #081828 60%, #080810 100%)',
    RAP: 'linear-gradient(160deg, #08081a 0%, #280808 60%, #080810 100%)',
  };

  const handleChallengeClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    setShowChallengeModal(true);
  };

  const handleRecordWithKoko = () => {
    setShowChallengeModal(false);
    navigate('/mr');
  };

  const handleUploadFromGallery = () => {
    setShowChallengeModal(false);
    navigate('/upload');
  };

  return (
    <div
      className="video-card"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {false && video.id.includes('-') && (
        <DeleteVideoButton
          videoId={video.id}
          onDeleted={() => window.location.reload()}
        />
      )}

      {video.videoUrl ? (
        <>
          <video
            ref={videoRef}
            className="video-bg"
            src={video.videoUrl}
            autoPlay
            loop
            muted={muted}
            playsInline
            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              setMuted(!muted);
            }}
            onTouchEnd={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              top: '80px',
              right: '15px',
              zIndex: 100,
              background: 'rgba(0,0,0,0.6)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              fontSize: '18px',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            {muted ? '🔇' : '🔊'}
          </button>

          {showPlayIcon && (
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 90,
                background: 'rgba(0,0,0,0.7)',
                borderRadius: '50%',
                width: '80px',
                height: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                color: 'white',
                pointerEvents: 'none',
              }}
            >
              {isPlaying ? '⏸' : '▶'}
            </div>
          )}
        </>
      ) : (
        <div
          className="video-bg"
          style={{ background: bgColors[video.category] }}
        />
      )}

      {false && !uiHidden && (
        <div className="center-emblem">
          <div className="audition-circle">
            <span className="audition-circle-text">
              GLOBAL
              <br />
              K-POP
              <br />
              AUDITION
            </span>
          </div>
          {video.isMV && <div className="official-mv-tag">🎬 OFFICIAL MV</div>}
          {video.isMV && (
            <div
              className="official-mv-tag audition-song-tag"
              onClick={(e) => {
                e.stopPropagation();
                onSongClick?.();
              }}
              onTouchEnd={(e) => e.stopPropagation()}
            >
              🎵 AUDITION SONG
            </div>
          )}
        </div>
      )}

      {!uiHidden && (
        <div className="video-actions">
          <button
            className="action-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleLike();
            }}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            <Heart
              size={28}
              fill={liked ? '#ff2d55' : 'none'}
              color={liked ? '#ff2d55' : '#e8e8f0'}
            />
            <span>{formatNum(likes)}</span>
          </button>

          <button
            className="action-btn"
            onClick={(e) => {
              e.stopPropagation();
              setShowComments(true);
            }}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            <MessageCircle size={28} color="#e8e8f0" />
            <span>{formatNum(video.comments)}</span>
          </button>

          <button
            className="action-btn"
            onClick={(e) => {
              e.stopPropagation();
              setShowShare(true);
            }}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            <Share2 size={28} />
            <span>{t('common.share')}</span>
          </button>
        </div>
      )}

      {!uiHidden && (
        <div
          style={{
            position: 'absolute',
            bottom: '110px',
            left: '16px',
            zIndex: 150,
            color: 'white',
            maxWidth: '70%',
          }}
        >
          <div
            style={{
              color: '#fff',
              marginBottom: '6px',
              lineHeight: '1.2',
              textShadow: '0 1px 4px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ fontSize: '18px', fontWeight: 800 }}>
              GLOBAL MUSIC AUDITION
            </div>

            <div style={{ fontSize: '13px', opacity: 0.9 }}>
              Start with K-POP
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowRankingModal(true);
              }}
              onTouchEnd={(e) => e.stopPropagation()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                marginTop: '8px',
                padding: '5px 12px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.18)',
                background: 'rgba(0,0,0,0.28)',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 700,
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
                cursor: 'pointer',
              }}
            >
              🌍 GLOBAL RANKING
            </button>
          </div>

          <div
            style={{
              color: '#ffffff',
              fontSize: '18px',
              fontWeight: 700,
              marginBottom: '4px',
              textShadow: '0 2px 6px rgba(0,0,0,0.6)',
            }}
          >
            🎵 {video.songTitle}
          </div>

          <div
            style={{
              color: '#ffcc00',
              fontSize: '13px',
              fontWeight: 700,
              marginBottom: '10px',
              textShadow: '0 2px 6px rgba(0,0,0,0.6)',
            }}
          >
            🔥 1.2K joined
          </div>

          <div
            style={{
              fontSize: '14px',
              fontWeight: 700,
              marginBottom: '14px',
              color: '#ffffff',
              textShadow: '0 2px 6px rgba(0,0,0,0.6)',
            }}
          >
            {video.userName}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginBottom: '8px',
              marginRight: '10px',
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowManagerModal(true);
              }}
              onTouchEnd={(e) => e.stopPropagation()}
              style={{
                background: 'rgba(255, 45, 85, 0.25)',
                color: '#ffffff',
                border: '1px solid rgba(255, 45, 85, 0.5)',
                borderRadius: '999px',
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: 600,
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                cursor: 'pointer',
              }}
            >
              My Manager
            </button>
          </div>

          <button
            onClick={handleChallengeClick}
            onTouchEnd={(e) => e.stopPropagation()}
            style={{
              background: '#ff2d55',
              color: '#ffffff',
              border: 'none',
              borderRadius: '999px',
              padding: '12px 22px',
              fontSize: '15px',
              fontWeight: 700,
              boxShadow: '0 4px 20px rgba(255, 45, 85, 0.35)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            🎤 Challenge This Song
          </button>
        </div>
      )}

      <CommentSheet
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        totalCount={formatNum(video.comments)}
        onVote={() => {
          setLiked(true);
          setLikes((prev) => prev + 1);
          setShowComments(false);
        }}
      />

      <ShareSheet
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        userName={video.userName}
        songTitle={video.songTitle}
        likes={formatNum(video.likes)}
        progress={video.contractProgress}
      />

      {showChallengeModal && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setShowChallengeModal(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9998,
            padding: '24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '340px',
              borderRadius: '28px',
              background: 'rgba(28, 28, 38, 0.92)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.35)',
              padding: '22px 18px 18px',
              color: '#fff',
            }}
          >
            <div
              onClick={() => setShowChallengeModal(false)}
              onTouchEnd={(e) => {
                e.stopPropagation();
                setShowChallengeModal(false);
              }}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '14px',
                opacity: 0.9,
              }}
            >
              ✕
            </div>

            <div
              style={{
                textAlign: 'center',
                fontSize: '28px',
                fontWeight: 800,
                marginBottom: '18px',
              }}
            >
              Choose your way
            </div>

            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.08)',
                marginBottom: '16px',
              }}
            />

            <button
              onClick={handleRecordWithKoko}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '18px 16px',
                marginBottom: '12px',
                borderRadius: '20px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: '34px', lineHeight: 1 }}>🎤</span>
              <span style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>
                  Record with KOKO
                </div>
                <div style={{ fontSize: '13px', opacity: 0.75 }}>
                  Sing and record now
                </div>
              </span>
            </button>

            <button
              onClick={handleUploadFromGallery}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '18px 16px',
                marginBottom: '16px',
                borderRadius: '20px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: '34px', lineHeight: 1 }}>📁</span>
              <span style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>
                  Upload from Gallery
                </div>
                <div style={{ fontSize: '13px', opacity: 0.75 }}>
                  Select a saved video
                </div>
              </span>
            </button>

            <button
              onClick={() => setShowChallengeModal(false)}
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '18px',
                border: 'none',
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {showManagerModal && (
        <div
          onClick={() => setShowManagerModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '340px',
              borderRadius: '28px',
              background: 'rgba(28, 28, 38, 0.95)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              padding: '24px 18px',
              color: '#fff',
              textAlign: 'center',
            }}
          >
            <div
              onClick={() => setShowManagerModal(false)}
              onTouchEnd={(e) => {
                e.stopPropagation();
                setShowManagerModal(false);
              }}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '14px',
                opacity: 0.9,
              }}
            >
              ✕
            </div>

            <div
              style={{
                fontSize: '26px',
                fontWeight: 800,
                marginBottom: '10px',
              }}
            >
              My Manager
            </div>

            <div
              style={{ fontSize: '14px', opacity: 0.8, marginBottom: '20px' }}
            >
              Sing → Upload → Earn
            </div>

            <div
              style={{
                fontSize: '16px',
                fontWeight: 700,
                marginBottom: '20px',
              }}
            >
              You sing. I grow your audience.
            </div>

            <button
              onClick={() => {
                setShowManagerModal(false);
                setShowManagerStep2(true);
              }}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '20px',
                border: 'none',
                background: '#ff2d55',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Start
            </button>
          </div>
        </div>
      )}
      {showManagerStep2 && (
        <div
          onClick={() => setShowManagerStep2(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '340px',
              borderRadius: '28px',
              background: 'rgba(28, 28, 38, 0.95)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              padding: '24px 18px',
              color: '#fff',
              textAlign: 'center',
            }}
          >
            {/* ✅ X 버튼 */}
            <div
              onClick={() => setShowManagerStep2(false)}
              onTouchEnd={(e) => {
                e.stopPropagation();
                setShowManagerStep2(false);
              }}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '14px',
                opacity: 0.9,
              }}
            >
              ✕
            </div>

            <div
              style={{
                fontSize: '24px',
                fontWeight: 800,
                marginBottom: '16px',
              }}
            >
              Your AI Manager
            </div>

            <div
              style={{
                fontSize: '16px',
                lineHeight: 1.7,
                marginBottom: '24px',
                opacity: 0.95,
              }}
            >
              <div>I know what works for you</div>
              <div>I choose the right track for you</div>
              <div>I help your video reach more people</div>
            </div>

            <button
              onClick={() => {
                setShowManagerStep2(false);
                setShowManagerStep3(true);
              }}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '20px',
                border: 'none',
                background: '#ff2d55',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Continue
            </button>
          </div>
        </div>
      )}
      {showManagerStep3 && (
        <div
          onClick={() => setShowManagerStep3(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '340px',
              borderRadius: '28px',
              background: 'rgba(28, 28, 38, 0.95)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              padding: '24px 18px',
              color: '#fff',
              textAlign: 'center',
            }}
          >
            <div
              onClick={() => setShowManagerStep3(false)}
              onTouchEnd={(e) => {
                e.stopPropagation();
                setShowManagerStep3(false);
              }}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '14px',
                opacity: 0.9,
              }}
            >
              ✕
            </div>

            <div
              style={{
                fontSize: '24px',
                fontWeight: 800,
                marginBottom: '12px',
              }}
            >
              Let’s start
            </div>

            <div
              style={{
                fontSize: '13px',
                opacity: 0.7,
                marginBottom: '10px',
              }}
            >
              Your manager picked this track for you
            </div>

            <div
              style={{
                fontSize: '14px',
                opacity: 0.85,
                marginBottom: '18px',
              }}
            >
              Top Track · Trending Now
            </div>

            <div
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px',
                padding: '16px',
                marginBottom: '22px',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  marginBottom: '8px',
                }}
              >
                🎵 KOKO Official Track 01
              </div>
              <div style={{ fontSize: '13px', opacity: 0.8 }}>
                🔥 1.2K joined
              </div>
            </div>

            <button
              onClick={() => {
                setShowManagerStep3(false);
                navigate('/mr');
              }}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '20px',
                border: 'none',
                background: '#ff2d55',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Start Recording
            </button>
          </div>
        </div>
      )}
      {showRankingModal && (
        <div
          onClick={() => setShowRankingModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.72)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '420px',
              maxHeight: '92vh',
              overflowY: 'auto',
              borderRadius: '28px',
              background:
                'linear-gradient(180deg, rgba(7,7,12,0.98) 0%, rgba(16,12,22,0.98) 100%)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
              color: '#fff',
              padding: '20px 16px 18px',
            }}
          >
            <button
              onClick={() => setShowRankingModal(false)}
              onTouchEnd={(e) => {
                e.stopPropagation();
                setShowRankingModal(false);
              }}
              style={{
                position: 'absolute',
                top: '64px',
                right: '16px',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(0,0,0,0.6)',
                color: '#ffffff',
                fontSize: '22px',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10000,
                cursor: 'pointer',
              }}
            >
              ✕
            </button>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255,45,85,0.16)',
                border: '1px solid rgba(255,45,85,0.32)',
                borderRadius: '999px',
                padding: '6px 10px',
                fontSize: '12px',
                fontWeight: 700,
                marginBottom: '14px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#ff2d55',
                  display: 'inline-block',
                }}
              />
              LIVE · Updated every 10 min
            </div>

            <div style={{ marginBottom: '18px' }}>
              <div
                style={{
                  fontSize: '34px',
                  fontWeight: 900,
                  lineHeight: 1,
                  marginBottom: '8px',
                  letterSpacing: '-0.02em',
                }}
              >
                GLOBAL <span style={{ color: '#ff2d55' }}>RANKING</span>
              </div>

              <div
                style={{
                  fontSize: '13px',
                  opacity: 0.74,
                  marginBottom: '12px',
                }}
              >
                COUNTRIES COMPETE. STARS ARE BORN.
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '92px',
                  padding: '8px 12px',
                  borderRadius: '18px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: '12px',
                  fontWeight: 700,
                  textAlign: 'center',
                }}
              >
                SEASON 1
                <br />
                DAY 7
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.1fr 1fr',
                gap: '10px',
                alignItems: 'end',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  borderRadius: '22px',
                  padding: '16px 10px',
                  minHeight: '188px',
                  background:
                    'linear-gradient(180deg, rgba(100,170,255,0.12) 0%, rgba(255,255,255,0.02) 100%)',
                  border: '1px solid rgba(180,220,255,0.24)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '26px', marginBottom: '6px' }}>🥈</div>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>BRAZIL</div>
                <div style={{ fontSize: '24px', margin: '8px 0 6px' }}>🇧🇷</div>
                <div style={{ fontSize: '24px', fontWeight: 900 }}>1.21M</div>
                <div
                  style={{ fontSize: '11px', opacity: 0.72, marginTop: '4px' }}
                >
                  TOTAL VOTES
                </div>
                <div
                  style={{ fontSize: '12px', marginTop: '12px', opacity: 0.9 }}
                >
                  LUNA · #1
                </div>
              </div>

              <div
                style={{
                  borderRadius: '22px',
                  padding: '18px 10px',
                  minHeight: '214px',
                  background:
                    'linear-gradient(180deg, rgba(255,215,90,0.18) 0%, rgba(255,255,255,0.03) 100%)',
                  border: '1px solid rgba(255,215,90,0.34)',
                  textAlign: 'center',
                  boxShadow: '0 0 30px rgba(255,200,60,0.18)',
                }}
              >
                <div style={{ fontSize: '30px', marginBottom: '6px' }}>🥇</div>
                <div style={{ fontSize: '17px', fontWeight: 900 }}>USA</div>
                <div style={{ fontSize: '28px', margin: '8px 0 6px' }}>🇺🇸</div>
                <div
                  style={{
                    fontSize: '28px',
                    fontWeight: 900,
                    color: '#ffd54a',
                  }}
                >
                  1.24M
                </div>
                <div
                  style={{ fontSize: '11px', opacity: 0.72, marginTop: '4px' }}
                >
                  TOTAL VOTES
                </div>
                <div
                  style={{ fontSize: '12px', marginTop: '12px', opacity: 0.92 }}
                >
                  JAKE · #1
                </div>
              </div>

              <div
                style={{
                  borderRadius: '22px',
                  padding: '16px 10px',
                  minHeight: '188px',
                  background:
                    'linear-gradient(180deg, rgba(255,140,80,0.14) 0%, rgba(255,255,255,0.02) 100%)',
                  border: '1px solid rgba(255,170,120,0.24)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '26px', marginBottom: '6px' }}>🥉</div>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>JAPAN</div>
                <div style={{ fontSize: '24px', margin: '8px 0 6px' }}>🇯🇵</div>
                <div
                  style={{
                    fontSize: '24px',
                    fontWeight: 900,
                    color: '#ffb26a',
                  }}
                >
                  980K
                </div>
                <div
                  style={{ fontSize: '11px', opacity: 0.72, marginTop: '4px' }}
                >
                  TOTAL VOTES
                </div>
                <div
                  style={{ fontSize: '12px', marginTop: '12px', opacity: 0.9 }}
                >
                  RINA · #1
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '10px',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  borderRadius: '18px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  padding: '14px 10px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '22px', marginBottom: '6px' }}>🌍</div>
                <div style={{ fontSize: '22px', fontWeight: 900 }}>2.4M</div>
                <div style={{ fontSize: '11px', opacity: 0.72 }}>
                  TOTAL VOTES
                </div>
              </div>

              <div
                style={{
                  borderRadius: '18px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  padding: '14px 10px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '22px', marginBottom: '6px' }}>🎤</div>
                <div style={{ fontSize: '22px', fontWeight: 900 }}>120K</div>
                <div style={{ fontSize: '11px', opacity: 0.72 }}>
                  PARTICIPANTS
                </div>
              </div>

              <div
                style={{
                  borderRadius: '18px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  padding: '14px 10px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '22px', marginBottom: '6px' }}>🏳️</div>
                <div style={{ fontSize: '22px', fontWeight: 900 }}>38</div>
                <div style={{ fontSize: '11px', opacity: 0.72 }}>COUNTRIES</div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <div style={{ fontSize: '22px', fontWeight: 900 }}>
                <span style={{ color: '#ff2d55' }}>ALL</span> COUNTRIES
              </div>
              <div style={{ fontSize: '12px', opacity: 0.7 }}>VIEW ALL</div>
            </div>

            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              {[
                {
                  rank: 4,
                  flag: '🇰🇷',
                  country: 'KOREA',
                  rep: 'MINJI',
                  votes: '870K',
                },
                {
                  rank: 5,
                  flag: '🇹🇭',
                  country: 'THAILAND',
                  rep: 'BAM',
                  votes: '765K',
                },
                {
                  rank: 6,
                  flag: '🇮🇩',
                  country: 'INDONESIA',
                  rep: 'ARYA',
                  votes: '620K',
                },
                {
                  rank: 7,
                  flag: '🇲🇽',
                  country: 'MEXICO',
                  rep: 'SOFIA',
                  votes: '590K',
                },
                {
                  rank: 8,
                  flag: '🇵🇭',
                  country: 'PHILIPPINES',
                  rep: 'ALTHEA',
                  votes: '545K',
                },
              ].map((item) => (
                <div
                  key={item.rank}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    borderRadius: '18px',
                    padding: '14px 12px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <div
                      style={{
                        width: '24px',
                        fontSize: '18px',
                        fontWeight: 800,
                      }}
                    >
                      {item.rank}
                    </div>
                    <div style={{ fontSize: '24px' }}>{item.flag}</div>
                    <div>
                      <div style={{ fontSize: '18px', fontWeight: 800 }}>
                        {item.country}
                      </div>
                      <div style={{ fontSize: '12px', opacity: 0.72 }}>
                        #1 {item.rep}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: 900 }}>
                      {item.votes}
                    </div>
                    <div style={{ fontSize: '11px', opacity: 0.7 }}>VOTES</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowRankingModal(false);
                setShowChallengeModal(true);
              }}
              onTouchEnd={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                marginTop: '18px',
                padding: '16px',
                borderRadius: '20px',
                border: 'none',
                background: 'linear-gradient(90deg, #ff2d55 0%, #ff4d6d 100%)',
                color: '#fff',
                fontSize: '18px',
                fontWeight: 800,
                boxShadow: '0 8px 28px rgba(255,45,85,0.3)',
                cursor: 'pointer',
              }}
            >
              🏆 JOIN YOUR COUNTRY
            </button>
          </div>
        </div>
      )}

      {showLoginModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
          onClick={() => setShowLoginModal(false)}
        >
          <div
            style={{
              background: '#1a1a2e',
              padding: '32px',
              borderRadius: '16px',
              maxWidth: '320px',
              width: '90%',
              textAlign: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: '24px', marginBottom: '16px' }}>❤️</div>
            <div
              style={{
                fontSize: '18px',
                fontWeight: 600,
                marginBottom: '12px',
                color: '#fff',
              }}
            >
              Login Required
            </div>
            <div
              style={{ fontSize: '14px', color: '#aaa', marginBottom: '24px' }}
            >
              Please log in to like videos
            </div>
            <button
              onClick={() => setShowLoginModal(false)}
              style={{
                width: '100%',
                padding: '12px',
                background: '#ff2d55',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

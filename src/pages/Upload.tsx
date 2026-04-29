import '../styles/feed.css';
import { useState, useRef, useEffect } from 'react';
import { useI18n } from '../lib/i18n';
import { supabase } from '../lib/supabase';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import SubmitLoginModal from '../components/SubmitLoginModal';

type Mode = 'stage' | 'behind';
type ContentType = 'video' | 'photo';

interface Props {
  onBack: () => void;
  selectedSong?: string;
  onChangeSong?: () => void;
}

export default function Upload({
  onBack,
  selectedSong = 'Attention',
  onChangeSong,
}: Props) {
  const { t } = useI18n();

  const [mode, setMode] = useState<Mode>('stage');
  const [contentType, setContentType] = useState<ContentType>('video');

  const [hasVideo, setHasVideo] = useState(false);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [thumbFailed, setThumbFailed] = useState(false);

  const [hasPhoto, setHasPhoto] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);

  const [hasAudio, setHasAudio] = useState(false);
  const [audioFile, setAudioFile] = useState<File | null>(null);

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadPct, setUploadPct] = useState(0);
  const [success, setSuccess] = useState(false);
  const [compressing, setCompressing] = useState(false);
  const [fileSizeWarning, setFileSizeWarning] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);

  const isStage = mode === 'stage';
  const isVideoMode = contentType === 'video';
  const isPhotoMode = contentType === 'photo';

  const isReady = isVideoMode
    ? hasVideo && title.trim().length > 0
    : hasPhoto && hasAudio && title.trim().length > 0;

  const resetVideoState = () => {
    setHasVideo(false);
    setVideoFile(null);
    setThumbnailUrl(null);
    setThumbFailed(false);
    setCompressing(false);
    setFileSizeWarning(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetPhotoAudioState = () => {
    setHasPhoto(false);
    setPhotoFile(null);
    setHasAudio(false);
    setAudioFile(null);

    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhotoPreviewUrl(null);

    if (photoInputRef.current) {
      photoInputRef.current.value = '';
    }

    if (audioInputRef.current) {
      audioInputRef.current.value = '';
    }
  };

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  useEffect(() => {
    if (contentType === 'video') {
      resetPhotoAudioState();
    } else {
      resetVideoState();
    }
    // title/message는 사용자가 입력한 내용을 유지해도 되므로 초기화하지 않음
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentType]);

  const compressVideo = async (
    file: File,
    onProgress?: (p: number) => void
  ): Promise<File> => {
    if (file.size < 45 * 1024 * 1024) {
      return file;
    }

    const ffmpeg = new FFmpeg();
    await ffmpeg.load({
      coreURL: await toBlobURL(
        'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm/ffmpeg-core.js',
        'text/javascript'
      ),
      wasmURL: await toBlobURL(
        'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm/ffmpeg-core.wasm',
        'application/wasm'
      ),
    });

    ffmpeg.on('progress', ({ progress }) => {
      onProgress?.(Math.round(progress * 100));
    });

    await ffmpeg.writeFile('input.mp4', await fetchFile(file));
    await ffmpeg.exec([
      '-i',
      'input.mp4',
      '-vf',
      'scale=480:-2',
      '-c:v',
      'libx264',
      '-c:a',
      'aac',
      '-b:v',
      '800k',
      '-b:a',
      '128k',
      '-preset',
      'fast',
      'output.mp4',
    ]);

    const data = (await ffmpeg.readFile('output.mp4')) as Uint8Array;
    const uint8Array = new Uint8Array(data);
    const blob = new Blob([uint8Array], { type: 'video/mp4' });
    return new File([blob], 'compressed.mp4', { type: 'video/mp4' });
  };

  const generateThumbnail = (file: File) => {
    setThumbFailed(false);
    setThumbnailUrl(null);

    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.src = url;
    video.currentTime = 1;
    video.muted = true;
    video.playsInline = true;
    video.crossOrigin = 'anonymous';

    const timeout = setTimeout(() => {
      setThumbFailed(true);
      URL.revokeObjectURL(url);
    }, 3000);

    video.addEventListener('seeked', () => {
      clearTimeout(timeout);
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 360;
        canvas.height = video.videoHeight || 640;
        const ctx = canvas.getContext('2d');

        if (ctx && video.videoWidth > 0) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const thumb = canvas.toDataURL('image/jpeg', 0.8);

          const imageData = ctx.getImageData(0, 0, 10, 10);
          const isEmpty = imageData.data.every((v, i) =>
            i % 4 === 3 ? true : v === 0
          );

          if (isEmpty) {
            setThumbFailed(true);
          } else {
            setThumbnailUrl(thumb);
          }
        } else {
          setThumbFailed(true);
        }
      } catch {
        setThumbFailed(true);
      }
      URL.revokeObjectURL(url);
    });

    video.addEventListener('error', () => {
      clearTimeout(timeout);
      setThumbFailed(true);
      URL.revokeObjectURL(url);
    });

    video.load();
  };

  const handleVideoSelect = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoSelect = () => {
    photoInputRef.current?.click();
  };

  const handleAudioSelect = () => {
    audioInputRef.current?.click();
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileSizeMB = file.size / (1024 * 1024);

    if (fileSizeMB > 200) {
      alert('영상이 너무 큽니다. 200MB 이하 영상을 선택해주세요');
      return;
    }

    if (fileSizeMB > 45) {
      setFileSizeWarning(true);
    } else {
      setFileSizeWarning(false);
    }

    setVideoFile(file);
    setHasVideo(true);
    generateThumbnail(file);
  };

  const handlePhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileSizeMB = file.size / (1024 * 1024);

    if (fileSizeMB > 10) {
      alert('사진이 너무 큽니다. 10MB 이하 이미지를 선택해주세요');
      return;
    }

    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 선택해주세요');
      return;
    }

    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }

    const preview = URL.createObjectURL(file);
    setPhotoFile(file);
    setPhotoPreviewUrl(preview);
    setHasPhoto(true);
  };

  const handleAudioFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileSizeMB = file.size / (1024 * 1024);
    const validType =
      file.type.startsWith('audio/') ||
      file.name.toLowerCase().endsWith('.mp3') ||
      file.name.toLowerCase().endsWith('.wav') ||
      file.name.toLowerCase().endsWith('.m4a');

    if (!validType) {
      alert('MP3, WAV, M4A 오디오 파일만 선택해주세요');
      return;
    }

    if (fileSizeMB > 20) {
      alert('오디오 파일이 너무 큽니다. 20MB 이하 파일을 선택해주세요');
      return;
    }

    setAudioFile(file);
    setHasAudio(true);
  };

  const handleUpload = async () => {
    if (!isReady) return;

    if (isPhotoMode) {
      if (!photoFile || !audioFile) return;

      try {
        setUploading(true);
        setUploadPct(0);

        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          setShowLoginModal(true);
          setUploading(false);
          return;
        }

        // 이미지 업로드
        const photoPath = `${user.id}/photo_${Date.now()}.jpg`;

        const { error: photoError } = await supabase.storage
          .from('videos')
          .upload(photoPath, photoFile);

        if (photoError) {
          alert('이미지 업로드 실패');
          setUploading(false);
          return;
        }

        // 오디오 업로드
        const audioPath = `${user.id}/audio_${Date.now()}.mp3`;

        const { error: audioError } = await supabase.storage
          .from('videos')
          .upload(audioPath, audioFile);

        if (audioError) {
          alert('오디오 업로드 실패');
          setUploading(false);
          return;
        }

        // URL 생성
        const photoUrl = supabase.storage.from('videos').getPublicUrl(photoPath)
          .data.publicUrl;

        const audioUrl = supabase.storage.from('videos').getPublicUrl(audioPath)
          .data.publicUrl;

        // DB 저장
        const { error: insertError } = await supabase.from('videos').insert({
          user_id: user.id,
          title: title.trim(),
          video_url: photoUrl,
          thumbnail_url: photoUrl,
          audio_url: audioUrl,
          category: 'PHOTO_AUDIO',
        });

        if (insertError) {
          alert('DB 저장 실패');
          setUploading(false);
          return;
        }

        setUploadPct(100);

        setTimeout(() => {
          setUploading(false);
          setSuccess(true);

          setTimeout(() => {
            onBack();
          }, 1200);
        }, 500);
      } catch (err) {
        alert('오류 발생');
        setUploading(false);
      }

      return;
    }

    if (!videoFile) return;

    try {
      setUploading(true);
      setUploadPct(0);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        alert('로그인이 필요합니다');
        setUploading(false);
        return;
      }

      let fileToUpload = videoFile;
      const fileSizeMB = videoFile.size / (1024 * 1024);

      if (fileSizeMB > 45) {
        setCompressing(true);
        try {
          fileToUpload = await compressVideo(videoFile, (p) => {
            setUploadPct(Math.round(p * 0.5));
          });
        } catch (error) {
          console.error('Compression failed, using original file', error);
          fileToUpload = videoFile;
        }
        setCompressing(false);
      }

      const fileExt = fileToUpload.name.split('.').pop();
      const filePath = `${user.id}/${Date.now()}.${fileExt}`;

      let progressInterval: ReturnType<typeof setInterval> | null = null;
      let currentProgress = 0;

      progressInterval = setInterval(() => {
        if (currentProgress < 90) {
          currentProgress += Math.random() * 10 + 5;
          setUploadPct(Math.min(Math.round(currentProgress), 90));
        }
      }, 300);

      const { error: uploadError } = await supabase.storage
        .from('videos')
        .upload(filePath, fileToUpload, {
          cacheControl: '3600',
          upsert: false,
        });

      if (progressInterval) {
        clearInterval(progressInterval);
      }

      setUploadPct(95);

      if (uploadError) {
        alert(`업로드 실패: ${uploadError.message}`);
        setUploading(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from('videos')
        .getPublicUrl(filePath);

      const videoUrl = publicUrlData.publicUrl;

      const { error: insertError } = await supabase.from('videos').insert({
        user_id: user.id,
        title: title.trim(),
        video_url: videoUrl,
        thumbnail_url: thumbnailUrl || null,
        category: isStage ? 'VOCAL' : 'ALL',
      });

      if (insertError) {
        alert(`데이터 저장 실패: ${insertError.message}`);
        setUploading(false);
        return;
      }

      setUploadPct(100);

      setTimeout(() => {
        setUploading(false);
        setSuccess(true);

        setTimeout(() => {
          onBack();
        }, 1200);
      }, 600);
    } catch (err: any) {
      alert(`오류 발생: ${err.message || '알 수 없는 오류'}`);
      setUploading(false);
    }
  };

  const handleReset = () => {
    setSuccess(false);
    setUploading(false);
    setUploadPct(0);

    resetVideoState();
    resetPhotoAudioState();

    setTitle('');
    setMessage('');
    setMode('stage');
    setContentType('video');

    onBack();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const ThumbDisplay = () => {
    if (thumbnailUrl) {
      return <img src={thumbnailUrl} alt="썸네일" className="up-thumb-img" />;
    }

    if (thumbFailed) {
      return (
        <div className="up-thumb-fallback">
          <div className="up-thumb-fallback-icon">{isStage ? '🎤' : '🎬'}</div>
          <div className="up-thumb-fallback-text">
            {videoFile?.name?.split('.').pop()?.toUpperCase() || 'VIDEO'}
          </div>
          <div className="up-thumb-fallback-sub">✅ 영상이 선택됐습니다</div>
          <div className="up-thumb-fallback-warn">
            ⚠️ 카카오톡 영상은 갤러리 저장 후 업로드
          </div>
        </div>
      );
    }

    return (
      <div className="up-thumb-loading">
        <div className="up-thumb-spinner">⏳</div>
        <div className="up-thumb-loading-text">썸네일 생성 중...</div>
      </div>
    );
  };

  return (
    <div className="upload-screen">
      <div className="upload-header">
        <button className="header-back" onClick={onBack}>
          ←
        </button>
        <div className="header-title">UPLOAD</div>
        <div className="header-step">STEP 2/2</div>
      </div>

      <div className="selected-song-bar">
        <div className="song-bar-cover">🎤</div>
        <div className="song-bar-info">
          <div className="song-bar-label">🎵 SELECTED SONG</div>
          <div className="song-bar-title">{selectedSong}</div>
        </div>
        <div className="song-bar-change" onClick={onChangeSong}>
          {t('upload.change')}
        </div>
      </div>

      <div className="mode-section">
        <div className="mode-label">UPLOAD TYPE</div>
        <div className="mode-cards">
          <div
            className={`mode-card stage ${isStage ? 'active' : ''}`}
            onClick={() => setMode('stage')}
          >
            <div className="mode-icon">🌍</div>
            <div className="mode-name">STAGE</div>
            <div className="mode-desc">{t('upload.stageDesc')}</div>
            <div className="mode-badge badge-stage">AUDITION</div>
          </div>

          <div
            className={`mode-card behind ${!isStage ? 'active' : ''}`}
            onClick={() => setMode('behind')}
          >
            <div className="mode-icon">🎬</div>
            <div className="mode-name">BEHIND</div>
            <div className="mode-desc">{t('upload.behindDesc')}</div>
            <div className="mode-badge badge-behind">VIRAL</div>
          </div>
        </div>
      </div>

      <div className="mode-section">
        <div className="mode-label">CONTENT TYPE</div>
        <div className="mode-cards">
          <div
            className={`mode-card stage ${
              contentType === 'video' ? 'active' : ''
            }`}
            onClick={() => setContentType('video')}
          >
            <div className="mode-icon">🎥</div>
            <div className="mode-name">VIDEO</div>
            <div className="mode-desc">Record or upload video</div>
            <div className="mode-badge badge-stage">LIVE</div>
          </div>

          <div
            className={`mode-card behind ${
              contentType === 'photo' ? 'active' : ''
            }`}
            onClick={() => setContentType('photo')}
          >
            <div className="mode-icon">🖼️</div>
            <div className="mode-name">PHOTO + AUDIO</div>
            <div className="mode-desc">Create with image + song</div>
            <div className="mode-badge badge-behind">EASY</div>
          </div>
        </div>
      </div>

      {!isStage && (
        <div className="behind-tip show">
          <div className="behind-tip-emoji">🔥</div>
          <div className="behind-tip-text">
            <strong>비하인드가 더 바이럴됩니다!</strong>
            완벽하지 않아도 OK! 일상 속 순간을 공개하면 친구들이 공유합니다.
            <div className="behind-examples">
              <span className="behind-example">거리에서</span>
              <span className="behind-example">바닷가에서</span>
              <span className="behind-example">차 안에서</span>
              <span className="behind-example">방 안에서</span>
              <span className="behind-example">어디서든!</span>
            </div>
          </div>
        </div>
      )}

      {isVideoMode && (
        <div className="upload-zone-wrap">
          <div className="upload-zone-label">VIDEO</div>
          <div
            className={`upload-zone ${!isStage ? 'behind-mode' : ''} ${
              hasVideo ? 'has-video' : ''
            }`}
          >
            {!hasVideo ? (
              <div
                onClick={handleVideoSelect}
                style={{
                  width: '100%',
                  textAlign: 'center',
                  cursor: 'pointer',
                }}
              >
                <div className="upload-zone-icon">🎬</div>
                <div className="upload-zone-main">{t('upload.videoTitle')}</div>
                <div className="upload-zone-sub">
                  {t('upload.videoHint')}
                  <br />
                  {t('upload.videoRatio')}
                </div>
                <div
                  className={`upload-zone-btn ${!isStage ? 'behind-btn' : ''}`}
                >
                  {t('upload.selectVideo')}
                </div>
                <div className="upload-format-guide">
                  <div className="format-guide-row">
                    <span className="format-guide-text">
                      {t('upload.spec')}
                    </span>
                  </div>
                  <div className="format-guide-row">
                    <span className="format-guide-text">
                      {t('upload.warning')}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ width: '100%' }}>
                <div className="up-thumb-wrap">
                  <ThumbDisplay />
                  <div className="up-thumb-overlay">
                    <div className="up-thumb-play">▶</div>
                  </div>
                  <div className="up-thumb-badge">
                    {isStage ? '🌍 STAGE' : '🎬 BEHIND'}
                  </div>
                </div>

                <div className="up-file-info">
                  <div className="up-file-name">
                    📎 {videoFile?.name || 'video.mp4'}
                  </div>
                  <div className="up-file-size">
                    {videoFile ? formatFileSize(videoFile.size) : ''}
                  </div>
                  {fileSizeWarning && (
                    <div className="up-file-warning">
                      ⚠️ 파일이 큽니다. 자동 압축됩니다
                    </div>
                  )}
                  <button
                    className="up-file-change"
                    onClick={handleVideoSelect}
                  >
                    🔄 영상 변경
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {isPhotoMode && (
        <>
          <div className="upload-zone-wrap">
            <div className="upload-zone-label">PHOTO</div>
            <div
              className={`upload-zone ${!isStage ? 'behind-mode' : ''} ${
                hasPhoto ? 'has-video' : ''
              }`}
            >
              {!hasPhoto ? (
                <div
                  onClick={handlePhotoSelect}
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <div className="upload-zone-icon">🖼️</div>
                  <div className="upload-zone-main">이미지를 업로드하세요</div>
                  <div className="upload-zone-sub">
                    사진 + 선택된 노래로
                    <br />
                    KOKO 스타일 콘텐츠 만들기
                  </div>
                  <div
                    className={`upload-zone-btn ${
                      !isStage ? 'behind-btn' : ''
                    }`}
                  >
                    이미지 선택
                  </div>
                  <div className="upload-format-guide">
                    <div className="format-guide-row">
                      <span className="format-guide-text">
                        추천 JPG · PNG · 10MB 이하
                      </span>
                    </div>
                    <div className="format-guide-row">
                      <span className="format-guide-text">
                        선택된 곡 {selectedSong} 과 함께 업로드됩니다
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ width: '100%' }}>
                  <div className="up-thumb-wrap">
                    {photoPreviewUrl ? (
                      <img
                        src={photoPreviewUrl}
                        alt="photo preview"
                        className="up-thumb-img"
                      />
                    ) : (
                      <div className="up-thumb-loading">
                        <div className="up-thumb-spinner">🖼️</div>
                        <div className="up-thumb-loading-text">
                          이미지 준비 중...
                        </div>
                      </div>
                    )}

                    <div className="up-thumb-overlay">
                      <div className="up-thumb-play">♪</div>
                    </div>
                    <div className="up-thumb-badge">🖼 PHOTO + AUDIO</div>
                  </div>

                  <div className="up-file-info">
                    <div className="up-file-name">
                      📎 {photoFile?.name || 'photo.jpg'}
                    </div>
                    <div className="up-file-size">
                      {photoFile ? formatFileSize(photoFile.size) : ''}
                    </div>
                    <div className="up-file-warning">
                      🎵 선택된 곡: {selectedSong}
                    </div>
                    <button
                      className="up-file-change"
                      onClick={handlePhotoSelect}
                    >
                      🔄 이미지 변경
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="upload-zone-wrap">
            <div className="upload-zone-label">AUDIO</div>
            <div
              className={`upload-zone ${!isStage ? 'behind-mode' : ''} ${
                hasAudio ? 'has-video' : ''
              }`}
            >
              {!hasAudio ? (
                <div
                  onClick={handleAudioSelect}
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <div className="upload-zone-icon">🎵</div>
                  <div className="upload-zone-main">
                    오디오 파일을 선택하세요
                  </div>
                  <div className="upload-zone-sub">
                    MP3 / WAV / M4A 업로드
                    <br />
                    피드에서 음악처럼 재생됩니다
                  </div>
                  <div
                    className={`upload-zone-btn ${
                      !isStage ? 'behind-btn' : ''
                    }`}
                  >
                    오디오 선택
                  </div>
                  <div className="upload-format-guide">
                    <div className="format-guide-row">
                      <span className="format-guide-text">
                        추천 MP3 · WAV · M4A · 20MB 이하
                      </span>
                    </div>
                    <div className="format-guide-row">
                      <span className="format-guide-text">
                        업로드 후 PhotoAudioCard로 표시됩니다
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ width: '100%' }}>
                  <div className="up-thumb-wrap">
                    <div className="up-thumb-fallback">
                      <div className="up-thumb-fallback-icon">🎵</div>
                      <div className="up-thumb-fallback-text">
                        {audioFile?.name?.split('.').pop()?.toUpperCase() ||
                          'AUDIO'}
                      </div>
                      <div className="up-thumb-fallback-sub">
                        ✅ 오디오가 선택됐습니다
                      </div>
                      <div className="up-thumb-fallback-warn">
                        Photo + Audio 카드용 음악 파일
                      </div>
                    </div>

                    <div className="up-thumb-overlay">
                      <div className="up-thumb-play">♪</div>
                    </div>
                    <div className="up-thumb-badge">🎧 AUDIO READY</div>
                  </div>

                  <div className="up-file-info">
                    <div className="up-file-name">
                      📎 {audioFile?.name || 'track.mp3'}
                    </div>
                    <div className="up-file-size">
                      {audioFile ? formatFileSize(audioFile.size) : ''}
                    </div>
                    <div className="up-file-warning">
                      🖼 이미지와 함께 업로드됩니다
                    </div>
                    <button
                      className="up-file-change"
                      onClick={handleAudioSelect}
                    >
                      🔄 오디오 변경
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <div className="input-section">
        <div className="input-label">{!isStage ? 'BEHIND TITLE' : 'TITLE'}</div>
        <input
          className="text-input"
          type="text"
          placeholder={t('upload.titlePlaceholder')}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="input-section">
        <div className="input-label">MESSAGE ({t('upload.optional')})</div>
        <textarea
          className="text-input"
          rows={2}
          placeholder={t('upload.messagePlaceholder')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="submit-section">
        <button
          className={`submit-btn ${!isStage ? 'behind-mode' : ''}`}
          disabled={!isReady}
          onClick={handleUpload}
        >
          {isPhotoMode ? '사진 + 노래 업로드 🚀' : t('upload.submitButton')}
        </button>
      </div>

      {uploading && (
        <div className="uploading-overlay show">
          {isVideoMode && thumbnailUrl && (
            <img src={thumbnailUrl} alt="" className="up-overlay-thumb" />
          )}

          {isPhotoMode && photoPreviewUrl && (
            <img src={photoPreviewUrl} alt="" className="up-overlay-thumb" />
          )}

          <div className="uploading-circle">
            <div className="uploading-pct">
              {compressing ? '🎬' : `${uploadPct}%`}
            </div>
          </div>
          <div className="uploading-title">
            {compressing ? '영상 압축 중... 🎬' : 'UPLOADING...'}
          </div>
          <div className="uploading-sub">
            {isPhotoMode ? (
              <>
                사진 + 노래 콘텐츠를 준비 중입니다
                <br />곧 KOKO 피드에서 보이게 됩니다 🎵
              </>
            ) : compressing ? (
              <>
                파일을 최적화하고 있습니다
                <br />
                잠시만 기다려주세요
              </>
            ) : !isStage ? (
              <>
                비하인드 영상 업로드 중!
                <br />
                전세계에 당신의 일상이 공개됩니다 🌍
              </>
            ) : (
              <>
                잠깐만요!
                <br />
                당신의 무대를 준비하고 있어요 🎤
              </>
            )}
          </div>
        </div>
      )}

      {success && (
        <div className="success-overlay show">
          {thumbnailUrl && isVideoMode && (
            <img src={thumbnailUrl} alt="" className="up-success-thumb" />
          )}

          {photoPreviewUrl && isPhotoMode && (
            <img src={photoPreviewUrl} alt="" className="up-success-thumb" />
          )}

          <div className="success-icon">
            {isPhotoMode ? '🖼️' : !isStage ? '🎬' : '🎉'}
          </div>

          <div className="success-title">
            {isPhotoMode
              ? '사진 + 노래 업로드 완료!'
              : !isStage
              ? '비하인드 공개!'
              : '업로드 완료!'}
          </div>

          <div className="success-sub">
            {isPhotoMode ? (
              <>
                당신의 이미지와 노래가 업로드됐습니다!
                <br />
                다음 단계에서 피드 연결을 진행합니다 🎵
              </>
            ) : !isStage ? (
              <>
                당신의 비하인드가 공개됐습니다!
                <br />
                친구들에게 공유하면 <em>바이럴</em>이 시작돼요 🔥
              </>
            ) : (
              <>
                당신의 무대가 시작됐습니다!
                <br />
                전세계 팬들의 <em>투표</em>를 기다려요 🌍
              </>
            )}
          </div>

          <button className="success-btn" onClick={handleReset}>
            홈으로 돌아가기
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        style={{ display: 'none' }}
        onChange={handleVideoFileChange}
      />

      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handlePhotoFileChange}
      />

      <input
        ref={audioInputRef}
        type="file"
        accept=".mp3,.wav,.m4a,audio/*"
        style={{ display: 'none' }}
        onChange={handleAudioFileChange}
      />
      <SubmitLoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={() => {
          setShowLoginModal(false);
        }}
      />
    </div>
  );
}

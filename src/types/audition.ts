import type { VideoCategory } from './video';

export interface AuditionSong {
  id: string;
  title: string;
  artist: string;
  category: VideoCategory;
  duration: string;
  audioUrl: string;
  releasedAt: string;
}

export interface AuditionEntry {
  id: string;
  userId: string;
  songId: string;
  videoId: string;
  category: VideoCategory;
  contractProgress: number;
  votes: number;
  isKokoPick: boolean;
  submittedAt: string;
}

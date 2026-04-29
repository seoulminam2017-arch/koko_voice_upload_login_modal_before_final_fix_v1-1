export type VideoCategory = 'VOCAL' | 'DANCE' | 'RAP';
export type VideoType = 'STAGE' | 'PRACTICE';

export interface Video {
  id: string;
  userId: string;
  userName: string;
  userCountry: string;
  userAvatar: string;
  songTitle: string;
  songArtist: string;
  videoUrl: string;
  thumbnailUrl: string;
  category: VideoCategory;
  type: VideoType;
  likes: number;
  comments: number;
  contractProgress: number;
  isKokoPick: boolean;
  createdAt: string;
}

export type TrackStatus = 'REGISTERED' | 'DISCOVERY' | 'QUALIFIED' | 'APPROVED' | 'OFFICIAL_COVER';

export interface AiTrack {
  id: string;
  trackTitle: string;
  creatorName: string;
  country: string;
  aiToolUsed: string;
  generationType: 'AI' | 'AI_ASSISTED';
  visibility: 'PUBLIC' | 'PRIVATE';
  collaborationAllowed: boolean;
  status: TrackStatus;
  canListen: boolean;
  canCover: boolean;
  isOfficialCoverTrack: boolean;
  registrationId: string;
  fileHash: string;
  uploadTime: string;
  fileUrl?: string;
}

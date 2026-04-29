export interface User {
  id: string;
  userName: string;
  email: string;
  avatar: string;
  country: string;
  bio: string;
  followers: number;
  following: number;
  totalLikes: number;
  contractProgress: number;
  isKokoPick: boolean;
  createdAt: string;
}

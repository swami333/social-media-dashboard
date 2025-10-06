
export interface Metric {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
}

export interface Post {
  id: number;
  content: string;
  platform: 'Twitter' | 'LinkedIn' | 'Instagram' | 'Facebook';
  likes: number;
  comments: number;
  shares: number;
  reach: number;
}

export interface AudienceData {
    name: string;
    followers: number;
}

export interface EngagementData {
    name: string;
    value: number;
    fill: string;
}

export interface PlatformData {
    name: string;
    engagement: number;
    color: string;
}

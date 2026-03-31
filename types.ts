
export interface InstagramPost {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail: string;
  caption: string;
}

export interface PortfolioWork {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  color: string;
}

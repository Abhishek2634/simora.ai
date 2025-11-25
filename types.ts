export interface Caption {
  start: number; // Start time in ms
  end: number;   // End time in ms
  text: string;
}

export type CaptionStyle = 'basic' | 'news' | 'karaoke';

export interface CompositionProps {
  videoUrl: string;
  captions: Caption[];
  style: CaptionStyle;
}

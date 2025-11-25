import React from 'react';
import { useCurrentFrame, useVideoConfig, staticFile } from 'remotion';
import { Caption, CaptionStyle } from '../types';

const getActiveCaption = (frame: number, fps: number, captions: Caption[]) => {
  const timeInMs = (frame / fps) * 1000;
  return captions.find((c) => timeInMs >= c.start && timeInMs <= c.end);
};

export const Captions: React.FC<{ captions: Caption[]; style: CaptionStyle }> = ({ captions, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeCaption = getActiveCaption(frame, fps, captions);


  const fontStyles = `
    @font-face {
      font-family: 'Noto Sans';
      src: url('${staticFile('fonts/NotoSans-Regular.ttf')}') format('truetype');
      font-weight: normal;
      font-style: normal;
    }
    @font-face {
      font-family: 'Noto Sans Devanagari';
      src: url('${staticFile('fonts/NotoSansDevanagari-Regular.ttf')}') format('truetype');
      font-weight: normal;
      font-style: normal;
    }
  `;

  if (!activeCaption) return null;

  const baseStyle: React.CSSProperties = {
    fontFamily: '"Noto Sans", "Noto Sans Devanagari", sans-serif',
    position: 'absolute',
    width: '100%',
    textAlign: 'center',
    color: 'white',
    textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
    padding: 20,
    zIndex: 10,
  };


  const renderWithStyles = (content: React.ReactNode) => (
    <>
      <style>{fontStyles}</style>
      {content}
    </>
  );

  if (style === 'news') {
    return renderWithStyles(
      <div style={{ ...baseStyle, top: 50, background: 'rgba(200, 0, 0, 0.8)', padding: '20px 0' }}>
        <span style={{ fontSize: 40, fontWeight: 'bold', textTransform: 'uppercase' }}>
          {activeCaption.text}
        </span>
      </div>
    );
  }

  if (style === 'karaoke') {
    return renderWithStyles(
      <div style={{ ...baseStyle, bottom: 150 }}>
        <span style={{ fontSize: 60, color: '#fbbf24', fontWeight: '900', WebkitTextStroke: '2px black' }}>
          🎤 {activeCaption.text}
        </span>
      </div>
    );
  }

  return renderWithStyles(
    <div style={{ ...baseStyle, bottom: 80 }}>
      <span style={{ fontSize: 50, background: 'rgba(0,0,0,0.6)', padding: '10px 30px', borderRadius: 15 }}>
        {activeCaption.text}
      </span>
    </div>
  );
};

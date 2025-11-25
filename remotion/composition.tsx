import React from 'react';
import { AbsoluteFill, Video } from 'remotion';
import { Captions } from './Captions';
import { CompositionProps } from '../types';

export const MyComposition: React.FC<CompositionProps> = ({ videoUrl, captions, style }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      {videoUrl ? (
        <Video src={videoUrl} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      ) : null}
      <Captions captions={captions} style={style} />
    </AbsoluteFill>
  );
};

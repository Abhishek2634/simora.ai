import React from 'react';
import { Composition } from 'remotion';
import { MyComposition } from './composition';
import { CompositionPropsSchema } from '../types';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CaptionedVideo"
        component={MyComposition}
        schema={CompositionPropsSchema} 
        calculateMetadata={async ({ props }) => {
          const { captions } = props;
          if (!captions || captions.length === 0) {
             return { durationInFrames: 30 * 30 }; 
          }
          
          const lastCaption = captions[captions.length - 1];
          const lastTimeMs = lastCaption.end;
          const durationInFrames = Math.ceil((lastTimeMs / 1000) * 30) + 60;
          
          return {
            durationInFrames,
            props, 
          };
        }}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          videoUrl: '',
          captions: [],
          style: 'basic',
        }}
      />
    </>
  );
};

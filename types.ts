import { z } from 'zod';

export const CaptionSchema = z.object({
  start: z.number(),
  end: z.number(),
  text: z.string(),
});

export const CompositionPropsSchema = z.object({
  videoUrl: z.string(),
  style: z.enum(['basic', 'news', 'karaoke']),
  captions: z.array(CaptionSchema),
});

export type Caption = z.infer<typeof CaptionSchema>;
export type CaptionStyle = z.infer<typeof CompositionPropsSchema>['style'];
export type CompositionProps = z.infer<typeof CompositionPropsSchema>;

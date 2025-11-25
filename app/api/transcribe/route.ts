import { NextRequest, NextResponse } from 'next/server';
import { AssemblyAI } from 'assemblyai';

const client = new AssemblyAI({
  apiKey: process.env.ASSEMBLYAI_API_KEY || '', 
});

export const maxDuration = 60; 

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file found' }, { status: 400 });
    }

    console.log(`Uploading ${file.name} to AssemblyAI...`);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const transcript = await client.transcripts.transcribe({
      audio: buffer,
      language_code: 'hi',
    });

    if (transcript.status === 'error') {
      throw new Error(transcript.error);
    }

    const captions = transcript.words?.map((word: any) => ({
      start: word.start,
      end: word.end,
      text: word.text.trim(),
    })) || [];

    return NextResponse.json({ success: true, captions });

  } catch (error: any) {
    console.error('AssemblyAI Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

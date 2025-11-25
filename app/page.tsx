'use client';

import React, { useState, useRef } from 'react';
import { Player } from '@remotion/player';
import { MyComposition } from '../remotion/composition';
import { Caption, CaptionStyle } from '../types';

export default function Home() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [style, setStyle] = useState<CaptionStyle>('basic');
  const [isProcessing, setIsProcessing] = useState(false);
  const [durationInFrames, setDurationInFrames] = useState<number>(1800);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setCaptions([]); 
      
      const vid = document.createElement('video');
      vid.src = url;
      vid.onloadedmetadata = () => {
        setDurationInFrames(Math.ceil(vid.duration * 30));
      };
    }
  };

  const generateCaptions = async () => {
    if (!videoFile) return;
    setIsProcessing(true);
    
    const formData = new FormData();
    formData.append('file', videoFile);

    try {
      const res = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });
      
      const data = await res.json();
      if (data.success) {
        setCaptions(data.captions);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to transcribe.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadJson = () => {
    const dataStr = JSON.stringify(captions, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "captions.json";
    a.click();
  };

  const copyCommand = () => {
    navigator.clipboard.writeText(
      `npx remotion render CaptionedVideo out.mp4 --props=./input.json`
    );
    alert("Command copied! Paste this in your terminal.");
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30 pb-20">
      
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-12 relative z-10">
        
        <div className="text-center mb-10">
          <h1 className="text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            AutoCaption AI
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Generate <span className="text-blue-400 font-semibold">Hinglish</span> subtitles for your videos instantly. 
            Upload, style, and render.
          </p>
        </div>

        {!videoFile && (
          <div className="max-w-2xl mx-auto">
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-700 rounded-3xl cursor-pointer bg-gray-900/50 hover:bg-gray-900 hover:border-blue-500 transition-all group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <div className="p-4 bg-gray-800 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                  </svg>
                </div>
                <p className="mb-2 text-sm text-gray-400"><span className="font-semibold text-white">Click to upload video</span> or drag and drop</p>
                <p className="text-xs text-gray-500">MP4 files (Max 25MB for demo)</p>
              </div>
              <input type="file" className="hidden" accept="video/mp4" onChange={handleFileChange} />
            </label>
          </div>
        )}

        {videoFile && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            
            <div className="flex justify-between items-center px-2">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-blue-900/30 text-blue-400 rounded-full text-xs font-medium border border-blue-800">
                  Active File
                </span>
                <span className="text-sm font-medium text-gray-300">{videoFile.name}</span>
              </div>
              <button 
                onClick={() => window.location.reload()}
                className="text-xs text-red-400 hover:text-red-300 transition"
              >
                Reset / Upload New
              </button>
            </div>

            <div className="w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-gray-800 ring-1 ring-white/10 relative group">
              {videoUrl ? (
                <Player
                  component={MyComposition}
                  inputProps={{ videoUrl, captions, style }}
                  durationInFrames={durationInFrames}
                  fps={30}
                  compositionWidth={1920}
                  compositionHeight={1080}
                  style={{ width: '100%', height: '100%' }}
                  controls
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">Loading Video...</div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              <div className="md:col-span-4 bg-gray-900/40 backdrop-blur-sm border border-gray-800 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    1. Transcribe <span className="text-xs bg-gray-700 px-2 py-0.5 rounded text-gray-300">AI</span>
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Generate captions using AssemblyAI (Hinglish supported).
                  </p>
                </div>
                <button
                  onClick={generateCaptions}
                  disabled={isProcessing || captions.length > 0}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2
                    ${captions.length > 0 
                      ? 'bg-green-500/10 text-green-400 border border-green-500/50 cursor-default' 
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20'
                    } ${isProcessing ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Processing...
                    </>
                  ) : captions.length > 0 ? (
                    <>✓ Captions Generated</>
                  ) : (
                    <>✨ Generate Captions</>
                  )}
                </button>
              </div>

              <div className={`md:col-span-4 bg-gray-900/40 backdrop-blur-sm border border-gray-800 p-6 rounded-2xl transition-opacity ${captions.length === 0 ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                 <h3 className="text-lg font-semibold mb-2">2. Style</h3>
                 <p className="text-sm text-gray-500 mb-6">Choose a visual style for your subtitles.</p>
                 
                 <div className="grid grid-cols-1 gap-3">
                    {(['basic', 'news', 'karaoke'] as CaptionStyle[]).map((s) => (
                      <button
                        key={s}
                        onClick={() => setStyle(s)}
                        className={`px-4 py-3 rounded-xl text-left font-medium border transition-all flex justify-between items-center
                          ${style === s 
                            ? 'bg-blue-600/20 border-blue-500 text-blue-100' 
                            : 'bg-gray-800/50 border-gray-700 hover:bg-gray-800 text-gray-400'}`}
                      >
                        <span className="capitalize">{s} Style</span>
                        {style === s && <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" />}
                      </button>
                    ))}
                 </div>
              </div>

              <div className={`md:col-span-4 bg-gray-900/40 backdrop-blur-sm border border-gray-800 p-6 rounded-2xl transition-opacity ${captions.length === 0 ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                <h3 className="text-lg font-semibold mb-2">3. Export</h3>
                <p className="text-sm text-gray-500 mb-4">Download assets to render locally.</p>

                <div className="space-y-3">
                  <button onClick={downloadJson} className="w-full py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-xl font-medium text-sm transition flex items-center justify-center gap-2">
                    <span>📄</span> Download captions.json
                  </button>
                  
                  <div className="p-3 bg-black/50 rounded-lg border border-gray-800">
                    <p className="text-xs text-gray-500 mb-2 font-mono">Render Command:</p>
                    <code className="text-[10px] text-green-400 font-mono break-all block mb-2">
                      npx remotion render CaptionedVideo out.mp4 --props=./input.json
                    </code>
                    <button onClick={copyCommand} className="text-xs text-blue-400 hover:text-blue-300 font-medium">
                      Copy Command
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </main>
  );
}

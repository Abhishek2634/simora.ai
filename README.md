# AutoCaption AI - Remotion Captioning Platform

A full-stack web application that automatically generates and burns captions into videos using AI. Built with **Next.js**, **Remotion**, and **AssemblyAI**.

## 🚀 Features
- **Auto-Captioning**: Uses AssemblyAI to transcribe speech to text (Hinglish supported 🇮🇳).
- **Live Preview**: Real-time playback of captioned video in the browser.
- **3 Styles**: Choose between Basic, News Ticker, and Karaoke styles.
- **Hinglish Support**: Devanagari font support for mixed English/Hindi text.
- **Video Export**: CLI command to render high-quality MP4 videos.

## 🛠️ Tech Stack
- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS
- **Video Engine**: Remotion
- **AI Transcription**: AssemblyAI API
- **Backend**: Next.js API Routes

## 📦 Setup & Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd remotion-captions
```

2. **Install Dependencies**
```bash
npm install --legacy-peer-deps
```


3. **Environment Variables**
Create a `.env.local` file in the root directory:
```bash
ASSEMBLYAI_API_KEY=your_api_key_here
```


4. **Add Fonts**
Ensure `NotoSans-Regular.ttf` and `NotoSansDevanagari-Regular.ttf` are in `public/fonts/`.

## 🏃‍♂️ Running Locally

### 1. Start the UI (Preview Mode)
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Upload a video to see the captions generated in real-time.

### 2. Export Video (Render to MP4)
To render the final video, use the Remotion CLI.
1. Move your video to the `public/` folder (e.g., `video.mp4`).
2. Create a file `input.json` with your caption data (downloadable from the UI).
3. Run:

```bash
npx remotion render CaptionedVideo out.mp4 --props=./input.json
```

### Built with ❤️ by Abhishek.
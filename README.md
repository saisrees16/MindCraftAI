# MindCraft AI 🎧📝

MindCraft AI is an AI-powered project that helps users **generate concise notes** from any **YouTube video** and **convert those notes into audio**.  
Just provide a YouTube link, and MindCraft AI will handle the rest — powered by cutting-edge AI for **speech-to-text**, **summarization**, and **text-to-speech** conversion.

---

## 🚀 Features

- 🎥 **YouTube Video to Notes** → Extracts audio, transcribes it, and generates **clear, concise notes**.
- 🧠 **AI-Powered Summarization** → Uses advanced language models to produce human-readable summaries.
- 🔊 **Notes to Audio** → Converts generated notes into **natural-sounding audio** using AI voices.
- 📂 **Download Support** → Export notes as `.txt` or `.pdf` and audio as `.mp3`.
- 🌐 **User-Friendly Interface** → Minimal and clean UI for quick processing.

---

## 🛠️ Tech Stack

- **Frontend**: React + TailwindCSS  
- **Backend**: Node.js / Express  
- **AI APIs**: OpenAI / Whisper / Gemini  
- **Video & Audio Processing**: `yt-dlp` / `pytube` + FFmpeg  
- **Text-to-Speech**: gTTS / OpenAI TTS / AWS Polly  
- **Database**: MongoDB *(optional, for storing history)*

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/your-username/mindcraft-ai.git
cd mindcraft-ai

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Fill in your API keys (OpenAI, Whisper, etc.) in the .env file

# Start the development server
npm run dev

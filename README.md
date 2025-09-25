# 📥 Discord Video Downloader Bot

A powerful **Discord bot** that lets you download and share videos directly from platforms like **YouTube** using the `yt-dlp` engine.

---

## ✨ Features

- 🎬 Download videos from YouTube (and many supported platforms)
- ⚡ Fast & reliable with `yt-dlp`
- 📁 Saves all downloads into a local **`İndirilen Videolar/`** folder
- 🤖 Easy command usage: `-indir <url>`
- 📦 Sends videos under **8 MB** directly into Discord
- 🚫 Informs you if the video exceeds Discord's upload limit

---

## 🛠️ Tech Stack

- [Node.js](https://nodejs.org/)
- [discord.js v14](https://discord.js.org/#/)
- [yt-dlp](https://github.com/yt-dlp/yt-dlp)
- Native modules: `fs`, `path`, `child_process`

---

## 📦 Installation

```bash
# 1. Clone this repository
git clone https://github.com/yourusername/discord-video-downloader.git
cd discord-video-downloader

# 2. Install dependencies
npm install

# 3. Install yt-dlp (required)
# On Windows (scoop)
scoop install yt-dlp

# On Linux (apt)
sudo apt install yt-dlp

# Or download from: https://github.com/yt-dlp/yt-dlp

# 4. Configure your bot token
cp ayarlar.json.example ayarlar.json
# edit ayarlar.json and add your Discord bot token

# 5. Run the bot
node arvis.js
```

---

## ⚙️ Configuration

Edit the **`ayarlar.json`** file:

```json
{
  "token": "YOUR_DISCORD_BOT_TOKEN"
}
```

---

## 🚀 Usage

In any Discord channel:

```
-indir <video_url>
```

Example:

```
-indir https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

---

## 📂 Project Structure

```bash
Discord Video Downloader/
│── arvis.js             # Main bot file
│── ayarlar.json         # Config file (bot token)
│── package.json         # Dependencies & scripts
│── package-lock.json    # Dependency lock file
│── baslat.bat           # Start script (Windows)
│── test.bat             # Test script
│── İndirilen Videolar/  # Downloaded videos (auto created)
```

---

## 📊 Workflow Diagram

```mermaid
sequenceDiagram
    participant User
    participant DiscordBot
    participant yt-dlp
    participant FileSystem

    User->>DiscordBot: -indir <url>
    DiscordBot->>yt-dlp: Execute download command
    yt-dlp-->>FileSystem: Save video to folder
    alt File < 8 MB
        DiscordBot-->>User: Upload video ✅
    else File > 8 MB
        DiscordBot-->>User: Notify about size limit ❌
    end
```

---

## 📸 Preview

<img width="610" height="494" alt="2025-09-25_18-31" src="https://github.com/user-attachments/assets/9ed029e3-4b57-4c69-a3a4-d1dd0e4f15b4" />

<img width="690" height="729" alt="2025-09-25_18-31_1" src="https://github.com/user-attachments/assets/4794cfa9-f957-45dc-8ff7-5671fa56e701" />

---

## 📜 License

This project is licensed under the **MIT License**.

---

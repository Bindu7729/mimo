<div align="center">

<img src="app/icon.svg" width="96" alt="Mimo Music Logo" />

# 🎵 Mimo Music

**Music, everywhere.** A modern, high-performance personal music streaming experience combining the elegance of Apple Music with the flexibility of Spotify.

Every chart, every album, every artist. Free, zero ads, no subscription, and no account required. Runs smoothly in the browser and as a native Android application.

<br/>

[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.5-black?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.3.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Capacitor Android](https://img.shields.io/badge/Android-Capacitor_8-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://capacitorjs.com/)
[![Zustand](https://img.shields.io/badge/State-Zustand_5-443e38?style=for-the-badge&logo=redux&logoColor=white)](https://github.com/pmndrs/zustand)
[![Supabase](https://img.shields.io/badge/Realtime-Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![CI](https://github.com/Bindu7729/mimo/actions/workflows/ci.yml/badge.svg)](https://github.com/Bindu7729/mimo/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/Vitest-Passing-brightgreen?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)

<br/>

[**Overview**](#-overview) · [**Screenshots**](#-screenshots) · [**Key Features**](#-key-features) · [**Tech Stack**](#-tech-stack) · [**Architecture**](#-architecture--how-it-works) · [**Quick Start**](#-quick-start) · [**Android App**](#-android-app-build) · [**Project Structure**](#-project-structure) · [**Roadmap**](#-future-enhancements) · [**Author**](#-author)

</div>

<br/>

---

## 📖 Overview

**Mimo Music** is an open-source, client-first streaming platform and native mobile client designed for audiophiles and casual listeners who want a clean, responsive, and private listening experience. 

Traditional music services lock basic playback behind steep monthly subscriptions, track listening habits, and clutter interfaces with sponsored promotions. Mimo solves this by orchestrating public music metadata feeds with seamless on-demand playback:

- **Apple Music-grade Catalog & Discovery:** Instant access to global top charts, new releases, artist discographies, and playlists powered by Apple's public iTunes API.
- **On-Demand Full Audio:** Automatic video-matching and background streaming via the YouTube Data API v3, alongside instantaneous 30-second previews.
- **Privacy First & Zero Tracking:** No mandatory user accounts, no telemetry, and no remote databases tracking your preferences. Your library, listening history, custom playlists, and uploaded tracks stay on your device.
- **True Cross-Platform:** Use it as a lightweight web app or build the standalone native Android APK featuring background playback with the screen off, lock screen media notifications with seek scrubbing, and native back navigation.

<br/>

## 📸 Screenshots

<div align="center">

| 📱 Home (Editorial) | 🆕 New Releases | 🔍 Instant Search | 🌙 Dark Mode |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/home-mobile.png" width="210" alt="Home Screen (Mobile)" /> | <img src="docs/screenshots/new-mobile.png" width="210" alt="New This Week (Mobile)" /> | <img src="docs/screenshots/search-mobile.png" width="210" alt="Search Interface (Mobile)" /> | <img src="docs/screenshots/home-dark.png" width="210" alt="Dark Theme (Mobile)" /> |

<br/>

### 🖥️ Desktop Experience
<img src="docs/screenshots/home-desktop.png" width="860" alt="Mimo Desktop Interface" />

</div>

<br/>

## ✨ Key Features

<table>
<tr>
<td width="50%" valign="top">

### 🎧 Seamless Playback & Lyrics
- **Full-Length Streaming:** YouTube audio integration with your own free API key.
- **Zero-Config 30s Previews:** Works instantly without any API keys required out of the box.
- **Dynamic Artwork Aura:** The player background, sliders, and controls dynamically sample vibrant accent hues from the current album cover.
- **Synced Time-Coded Lyrics:** Real-time synchronized lyrics via LRCLIB with graceful fallbacks.
- **Smart Music Director Autoplay:** When your queue concludes, Mimo intelligently continues playback with songs by the **same composer / music director**.
- **Player Controls:** Sleep timer, shuffle, loop, playback speed, and draggable reordering in the active queue.

</td>
<td width="50%" valign="top">

### 📚 Personal Library & Local Audio
- **Spotify-Style Grid:** Fast, searchable grid view of albums, artists, and playlists.
- **Custom Playlists:** Create playlists with custom artwork upload and rich descriptions.
- **Your Music (Offline Storage):** Drag-and-drop your own personal audio files (`.mp3`, `.m4a`, `.wav`, `.flac`) into IndexedDB for 100% offline playback.
- **Context Actions:** Long-press (touch) or right-click to play next, add to queue, pin to top, or edit metadata.
- **Encrypted Local Backups:** One-click JSON backup and restore for your library, playlists, and preferences (API keys are never exposed in backups).

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🌍 Global Discovery & Insights
- **Regional & Global Charts:** Apple Music top charts for India, US, UK, and worldwide regions.
- **Artist Hubs:** Complete artist discographies, popular tracks, album catalog, and biographies.
- **Curated Mood Shelves:** Handcrafted mood playlists (Chill, Workout, Focus, Late Night, Party).
- **Listening Replay:** Monthly and yearly listening statistics, top tracks, and shareable Replay summary cards.
- **Spotify Playlist Importer:** Seamlessly convert public Spotify playlist links into Mimo queues.

</td>
<td width="50%" valign="top">

### 📱 Native Android & UI Polish
- **Screen-Off Background Audio:** Android foreground media service with WakeLock and Wi-Fi lock keeps playback continuous.
- **Lock Screen & Notification Controls:** Full MediaSession integration with high-res cover art and a draggable seek bar.
- **Fluid Gestures & Micro-Interactions:** Smooth page transitions, bottom sheet gestures, swipeable now-playing views, and haptic feedback.
- **Theme Modes:** Warm Editorial Cream theme and OLED Pitch Black theme with customizable accent palettes.
- **Hardware Back Button Handling:** Intelligently dismisses bottom sheets, modals, and player drawers before navigating back.

</td>
</tr>
<tr>
<td colspan="2" valign="top">

### 👥 Listen Together (Party Mode)
- **Real-Time Group Listening:** Create or join synchronized listening rooms with friends.
- **Supabase Realtime Engine:** Sub-second sync across participants using lightweight WebSockets (broadcast & presence channels).
- **Shared Room Controls:** Host controls, participant presence indicators, and synchronized track queue management.

</td>
</tr>
</table>

> 🔒 **Privacy Guarantee:** Everything is saved locally on your device via `localStorage` and `IndexedDB`. There are no tracking scripts, analytics beacons, or remote user databases.

<br/>

## 🛠️ Tech Stack

| Domain | Technology | Purpose |
|---|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Static Export) | Fast React hydration, zero-server architecture, client-side routing |
| **UI Library** | [React 19](https://react.dev/) | Component architecture, hooks, and dynamic rendering |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Type-safe models for tracks, albums, playlists, and player state |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Modern utility-first styling with dynamic CSS variables and themes |
| **State Management** | [Zustand 5](https://github.com/pmndrs/zustand) | Persistent audio queue, volume, active track, and settings |
| **Mobile Runtime** | [Capacitor 8](https://capacitorjs.com/) | Native Android bridge, foreground service, status bar, and file share |
| **Realtime Sync** | [Supabase Realtime](https://supabase.com/) | WebSocket broadcast and presence for Listen Together Party mode |
| **Catalog API** | [Apple iTunes Search & RSS API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/) | High-resolution artwork, top charts, artist meta, 30s audio previews |
| **Audio Engine** | [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference) | Full-length song streaming matching metadata queries |
| **Lyrics** | [LRCLIB](https://lrclib.net/) | Synchronized timestamped lyrics with line-by-line auto-scroll |
| **Local Storage** | Browser `IndexedDB` & `localStorage` | Offline custom audio files ("Your Music") and library state |

<br/>

## 🧠 Architecture & How It Works

Mimo combines catalog search, query matching, lyric synchronization, and native audio bridging into an efficient, serverless client pipeline:

```mermaid
flowchart TD
    User["👤 User Interaction"] --> Action{"Action Selected"}

    Action -->|"Browse / Search"| Catalog["🍎 Apple iTunes & RSS Feeds"]
    Catalog --> Results["🎵 Tracks, Albums & Artists"]

    Action -->|"Select Song"| KeyCheck{"YouTube API Key Available?"}

    KeyCheck -->|"Yes (Full Track)"| YTSearch["🔎 YouTube Search API<br/>(Cached In Memory)"]
    YTSearch --> StreamFull["▶️ Full Audio Stream<br/>(YouTube Hidden Player)"]

    KeyCheck -->|"No (Preview)"| StreamPreview["▶️ 30s High-Quality Preview<br/>(Apple CDN Direct)"]

    StreamFull --> Lyrics["📜 Fetch Synced Lyrics<br/>(LRCLIB API)"]
    StreamPreview --> Lyrics

    StreamFull --> ColorExtract["🎨 Dominant Color Aura<br/>(Dynamic Palette Extraction)"]
    StreamPreview --> ColorExtract

    StreamFull --> QueueEnd{"Queue Finished?"}
    QueueEnd -->|"Autoplay Enabled"| Radio["📻 Music Director Radio<br/>(Matches Same Composer)"]
    Radio --> KeyCheck

    subgraph Native Android Shell
        StreamFull -.-> Service["📱 Foreground Audio Service<br/>WakeLock & Notification Bar"]
        Service -.-> LockScreen["🎛️ Lock Screen Controls & Seekbar"]
    end

    subgraph Listen Together
        StreamFull -.-> Party["👥 Supabase Realtime<br/>Broadcast Room Sync"]
    end
```

<br/>

## 🚀 Quick Start

Follow these steps to run Mimo Music locally on your development machine.

### Prerequisites
- **Node.js**: `v20.0.0` or higher ([Download Node.js](https://nodejs.org/))
- **Package Manager**: `npm` (bundled with Node) or `pnpm`
- **Git**: Installed on your system

### 1. Clone the Repository
```bash
git clone https://github.com/Bindu7729/mimo.git
cd mimo
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables (Optional)
Copy the example environment file to `.env.local`:
```bash
cp .env.example .env.local
```
Edit `.env.local` to configure:
```env
# Optional: Set a YouTube API key globally so all users have full-length audio without entering their own
NEXT_PUBLIC_YT_KEY=your_youtube_api_key_here

# Optional: Supabase configuration for "Listen Together" Party Mode
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

### 4. Start the Local Server
```bash
npm run dev
```
Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)**.

<br/>

<details>
<summary><b>🔑 How to Get a Free YouTube API Key (Unlocks Full Songs)</b></summary>
<br/>

By default, Mimo plays 30-second high-fidelity previews. Adding your own free Google YouTube Data API v3 key unlocks full songs:

1. Visit the **[Google Cloud Console](https://console.cloud.google.com/)** and create a new project (100% free, no credit card required).
2. Go to the **[APIs & Services Library](https://console.cloud.google.com/apis/library)** and search for **YouTube Data API v3**.
3. Click **Enable**.
4. Go to **[Credentials](https://console.cloud.google.com/apis/credentials)** → click **Create Credentials** → select **API Key**.
5. *(Recommended)* Under API restrictions, restrict the key to **YouTube Data API v3**.
6. In Mimo Music, open **Settings → Full songs (YouTube)**, paste your API key, click **Test**, and click **Save Settings**.

> 💡 *A standard free Google Cloud quota provides 10,000 units/day (~99 brand new song searches daily). Songs played previously are cached locally and consume 0 quota units!*  
> 📄 An illustrated walkthrough guide is included in [`docs/Mimo-YouTube-Setup.pdf`](docs/Mimo-YouTube-Setup.pdf).

</details>

<br/>

## 📱 Android App Build

Mimo can be packaged into a native Android APK using Capacitor and the included Android project.

```bash
# Export static web assets and compile the debug APK
npm run apk
# Output APK location:
# android/app/build/outputs/apk/debug/app-debug.apk
```

<details>
<summary><b>🛠️ Android Build Prerequisites & Commands</b></summary>
<br/>

### Prerequisites
- **JDK 21** installed and configured in your environment (`JAVA_HOME`).
- **Android Studio & Android SDK** installed.
- Configure `android/local.properties` with forward slashes pointing to your Android SDK:
  ```properties
  sdk.dir=C:/Users/<YourUsername>/AppData/Local/Android/Sdk
  ```

### Build Commands
| Command | Action |
|---|---|
| `npm run apk` | Static Next.js export + `cap sync` + Gradle build → standalone `.apk` |
| `npm run build:app` | Static Next.js export + `cap sync` only (skips Gradle build) |
| `npx cap open android` | Opens the native Android project in Android Studio |

### Native Android Features
- **Continuous Background Playback:** Plays music continuously with screen off via Android Foreground Media Service.
- **Rich MediaSession Notification:** Draggable progress seek bar, album cover art, previous/pause/next actions.
- **Hardware Back Button:** Closes open menus, player sheet, and dialogs before minimizing.
- **System Status Bar Synchronization:** Dynamic status bar tinting matching light or dark editorial themes.
- **Android Share Sheet:** Seamless JSON library backup export and import.

Native source code: [`android/app/src/main/java/com/mimo/music/`](android/app/src/main/java/com/mimo/music/)

</details>

<br/>

## 🧪 Automated Testing

Mimo Music includes a comprehensive unit test suite powered by **Vitest**:

```bash
# Run all unit tests
npm test

# Run tests in watch mode
npx vitest
```

**Test Coverage Highlights:**
- **Lyrics & Subtitles:** TTML parsing, word-level span timing synchronization, and fuzzy duration matching.
- **Color Extraction:** Vivid cover accent extraction and contrast safety algorithms.
- **Transliteration:** Indic script phonetic normalization (Telugu, Tamil, Hindi, Kannada, Malayalam).
- **Recommendation Engine:** Personalized *For You* feed mixing, deduplication, and artist ranking.
- **Audio Synchronization:** Real-time party mode with NTP-style clock drift filtering and room code validation.
- **Queue & Playback:** Zustand state machine managing play next, custom reordering, shuffle, repeat, and sleep timers.
- **Data Integrity:** Lossless library backup export, XSS payload filtering, and credential sanitization.

<br/>

## 🗺️ Project Structure

```text
mimo/
├── android/                 # Capacitor Android native project & Gradle build
├── app/                     # Next.js App Router pages
│   ├── account/             # Listening profile & statistics
│   ├── album/[id]/          # Album detail view & track listings
│   ├── artist/[id]/         # Artist profile, top tracks, and discography
│   ├── genre/               # Genre & mood shelf exploration
│   ├── library/             # User library (playlists, saved albums, artists)
│   ├── liked/               # Liked songs collection
│   ├── new/                 # New releases & trending charts
│   ├── party/               # Listen Together real-time synchronized rooms
│   ├── playlist/[id]/       # Custom user & imported playlist views
│   ├── replay/              # Monthly & yearly listening replay breakdown
│   ├── search/              # Real-time search with history & suggestions
│   ├── settings/            # API keys, theme selection, backup/restore
│   ├── globals.css          # Tailwind CSS styles & animation definitions
│   ├── layout.tsx           # Global shell (persistent player & navigation)
│   └── page.tsx             # Home feed & personalized shelves
├── components/              # Modular UI components
│   ├── Hero.tsx             # Hero section & featured banners
│   ├── LibraryGrid.tsx      # Spotify-style library item grid & context menus
│   ├── MadeForYou.tsx       # Daily Mix & personalized algorithmic shelves
│   ├── Nav.tsx              # Responsive sidebar (desktop) & tab bar (mobile)
│   ├── PartyMusic.tsx       # Real-time room chat, queue, & host controls
│   ├── PlayerBar.tsx        # Persistent audio player engine & now playing view
│   ├── Splash.tsx           # Animated launch screen
│   ├── SpotifyImport.tsx    # Spotify playlist import modal
│   └── TrackRow.tsx         # Track item row with play, favorite, & menu actions
├── docs/                    # Documentation, setup guides, and screenshots
│   ├── guide/               # Setup guide source files
│   ├── screenshots/         # Mobile and desktop application screenshots
│   └── Mimo-YouTube-Setup.pdf # Illustrated YouTube API setup guide
├── lib/                     # Business logic, state stores & API services
│   ├── api.ts               # Apple iTunes catalog & RSS chart fetcher
│   ├── artColor.ts          # Album art palette color extraction
│   ├── backup.ts            # Encrypted library backup & restore engine
│   ├── local.ts             # "Your Music" IndexedDB offline storage
│   ├── native.ts            # Capacitor native Android bridge
│   ├── party.ts             # Supabase Realtime broadcast & presence syncing
│   ├── radio.ts             # Music director based autoplay recommendation
│   ├── replay.ts            # Scrobble analytics & replay card generator
│   ├── store.ts             # Zustand state management for playback & queue
│   └── youtube.ts           # YouTube Data API video resolver & query cache
├── mimo-native/             # Standalone native Kotlin Android project
├── public/                  # PWA icons, manifest, and static assets
├── scripts/                 # App packaging & asset generation utilities
├── capacitor.config.ts      # Capacitor mobile configuration
└── package.json             # Project dependencies and script declarations
```

<br/>

## 🧪 Verification & Code Quality

The project includes built-in verification scripts covering state persistence, API parsers, audio fallback engines, and playlist operations:

```bash
# Type check TypeScript codebase
npx tsc --noEmit

# Run ESLint validation
npx eslint .

# Execute unit and logic test checks
for f in lib/*.check.ts; do npx tsx "$f"; done
```

<br/>

## 🔮 Future Enhancements

- [ ] **Custom Audio Equalizer & DSP:** 10-band graphic EQ with bass boost and virtualizer.
- [ ] **PWA Offline Audio Caching:** Service worker background caching for favorite streaming tracks.
- [ ] **Android Auto Support:** Media browser service integration for in-car dashboard playback.
- [ ] **Cross-Device Queue Remote:** Control desktop playback from your phone via Supabase Realtime.
- [ ] **Last.fm Scrobbling:** Native integration with Last.fm accounts for global scrobble tracking.
- [ ] **Collaborative Party Playlists:** Enable room participants to collaboratively add and vote on upcoming songs in Listen Together mode.

<br/>

## 👤 Author

**Bindu**

- **GitHub:** [@Bindu7729](https://github.com/Bindu7729)
- **Repository:** [https://github.com/Bindu7729/mimo](https://github.com/Bindu7729/mimo)

<br/>

## ⚖️ License & Disclaimer

This project is open-source and intended for **personal, educational, and research use**.

> **Disclaimer:** Mimo Music does not host, upload, or store any copyrighted audio or video files on its servers. All album artwork, metadata, and 30-second previews are provided by the public Apple iTunes Search API. Full-length audio streams are resolved via the official YouTube IFrame API with the user's personal API credentials. All trademarks, copyrights, and music rights belong to their respective owners and record labels.

<div align="center">
<br/>
<img src="app/icon.svg" width="32" alt="Mimo logo" />
<br/>
<sub>Crafted with passion · <b>Mimo Music</b> — Music, everywhere.</sub>
</div>

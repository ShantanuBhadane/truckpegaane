import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

/* ──────── Song Data ──────── */
const songs = [
  ["Govyachya Kinaryav", "Shubhangi Kedar, Pravin Koli, Rajneesh Patel"],
  ["Chand Tu Nabhatala Ni", "Swapnil Bandodkar"],
  ["Kitida Navyane", "Abhinay Berde & Arya Ambekar"],
  ["Kaakan", "Neha Rajpal, Shankar Mahadevan"],
  ["Love Fever", "Rajneesh Patel, Ek Number"],
  ["Tik Tik Vajate Dokyat", "Sonu Nigam, Sayali Pankaj"],
  ["Jau De Na Va", "Jayas Kumar, AV Prafullachandra"],
  ["Jagnyache Deva", "Swapnil Bandodkar"],
  ["Deva Sundar Jaga Madhye", "Prabuddha Lokhande, Amitraj"],
  ["Hi Vaat Door Jate", "Sandeep Khare, Salil Kulkarni"],
  ["Dhund Hawa", "Swapnil Bandodkar, Bela Shende"],
  ["Mala Ved Lagale Premache", "Swapnil Bandodkar, Shreya Ghoshal"],
  ["Yad Lagla", "Ajay Gogawale"],
  ["Zingaat", "Ajay Atul"],
  ["Gulabi Saadi", "Sanju Rathod"],
  ["Kadhi Tu", "Harshavardhan Wavre"],
  ["Mann Udhan Varyache", "Shankar Mahadevan"],
  ["Olya Sanjveli", "Shankar Mahadevan"],
  ["Gaarva", "Milind Ingale"],
  ["Saanjh Ye Gokuli", "Shankar Mahadevan, Shreya Ghoshal"],
  ["Chimb Bhijlele", "Shankar Mahadevan, Vaishali Samant"],
  ["Tu Tithe Asave", "Swapnil Bandodkar, Bela Shende"],
  ["Saavar Re Mana", "Swapnil Bandodkar"],
  ["Mala Sang Na", "Bela Shende, Swapnil Bandodkar"],
  ["Jeev Rangala", "Ajay Gogawale, Shreya Ghoshal"],
  ["Shukratara Mand Vara", "Arun Date, Sudha Malhotra"],
  ["Sunflower", "Post Malone, Swae Lee"]
].map(([title, artist], i) => ({
  id: i + 1,
  title,
  artist,
  src: `/audio/${String(i + 1).padStart(2, "0")}.mp3`,
}));

/* ──────── Truck Shayaris ──────── */
const shayaris = [
  "नाद नाही करायचा, नाव लक्षात ठेवायचं.",
  "जळणाऱ्यांनी जळत राहावं, आपण आपलं जगत राहावं.",
  "जगायचं आपल्या मनासारखं, बोलायचं लोकांच्या मनासारखं नाही.",
  "काळ बदलतो, माणसंही बदलतात.",
  "आपली वेळ येतेच, फक्त थोडा उशीर असतो.",
  "जिथे प्रेम असतं, तिथे हिशोब नसतो.",
  "मन मोठं असेल तर जग छोटं वाटतं.",
  "नशीब बदलायला वेळ लागतो, पण प्रयत्न थांबवायचे नसतात.",
  "हसत रहा, कारण रडवायला जग तयार आहे.",
  "आपण साधे आहोत, स्वस्त नाही.",
  "कायम कुणाचं नसतं, वेळ सगळ्यांची बदलते.",
  "जिंकायची घाई नाही, हरायची भीती नाही.",
  "मनात स्वप्नं असतील तर डोळ्यांना झोप नसते.",
  "लोक काय म्हणतील, याचा विचार केला तर लोकच म्हणत राहतील.",
  "आपली ओळख आपल्याच कर्माने होते.",
  "नातं मनापासून असेल तर अंतर काहीच नसतं.",
  "हिशोब नात्यांचा नसतो, आठवणींचा असतो.",
  "काही माणसं भेटतात आणि आयुष्य सुंदर करून जातात.",
  "जग सुंदर आहे, फक्त नजर सुंदर हवी.",
  "मन जिंकलं की जग जिंकलं.",
  "शांत राहा, वेळ सगळ्यांना उत्तर देते.",
  "स्वप्नं मोठी असली की वाटा आपोआप सापडतात.",
  "आपल्याला समजणारे कमी असले तरी चालतील, आपले असणारे खरे हवेत.",
  "आयुष्य छोटं आहे, मनापासून जगा.",
  "हसण्याचं कारण शोधू नका, हसत राहण्याचं कारण बना."
];

/* ──────── SVG Icons ──────── */
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
);
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
);
const PrevIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" /></svg>
);
const NextIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" /></svg>
);
const ShuffleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" />
    <polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" />
    <line x1="4" y1="4" x2="9" y2="9" />
  </svg>
);
const ListIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/* ──────── Live Counter Component ──────── */
function LiveCounter() {
  const [count, setCount] = useState(() => 400 + Math.floor(Math.random() * 300));

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(c => {
        const delta = Math.floor(Math.random() * 7) - 3;
        return Math.max(200, Math.min(999, c + delta));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="live-counter" title="Live drivers listening right now">
      <span className="pulse-dot" />
      <span className="counter-num">{count}</span>
      <span className="counter-label">on the highway</span>
    </div>
  );
}

/* ──────── System Clock Component ──────── */
function SystemClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      let h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, "0");
      const ampm = h >= 12 ? "pm" : "am";
      h = h % 12 || 12;
      setTime(`${h}:${m} ${ampm}`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const parts = time.split(" ");
  return (
    <div className="system-clock">
      <span className="clock-time">{parts[0]}</span>
      <span className="clock-ampm">{parts[1]}</span>
    </div>
  );
}

/* ──────── Shayari Ticker Component ──────── */
function ShayariTicker() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex(i => (i + 1) % shayaris.length);
        setFade(true);
      }, 400);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setFade(false);
    setTimeout(() => {
      setIndex(i => (i + 1) % shayaris.length);
      setFade(true);
    }, 300);
  };

  return (
    <div className="shayari-ticker" onClick={handleClick}>
      <span
        className="ticker-text"
        style={{
          opacity: fade ? 1 : 0,
          transform: fade ? "translateY(0)" : "translateY(8px)",
          transition: "opacity .4s, transform .4s",
        }}
      >
        {shayaris[index]}
      </span>
    </div>
  );
}

/* ──────── Chai Break Toast ──────── */
function ChaiToast({ visible, onDone }) {
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    if (visible) {
      setHiding(false);
      const timer = setTimeout(() => {
        setHiding(true);
        setTimeout(onDone, 300);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, onDone]);

  if (!visible) return null;

  return (
    <div className={`chai-toast ${hiding ? "hiding" : ""}`}>
      <span className="chai-toast-icon">☕</span>
      <div className="chai-toast-text">
        <h4>Bhai chai peeke aate hain! 🍵</h4>
        <p>2 minute ruka bhai...</p>
      </div>
    </div>
  );
}

/* ──────── Horn Flash Effect ──────── */
function HornFlash({ visible }) {
  if (!visible) return null;
  return <div className="horn-flash" />;
}

/* ──────── Cassette Mode Overlay ──────── */
function CassetteOverlay({ active }) {
  return (
    <>
      <div className={`cassette-overlay ${active ? "active" : ""}`} />
      {active && (
        <div className="cassette-label">
          <span className="cassette-reel">◉</span>
          90s Cassette Mode — Rewinding Memories
          <span className="cassette-reel">◉</span>
        </div>
      )}
    </>
  );
}

/* ──────── Playlist Panel ──────── */
function PlaylistPanel({ songs, current, onSelect, onClose }) {
  const activeRef = useRef(null);

  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [current]);

  return (
    <div className="playlist-modal" id="playlist-modal">
      <div className="playlist-header">
        <div className="playlist-title-wrap">
          <span className="playlist-icon">🎵</span>
          <div>
            <h3 className="playlist-title">Truck Driver ki Playlist</h3>
            <span className="playlist-subtitle">{songs.length} Tracks</span>
          </div>
        </div>
        <button className="close-btn" onClick={onClose} aria-label="Close Playlist">
          <CloseIcon />
        </button>
      </div>
      <div className="playlist-divider" />
      <div className="playlist-tracks" id="playlist-tracks">
        {songs.map((song, idx) => (
          <button
            className={`track-row ${idx === current ? "active" : ""}`}
            key={song.id}
            ref={idx === current ? activeRef : null}
            onClick={() => onSelect(idx)}
          >
            <span className="row-index">{song.id}</span>
            <span className="row-title">{song.title}</span>
            <span className="row-artist">{song.artist}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ──────── Main App ──────── */
function App() {
  const audio = useRef(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [cassetteMode, setCassetteMode] = useState(false);
  const [showChai, setShowChai] = useState(false);
  const [hornFlash, setHornFlash] = useState(false);

  const track = songs[current];

  // Load and play track
  useEffect(() => {
    if (!audio.current) return;
    audio.current.load();
    if (playing) audio.current.play().catch(() => setPlaying(false));
  }, [current]);

  // Toggle play/pause
  const togglePlay = useCallback(async () => {
    if (!audio.current) return;
    if (playing) {
      audio.current.pause();
      setPlaying(false);
    } else {
      try {
        await audio.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  }, [playing]);

  // Next / Previous
  const next = useCallback(() => {
    if (shuffle) return setCurrent(Math.floor(Math.random() * songs.length));
    setCurrent(i => (i + 1) % songs.length);
  }, [shuffle]);

  const prev = useCallback(() => {
    setCurrent(i => (i - 1 + songs.length) % songs.length);
  }, []);

  // Select from playlist
  const selectTrack = useCallback((idx) => {
    setCurrent(idx);
    setPlaying(true);
  }, []);

  // Format time
  const fmt = (s) => {
    if (!Number.isFinite(s)) return "0:00";
    return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
  };

  // Seek
  const handleSeek = (e) => {
    const v = +e.target.value;
    setProgress(v);
    if (audio.current && duration) audio.current.currentTime = (duration * v) / 100;
  };

  // Horn
  const hornAudioRef = useRef(typeof Audio !== "undefined" ? new Audio("/audio/horn.mp3") : null);

  const handleHorn = () => {
    if (hornAudioRef.current) {
      hornAudioRef.current.currentTime = 0;
      hornAudioRef.current.play().catch(e => console.log("Horn error:", e));
    }
    setHornFlash(true);
    setTimeout(() => setHornFlash(false), 400);
  };

  // Chai break
  const handleChai = useCallback(() => {
    if (playing) {
      audio.current?.pause();
      setPlaying(false);
    }
    setShowChai(true);
  }, [playing]);

  const handleChaiDone = useCallback(() => {
    setShowChai(false);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === "INPUT") return;
      switch (e.key.toLowerCase()) {
        case " ":
          e.preventDefault();
          togglePlay();
          break;
        case "n":
          next();
          break;
        case "p":
          prev();
          break;
        case "s":
          setShuffle(v => !v);
          break;
        case "l":
          setShowPlaylist(v => !v);
          break;
        case "h":
          handleHorn();
          break;
        case "t":
          handleChai();
          break;
        case "c":
          setCassetteMode(v => !v);
          break;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [togglePlay, next, prev, handleChai]);

  return (
    <>
      {/* Background */}
      <div className="viewport-bg">
        <img src="/images/truck-background.png" alt="Truck Background" className="bg-image" />
        <div className="bg-overlay" />
      </div>

      {/* App Container */}
      <main className="app-container">
        {/* Top Status: Live Counter & Clock */}
        <LiveCounter />
        <SystemClock />

        {/* Playlist Panel */}
        {showPlaylist && (
          <PlaylistPanel
            songs={songs}
            current={current}
            onSelect={selectTrack}
            onClose={() => setShowPlaylist(false)}
          />
        )}

        {/* Shayari Ticker */}
        <ShayariTicker />

        {/* Player Bar */}
        <div className="player-bar" id="player-bar">
          {/* Album Art */}
          <div className="album-art-container">
            <div className={`album-art-wrap ${playing ? "spinning" : ""}`}>
              <img src="/images/truck-background.png" alt="Album Cover" />
              <div className="vinyl-hole" />
            </div>
          </div>

          {/* Track Info + Progress */}
          <div className="player-middle">
            <div className="track-meta">
              <span className="track-title" id="track-title">{track.title}</span>
              <span className="track-artist" id="track-artist">{track.artist}</span>
            </div>
            <div className="progress-row">
              <div className="progress-container">
                <input
                  type="range"
                  className="progress-bar"
                  id="progress-bar"
                  min="0"
                  max="100"
                  step="0.1"
                  value={progress}
                  onChange={handleSeek}
                  aria-label="Track Progress"
                />
                <div
                  className="progress-fill"
                  id="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="time-display" id="time-display">
                {fmt((duration * progress) / 100)} / {fmt(duration)}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="player-controls">
            {/* Horn */}
            <button
              className="control-btn horn-btn"
              onClick={handleHorn}
              title="Horn OK Please! (H)"
            >
              🎺
            </button>

            {/* Cassette */}
            <button
              className={`control-btn cassette-btn ${cassetteMode ? "tape-active" : ""}`}
              onClick={() => setCassetteMode(v => !v)}
              title="90s Cassette Mode (C)"
            >
              📼
            </button>

            {/* Chai */}
            <button
              className={`control-btn chai-btn ${showChai ? "brewing" : ""}`}
              onClick={handleChai}
              title="Chai Break! (T)"
            >
              ☕
            </button>

            {/* Shuffle */}
            <button
              className={`control-btn shuffle-btn-control ${shuffle ? "active" : ""}`}
              onClick={() => setShuffle(v => !v)}
              title="Shuffle (S)"
              id="btn-shuffle"
            >
              <ShuffleIcon />
            </button>

            {/* Previous */}
            <button className="control-btn" onClick={prev} title="Previous (P)" id="btn-prev">
              <PrevIcon />
            </button>

            {/* Play/Pause */}
            <button
              className="play-pause-btn"
              onClick={togglePlay}
              title="Play / Pause (Space)"
              id="btn-play-pause"
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>

            {/* Next */}
            <button className="control-btn" onClick={next} title="Next (N)" id="btn-next">
              <NextIcon />
            </button>

            {/* Playlist Toggle */}
            <button
              className="control-btn"
              onClick={() => setShowPlaylist(v => !v)}
              title="Playlist Queue (L)"
              id="btn-playlist"
            >
              <ListIcon />
            </button>
          </div>
        </div>

        {/* Hidden Audio Element */}
        <audio
          ref={audio}
          src={track.src}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) =>
            setProgress(duration ? (e.currentTarget.currentTime / duration) * 100 : 0)
          }
          onEnded={next}
        />
      </main>

      {/* Overlays */}
      <HornFlash visible={hornFlash} />
      <ChaiToast visible={showChai} onDone={handleChaiDone} />
      <CassetteOverlay active={cassetteMode} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

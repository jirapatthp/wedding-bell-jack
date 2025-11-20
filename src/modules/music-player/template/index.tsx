"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [volume, setVolume] = useState(70);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    // โหลด YouTube IFrame API
    if (!document.getElementById("youtube-api-script")) {
      const tag = document.createElement("script");
      tag.id = "youtube-api-script";
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }

    // สร้าง player เมื่อ API พร้อม
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("ytplayer", {
        height: "0",
        width: "0",
        videoId: "hRe8aqnkNx8",
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: "hRe8aqnkNx8",
          controls: 0,
        },
        events: {
          onReady: () => {
            console.log("YouTube Player is ready!");
            setIsReady(true);
            playerRef.current.setVolume(volume);
          },
          onStateChange: (event: any) => {
            const playing = event.data === window.YT.PlayerState.PLAYING;
            setIsPlaying(playing);
          },
        },
      });
    };

    // ถ้า YT API โหลดแล้ว ให้เรียกทันที
    if (window.YT && window.YT.Player) {
      window.onYouTubeIframeAPIReady();
    }
  }, []);

  const handlePlay = () => {
    console.log("Play button clicked!");
    if (playerRef.current && isReady) {
      playerRef.current.playVideo();
    }
  };

  const handlePause = () => {
    console.log("Pause button clicked!");
    if (playerRef.current && isReady) {
      playerRef.current.pauseVideo();
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (playerRef.current && isReady) {
      playerRef.current.setVolume(newVolume);
    }
  };

  return (
    <>
      {/* YouTube Player (ซ่อนอยู่) */}
      <div
        id="ytplayer"
        style={{
          opacity: 0,
          pointerEvents: "none",
          position: "absolute",
          left: "-9999px",
        }}
      />

      {/* Music Control Panel */}
      <div className="fixed top-4 right-4 z-50 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-4 min-w-[280px]">
        <div className="flex flex-col gap-3">
          {/* Title */}
          <div className="text-center">
            <p className="text-sm font-semibold text-pink-600">
              🎵 Wedding Music
            </p>
            <p className="text-xs text-gray-500">Bell & Jack's Theme</p>
          </div>

          {/* Play/Pause Buttons */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handlePlay}
              disabled={!isReady}
              className="flex-1 py-3 bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-xl font-medium transition-all transform hover:scale-105 active:scale-95 shadow-md"
            >
              ▶ Play
            </button>
            <button
              type="button"
              onClick={handlePause}
              disabled={!isReady}
              className="flex-1 py-3 bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-xl font-medium transition-all transform hover:scale-105 active:scale-95 shadow-md"
            >
              ⏸ Pause
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3">
            <span className="text-xl">🔊</span>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
            <span className="text-xs text-gray-600 w-10 text-right">
              {volume}%
            </span>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center justify-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                isPlaying ? "bg-green-500 animate-pulse" : "bg-gray-400"
              }`}
            />
            <span className="text-xs text-gray-500">
              {!isReady ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

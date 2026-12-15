import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface VideoPlayerProps {
  videoSrc: string;
  posterSrc?: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoSrc, posterSrc }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-[#1E2C25] bg-[#111815] group">
      <div className="relative aspect-video w-full bg-[#0A0F0D] flex items-center justify-center">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          className="w-full h-full object-cover cursor-pointer"
          loop
          playsInline
          muted={isMuted}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onClick={togglePlay}
        />

        {/* Play / Pause Center Control */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause PitchLink promo video' : 'Play PitchLink promo video'}
          className={`absolute inset-0 flex items-center justify-center bg-[#0A0F0D]/40 transition-opacity duration-200 cursor-pointer ${
            isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
          }`}
        >
          <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-[#0A0F0D] flex items-center justify-center shadow-lg transition-transform duration-150 group-hover:scale-105">
            {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
          </span>
        </button>

        {/* Mute Toggle Bar */}
        <div className="absolute bottom-4 right-4 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMute();
            }}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="w-10 h-10 rounded-lg bg-[#0A0F0D]/80 backdrop-blur-md border border-[#1E2C25] flex items-center justify-center text-white hover:border-[#22C55E] hover:text-[#22C55E] transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>

      {/* Clean Caption Strip Below Video */}
      <div className="px-5 py-4 border-t border-[#1E2C25] flex flex-wrap items-center justify-between gap-3 text-xs text-[#A3B3AB]">
        <span className="font-medium text-white">
          PitchLink Platform Film · Players &amp; Facility Partners
        </span>
        <span className="font-mono text-[#22C55E]">
          {isPlaying ? 'Playing' : 'Click to play'}
        </span>
      </div>
    </div>
  );
};

export default VideoPlayer;

// RedFlix IPTV Player - HLS.js Integration
import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js/dist/hls.min.js';
import { 
  PlayIcon as Play, 
  Volume2Icon as Volume2, 
  VolumeXIcon as VolumeX, 
  MaximizeIcon as Maximize, 
  MinimizeIcon as Minimize, 
  SettingsIcon as Settings, 
  Loader2Icon as Loader2,
  AlertCircleIcon as AlertCircle,
  PictureInPictureIcon as PictureInPicture
} from './Icons';
import { PauseIcon as Pause } from './Icons';

interface IPTVPlayerProps {
  streamUrl: string;
  title?: string;
  onClose?: () => void;
}

export function IPTVPlayer({ streamUrl, title, onClose }: IPTVPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quality, setQuality] = useState<string>('auto');
  const [showSettings, setShowSettings] = useState(false);
  const controlsTimeoutRef = useRef<any>(null);

  useEffect(() => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    setLoading(true);
    setError(null);

    // Check if HLS is supported
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 90
      });

      hlsRef.current = hls;

      hls.loadSource(streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log('✅ HLS manifest parsed successfully');
        setLoading(false);
        video.play().catch(err => {
          console.log('Autoplay prevented:', err);
          setIsPlaying(false);
        });
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error('❌ HLS Error:', data);
        
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              console.log('Network error, trying to recover...');
              setError('Erro de rede. Tentando reconectar...');
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              console.log('Media error, trying to recover...');
              setError('Erro de mídia. Tentando reconectar...');
              hls.recoverMediaError();
              break;
            default:
              setError('Erro fatal ao reproduzir o stream');
              setLoading(false);
              break;
          }
        }
      });

    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS support (Safari, iOS)
      video.src = streamUrl;
      
      video.addEventListener('loadedmetadata', () => {
        console.log('✅ Native HLS loaded');
        setLoading(false);
        video.play().catch(err => {
          console.log('Autoplay prevented:', err);
          setIsPlaying(false);
        });
      });

      video.addEventListener('error', () => {
        setError('Erro ao reproduzir o stream');
        setLoading(false);
      });
    } else {
      setError('HLS não é suportado neste navegador');
      setLoading(false);
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [streamUrl]);

  // Auto-hide controls
  useEffect(() => {
    if (showControls && isPlaying) {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
      
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }

    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [showControls, isPlaying]);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    
    const newVolume = parseInt(e.target.value);
    videoRef.current.volume = newVolume / 100;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current?.parentElement?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handlePictureInPicture = async () => {
    if (!videoRef.current) return;
    
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (err) {
      console.error('PiP error:', err);
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
  };

  return (
    <div 
      className="relative w-full h-full bg-black"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full h-full"
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-[#E50914] animate-spin" />
            <p className="text-white">Carregando stream...</p>
          </div>
        </div>
      )}

      {/* Error Overlay */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90">
          <div className="flex flex-col items-center gap-4 p-8 bg-red-900/20 border border-red-500 rounded-lg">
            <AlertCircle className="w-12 h-12 text-red-500" />
            <p className="text-white text-center">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-[#E50914] text-white rounded-lg hover:bg-[#E50914]/90 transition"
            >
              Tentar Novamente
            </button>
          </div>
        </div>
      )}

      {/* Controls */}
      <div
        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Title */}
        {title && (
          <div className="absolute top-4 left-4 right-4">
            <h3 className="text-white text-lg md:text-xl font-bold drop-shadow-lg">
              {title}
            </h3>
          </div>
        )}

        {/* Control Buttons */}
        <div className="flex items-center justify-between gap-4">
          {/* Left Controls */}
          <div className="flex items-center gap-3">
            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className="text-white hover:text-[#E50914] transition p-2 rounded-full hover:bg-white/10"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 md:w-8 md:h-8" />
              ) : (
                <Play className="w-6 h-6 md:w-8 md:h-8 fill-white" />
              )}
            </button>

            {/* Volume */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMute}
                className="text-white hover:text-[#E50914] transition p-2 rounded-full hover:bg-white/10"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-5 h-5 md:w-6 md:h-6" />
                ) : (
                  <Volume2 className="w-5 h-5 md:w-6 md:h-6" />
                )}
              </button>
              
              {/* Volume Slider - Desktop only */}
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                className="hidden md:block w-20 accent-[#E50914]"
              />
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Picture in Picture */}
            <button
              onClick={handlePictureInPicture}
              className="text-white hover:text-[#E50914] transition p-2 rounded-full hover:bg-white/10"
              aria-label="Picture in Picture"
            >
              <PictureInPicture className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            {/* Settings */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="text-white hover:text-[#E50914] transition p-2 rounded-full hover:bg-white/10"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-[#E50914] transition p-2 rounded-full hover:bg-white/10"
              aria-label="Fullscreen"
            >
              {isFullscreen ? (
                <Minimize className="w-5 h-5 md:w-6 md:h-6" />
              ) : (
                <Maximize className="w-5 h-5 md:w-6 md:h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="absolute bottom-20 right-4 bg-black/95 border border-gray-700 rounded-lg p-4 min-w-[200px]">
            <h4 className="text-white font-bold mb-3">Configurações</h4>
            <div className="space-y-2">
              <div>
                <label className="text-gray-400 text-sm">Qualidade</label>
                <select
                  value={quality}
                  onChange={(e) => setQuality(e.target.value)}
                  className="w-full bg-gray-800 text-white px-3 py-2 rounded mt-1"
                >
                  <option value="auto">Auto</option>
                  <option value="1080p">1080p</option>
                  <option value="720p">720p</option>
                  <option value="480p">480p</option>
                  <option value="360p">360p</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Close Button */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 bg-black/80 text-white px-4 py-2 rounded-full hover:bg-black transition"
        >
          ✕ Fechar
        </button>
      )}
    </div>
  );
}

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Play, Plus, Info, Volume2, VolumeX, ChevronRight, Star, Clapperboard, Flame, Sparkles, Coffee, Ghost, X, Pause, Maximize, Minimize, SkipBack, SkipForward, Settings } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || window.webkitAudioContext)() : null;

const useSoundEffect = () => {
  const playClick = useCallback(() => {
    if (!audioContext) return;
    if (audioContext.state === 'suspended') audioContext.resume();
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(2400, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1800, audioContext.currentTime + 0.03);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3000, audioContext.currentTime);
    
    gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.08);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.08);
  }, []);

  const playHover = useCallback(() => {
    if (!audioContext) return;
    if (audioContext.state === 'suspended') audioContext.resume();
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
    
    gainNode.gain.setValueAtTime(0.03, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.05);
  }, []);

  const playSuccess = useCallback(() => {
    if (!audioContext) return;
    if (audioContext.state === 'suspended') audioContext.resume();
    
    [0, 0.1].forEach((delay, i) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.connect(gain);
      gain.connect(audioContext.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 0 ? 800 : 1200, audioContext.currentTime + delay);
      gain.gain.setValueAtTime(0.1, audioContext.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + delay + 0.15);
      osc.start(audioContext.currentTime + delay);
      osc.stop(audioContext.currentTime + delay + 0.15);
    });
  }, []);

  return { playClick, playHover, playSuccess };
};

const MOVIES = [
  {
    id: 1,
    title: "Cyberpunk: Edgerunners",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1600",
    rating: 8.9,
    year: "2022",
    duration: "10 Bölüm",
    mood: "energetic",
    category: "Anime",
    videoUrl: "https://www.youtube.com/embed/dBdeEbOonOU?autoplay=1",
    description: "Hırs ve yozlaşmanın esir aldığı bir gelecekte, sokaklarda hayatta kalmaya çalışan bir gencin hikayesi."
  },
  {
    id: 2,
    title: "Interstellar",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1600",
    rating: 8.7,
    year: "2014",
    duration: "2s 49dk",
    mood: "thoughtful",
    category: "Bilim Kurgu",
    videoUrl: "https://www.youtube.com/embed/zSWdZVtXT7E?autoplay=1",
    description: "İnsanlığın geleceği tehlikedeyken, bir grup astronot yeni bir yaşam alanı bulmak için galaksiler arası yolculuğa çıkar."
  },
  {
    id: 3,
    title: "The Bear",
    image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=1600",
    rating: 8.8,
    year: "2023",
    duration: "2 Sezon",
    mood: "intense",
    category: "Drama",
    videoUrl: "https://www.youtube.com/embed/dBdeEbOonOU?autoplay=1",
    description: "Genç ve yetenekli bir şef, ailesinin sandviç dükkanını devralmak için Chicago'ya döner."
  },
  {
    id: 4,
    title: "Blade Runner 2049",
    image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=1600",
    rating: 8.0,
    year: "2017",
    duration: "2s 44dk",
    mood: "thoughtful",
    category: "Bilim Kurgu",
    videoUrl: "https://www.youtube.com/embed/dBdeEbOonOU?autoplay=1",
    description: "Yeni bir blade runner, toplumdan geriye kalanları kaosa sürükleyebilecek uzun süredir saklı olan bir sırrı açığa çıkarır."
  },
  {
    id: 5,
    title: "Dune",
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=1600",
    rating: 8.0,
    year: "2021",
    duration: "2s 35dk",
    mood: "epic",
    category: "Bilim Kurgu",
    videoUrl: "https://www.youtube.com/embed/dBdeEbOonOU?autoplay=1",
    description: "Çöl gezegeni Arrakis'in kontrolü için verilen destansı mücadele."
  }
];

const MOODS = [
  { id: 'all', label: 'Tümü', icon: Clapperboard },
  { id: 'energetic', label: 'Enerjik', icon: Flame },
  { id: 'thoughtful', label: 'Düşünceli', icon: Sparkles },
  { id: 'intense', label: 'Yoğun', icon: Coffee },
  { id: 'epic', label: 'Epik', icon: Ghost },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { playClick, playHover } = useSoundEffect();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "bg-aurora-900/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-12">
          <h1 className="text-3xl font-display font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-aurora-glow to-aurora-magenta">
            AURORA
          </h1>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            {['Kesfet', 'Diziler', 'Filmler', 'Populer', 'Listem'].map((item) => (
              <a 
                key={item} 
                href="#" 
                onClick={playClick}
                onMouseEnter={playHover}
                className="hover:text-aurora-glow transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={playClick} onMouseEnter={playHover} className="focus:outline-none">
            <Search className="w-5 h-5 text-white/70 hover:text-white cursor-pointer transition-colors" />
          </button>
          <button onClick={playClick} onMouseEnter={playHover} className="focus:outline-none">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-aurora-glow to-aurora-magenta p-[2px] hover:scale-110 transition-transform">
              <div className="w-full h-full rounded-full bg-aurora-900 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

const CustomVideoPlayer = ({ url, onClose, movie }) => {
  const { playClick, playSuccess } = useSoundEffect();
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const progressRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [buffered, setBuffered] = useState(0);
  const hideControlsTimer = useRef(null);

  const isYouTube = url.includes('youtube.com') || url.includes('youtu.be');

  useEffect(() => {
    const resetTimer = () => {
      setShowControls(true);
      clearTimeout(hideControlsTimer.current);
      hideControlsTimer.current = setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3000);
    };
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', resetTimer);
      container.addEventListener('touchstart', resetTimer);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', resetTimer);
        container.removeEventListener('touchstart', resetTimer);
      }
      clearTimeout(hideControlsTimer.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || isYouTube) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      if (video.buffered.length > 0) {
        setBuffered((video.buffered.end(video.buffered.length - 1) / video.duration) * 100);
      }
    };
    const handleLoadedMetadata = () => {
      setDuration(video.duration);
      setIsLoading(false);
    };
    const handleWaiting = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);
    const handleEnded = () => { setIsPlaying(false); playSuccess(); };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('waiting', handleWaiting);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('waiting', handleWaiting);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('ended', handleEnded);
    };
  }, [isYouTube, playSuccess]);

  const togglePlay = () => {
    playClick();
    if (isYouTube) return;
    const video = videoRef.current;
    if (video) {
      if (isPlaying) video.pause();
      else video.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleProgressClick = (e) => {
    if (isYouTube) return;
    playClick();
    const rect = progressRef.current.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const video = videoRef.current;
    if (video) {
      video.currentTime = pos * duration;
      setCurrentTime(pos * duration);
    }
  };

  const toggleMute = () => {
    playClick();
    if (isYouTube) return;
    setIsMuted(!isMuted);
    if (videoRef.current) videoRef.current.muted = !isMuted;
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const toggleFullscreen = () => {
    playClick();
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) containerRef.current.requestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  };

  const skip = (seconds) => {
    playClick();
    if (isYouTube || !videoRef.current) return;
    videoRef.current.currentTime = Math.min(Math.max(0, videoRef.current.currentTime + seconds), duration);
  };

  const formatTime = (time) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
    >
      <div 
        ref={containerRef}
        className="relative w-full h-full flex items-center justify-center overflow-hidden group"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-full max-w-[100vw] max-h-[100vh]"
        >
          {isYouTube ? (
            <iframe 
              src={url} 
              className="w-full h-full" 
              allow="autoplay; fullscreen; encrypted-media" 
              title="Video Player" 
            />
          ) : (
            <video
              ref={videoRef}
              src={url}
              className="w-full h-full object-contain bg-black"
              autoPlay
              playsInline
              volume={volume}
              muted={isMuted}
            />
          )}

          {isLoading && !isYouTube && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="w-16 h-16 border-4 border-aurora-glow/30 border-t-aurora-glow rounded-full animate-spin" />
            </div>
          )}

          <AnimatePresence>
            {showControls && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 pointer-events-none"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 pointer-events-none" />

                <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between pointer-events-auto">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => { playClick(); onClose(); }}
                      className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all hover:scale-110"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    {movie && (
                      <div className="ml-4">
                        <h2 className="text-xl font-display font-bold">{movie.title}</h2>
                        <p className="text-sm text-white/60">{movie.category} - {movie.year}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all">
                      <Settings className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {!isYouTube && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
                    <div className="flex items-center gap-8">
                      <button
                        onClick={() => skip(-10)}
                        className="p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all hover:scale-110"
                      >
                        <SkipBack className="w-6 h-6" />
                      </button>
                      <button
                        onClick={togglePlay}
                        className="w-20 h-20 rounded-full bg-aurora-glow/90 hover:bg-aurora-glow flex items-center justify-center transition-all hover:scale-110 shadow-[0_0_40px_rgba(56,189,248,0.5)]"
                      >
                        {isPlaying ? (
                          <Pause className="w-8 h-8 text-aurora-900" />
                        ) : (
                          <Play className="w-8 h-8 text-aurora-900 ml-1" />
                        )}
                      </button>
                      <button
                        onClick={() => skip(10)}
                        className="p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all hover:scale-110"
                      >
                        <SkipForward className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                )}

                {!isYouTube && (
                  <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-auto">
                    <div 
                      ref={progressRef}
                      onClick={handleProgressClick}
                      className="relative h-1.5 bg-white/20 rounded-full cursor-pointer group/progress mb-4 overflow-hidden"
                    >
                      <div 
                        className="absolute inset-y-0 left-0 bg-white/30 rounded-full"
                        style={{ width: `${buffered}%` }}
                      />
                      <div 
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-aurora-glow to-aurora-magenta rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                      <div 
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity"
                        style={{ left: `calc(${progress}% - 8px)` }}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={togglePlay}
                          className="p-2 rounded-lg hover:bg-white/10 transition-all"
                        >
                          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        </button>
                        <button
                          onClick={toggleMute}
                          className="p-2 rounded-lg hover:bg-white/10 transition-all"
                        >
                          {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.01"
                          value={volume}
                          onChange={handleVolumeChange}
                          className="w-20 h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                        />
                        <span className="text-sm text-white/70 font-mono">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={toggleFullscreen}
                          className="p-2 rounded-lg hover:bg-white/10 transition-all"
                        >
                          {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

const MovieCard = ({ movie, onPlay }) => {
  const { playClick, playHover } = useSoundEffect();
  
  return (
    <motion.div
      whileHover={{ y: -10 }}
      onHoverStart={playHover}
      className="group relative flex-shrink-0 w-[280px] h-[400px] rounded-2xl overflow-hidden glass cursor-pointer"
    >
      <img 
        src={movie.image} 
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-aurora-900 via-aurora-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] uppercase tracking-widest bg-aurora-glow/20 text-aurora-glow px-2 py-1 rounded-md border border-aurora-glow/30">
            {movie.category}
          </span>
          <div className="flex items-center gap-1 text-xs text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            {movie.rating}
          </div>
        </div>
        <h3 className="text-xl font-display font-bold mb-2 leading-tight">
          {movie.title}
        </h3>
        <div className="flex items-center gap-3 text-xs text-white/60 mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <span>{movie.year}</span>
          <span>-</span>
          <span>{movie.duration}</span>
        </div>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity delay-75">
          <button 
            onClick={() => { playClick(); onPlay(movie); }}
            className="flex-1 bg-white text-aurora-900 py-2 rounded-lg font-bold text-sm hover:bg-aurora-glow transition-colors"
          >
            Izle
          </button>
          <button 
            onClick={playClick}
            className="p-2 glass rounded-lg hover:bg-white/20 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Hero = ({ onPlay }) => {
  const featured = MOVIES[0];
  const [isMuted, setIsMuted] = useState(true);
  const { playClick, playHover } = useSoundEffect();

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={featured.image} 
          className="w-full h-full object-cover scale-105"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-aurora-900 via-aurora-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-aurora-900 via-transparent to-transparent" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold tracking-widest uppercase border border-white/20">
              Haftanin Favorisi
            </span>
            <div className="flex items-center gap-1 text-aurora-glow">
              <Flame className="w-4 h-4 fill-current" />
              <span className="text-xs font-bold">Trendlerde #1</span>
            </div>
          </div>
          <h1 className="text-7xl md:text-8xl font-display font-extrabold mb-6 leading-[0.9] tracking-tighter">
            {featured.title}
          </h1>
          <p className="text-lg text-white/70 mb-8 max-w-lg leading-relaxed">
            {featured.description}
          </p>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => { playClick(); onPlay(featured); }}
              onMouseEnter={playHover}
              className="flex items-center gap-3 bg-white text-aurora-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-aurora-glow hover:scale-105 transition-all active:scale-95"
            >
              <Play className="w-6 h-6 fill-current" />
              Hemen Izle
            </button>
            <button 
              onClick={playClick}
              onMouseEnter={playHover}
              className="flex items-center gap-3 glass px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              <Info className="w-6 h-6" />
              Detaylar
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 right-12 flex items-center gap-4">
        <button 
          onClick={() => { playClick(); setIsMuted(!isMuted); }}
          className="p-4 glass rounded-full hover:bg-white/10 transition-colors"
        >
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
};

const MoodSection = ({ selectedMood, setSelectedMood }) => {
  const { playClick, playHover } = useSoundEffect();
  
  return (
    <div className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Su an nasil hissediyorsun?</h2>
            <p className="text-white/50">Ruh haline en uygun hikayeyi senin icin bulalim.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {MOODS.map((mood) => {
              const Icon = mood.icon;
              return (
                <button
                  key={mood.id}
                  onClick={() => { playClick(); setSelectedMood(mood.id); }}
                  onMouseEnter={playHover}
                  className={cn(
                    "flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all border",
                    selectedMood === mood.id 
                      ? "bg-aurora-glow text-aurora-900 border-aurora-glow scale-105 shadow-[0_0_20px_rgba(56,189,248,0.3)]" 
                      : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/20"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {mood.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [selectedMood, setSelectedMood] = useState('all');
  const [playingMovie, setPlayingMovie] = useState(null);
  const { playClick, playHover } = useSoundEffect();

  const filteredMovies = selectedMood === 'all' 
    ? MOVIES 
    : MOVIES.filter(m => m.mood === selectedMood);

  return (
    <div className="min-h-screen aurora-mesh">
      <Navbar />
      <Hero onPlay={setPlayingMovie} />
      
      <main className="relative z-10 -mt-32 pb-24">
        <MoodSection selectedMood={selectedMood} setSelectedMood={setSelectedMood} />

        <div className="px-6 max-w-7xl mx-auto overflow-visible">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3">
              Kesfet <ChevronRight className="w-6 h-6 text-aurora-glow" />
            </h3>
          </div>
          
          <div className="flex gap-8 overflow-x-auto pb-12 no-scrollbar scroll-smooth">
            <AnimatePresence mode="popLayout">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} onPlay={setPlayingMovie} />
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-12 px-6 max-w-7xl mx-auto">
           <h3 className="text-2xl font-display font-bold mb-8">Populer Kategoriler</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Aksiyon', 'Bilim Kurgu', 'Belgesel', 'Gerilim'].map((cat, idx) => (
                <div 
                  key={cat} 
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="h-40 glass rounded-3xl p-8 flex flex-col justify-end group cursor-pointer hover:bg-aurora-glow transition-all duration-500 overflow-hidden relative"
                >
                  <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-aurora-glow/10 rounded-full blur-3xl group-hover:bg-white/20" />
                  <span className="text-xl font-bold group-hover:text-aurora-900 transition-colors z-10">{cat}</span>
                </div>
              ))}
           </div>
        </div>
      </main>

      <AnimatePresence>
        {playingMovie && (
          <CustomVideoPlayer 
            url={playingMovie.videoUrl} 
            movie={playingMovie}
            onClose={() => setPlayingMovie(null)} 
          />
        )}
      </AnimatePresence>

      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-aurora-glow to-aurora-magenta mb-2">
              AURORA
            </h2>
            <p className="text-white/40 text-sm">2025 Aurora Streaming. Tum Haklari Saklidir.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

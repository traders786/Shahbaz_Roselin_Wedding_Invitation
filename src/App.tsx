import { useEffect, useRef, useState } from 'react';
import weddingSongUrl from './assets/wedding-song.mp3';
import { OpeningCover } from './components/OpeningCover';
import { MaroonPetals } from './components/MaroonPetals';
import { HeroSection } from './components/HeroSection';
import { ScratchReveal } from './components/ScratchReveal';
import { CountdownSection } from './components/CountdownSection';
import { CelebrationsTimeline } from './components/CelebrationsTimeline';
import { VenueSection } from './components/VenueSection';
import { ClosingSection } from './components/ClosingSection';

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Lock body scroll until invitation is opened
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.45;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.45;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8eedc] text-[#4c241f]">
      <audio
        ref={audioRef}
        src={weddingSongUrl}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <OpeningCover isOpen={isOpened} onOpen={handleOpenInvitation} />

      {isOpened && <MaroonPetals />}

      <HeroSection isPlaying={isPlaying} onToggleMusic={handleToggleMusic} />

      <main>
        <ScratchReveal />
        <CountdownSection />
        <CelebrationsTimeline />
        <VenueSection />
      </main>

      <ClosingSection />
    </div>
  );
}

export default App;

import { useEffect, useRef, useState } from 'react';

const PlayAudio: React.FC<{ scope: number }> = ({ scope }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentSrc, setCurrentSrc] = useState<string>("");

  // Define your audio files for each scope
  const audioFiles: string[] = [
    '/audio/money_earn.wav', // For scope 1
    '/audio/watering.wav', // For scope 2
    '/audio/fail.wav', // For scope 2
    '/audio/mute.wav', // For mute
  ];
  useEffect(() => {
    const audioElement = audioRef.current;
    if (audioElement) {
      const newSrc = audioFiles[scope];
      if (newSrc !== currentSrc) {
        audioElement.pause();
        audioElement.src = newSrc;
        setCurrentSrc(newSrc);
        audioElement.volume = 0.3;
        const handleCanPlay = () => {
          audioElement.play().catch((e) => {
            console.error("Audio playback failed:", e);
          });
        };
        audioElement.addEventListener('canplay', handleCanPlay);
        return () => {
          audioElement.removeEventListener('canplay', handleCanPlay);
        };
      }
    }
  }, [scope, currentSrc]);

  return <audio ref={audioRef} />;
};

export default PlayAudio;

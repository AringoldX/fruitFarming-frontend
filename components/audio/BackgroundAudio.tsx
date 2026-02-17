import { useRef, useEffect } from 'react';

const BackgroundAudio: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audioElement = audioRef.current;
    if (audioElement) {
      audioElement.volume = 0.25; // Set volume to 10%
      audioElement.play().catch((e) => {
        console.error("Audio playback failed:", e);
      });
      audioElement.loop = true;
    }
  }, []); // Empty dependency array to run only once

  return (
    <audio ref={audioRef} src="/audio/background.mp3" />
  );
};

export default BackgroundAudio;

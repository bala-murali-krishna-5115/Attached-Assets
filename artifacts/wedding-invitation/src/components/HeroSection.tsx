import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.4;
    audio.loop = true;
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  };

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-background">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src="https://assets.mixkit.co/music/preview/mixkit-indian-summer-668.mp3"
        loop
        preload="none"
      />

      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-multiply"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />

      {/* Content */}
      <div className="z-10 flex flex-col items-center space-y-8 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-telugu text-lg font-semibold tracking-wider text-accent drop-shadow-sm md:text-xl"
        >
          ॥ శ్రీ గణేశాయ నమః ॥
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-sm font-medium uppercase tracking-[0.3em] text-accent md:text-base"
        >
          We are getting married
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="font-serif text-5xl font-bold leading-tight text-primary md:text-7xl lg:text-8xl"
        >
          Likitha <span className="text-accent">❤️</span> Karthik
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="flex flex-col items-center space-y-2"
        >
          <div className="h-px w-24 bg-accent/50" />
          <p className="font-serif text-xl italic text-foreground md:text-2xl">
            7th May 2026
          </p>
          <div className="h-px w-24 bg-accent/50" />
        </motion.div>
      </div>

      {/* Music Player Toggle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-2"
      >
        <Button
          variant="outline"
          size="icon"
          onClick={toggleMusic}
          className="h-12 w-12 rounded-full border-accent bg-background/50 text-accent backdrop-blur-sm hover:bg-accent/20 hover:text-accent shadow-[0_0_15px_rgba(201,146,42,0.3)] transition-all duration-300"
          title={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </Button>
        <span className="text-xs text-accent/70 tracking-wide">
          {isPlaying ? "Music On" : "Music Off"}
        </span>
      </motion.div>
    </section>
  );
}

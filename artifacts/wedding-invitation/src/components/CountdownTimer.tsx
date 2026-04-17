import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // 7 May 2026, 22:30:00
    const targetDate = new Date("2026-05-07T22:30:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="flex flex-col items-center justify-center bg-primary py-20 text-primary-foreground">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="mb-10 font-serif text-3xl font-light text-secondary md:text-4xl">
          Awaiting the Auspicious Moment
        </h2>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {timeBlocks.map((block, i) => (
            <div key={block.label} className="flex flex-col items-center">
              <div className="flex h-20 w-20 items-center justify-center rounded border border-accent/50 bg-background/10 text-3xl font-bold text-accent shadow-[0_0_15px_rgba(201,146,42,0.2)] backdrop-blur-sm md:h-28 md:w-28 md:text-5xl">
                <motion.span
                  key={block.value}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="font-serif"
                >
                  {String(block.value).padStart(2, "0")}
                </motion.span>
              </div>
              <span className="mt-3 text-sm font-medium uppercase tracking-wider text-secondary/80">
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

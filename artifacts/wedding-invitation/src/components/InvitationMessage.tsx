import { motion } from "framer-motion";

export function InvitationMessage() {
  return (
    <section className="relative flex w-full flex-col items-center justify-center bg-background px-6 py-24 md:py-32">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative max-w-3xl border border-accent/30 bg-card p-8 text-center shadow-2xl md:p-16 rounded-sm"
      >
        {/* Decorative corner elements */}
        <div className="absolute left-0 top-0 h-16 w-16 border-l-2 border-t-2 border-accent" />
        <div className="absolute right-0 top-0 h-16 w-16 border-r-2 border-t-2 border-accent" />
        <div className="absolute bottom-0 left-0 h-16 w-16 border-b-2 border-l-2 border-accent" />
        <div className="absolute bottom-0 right-0 h-16 w-16 border-b-2 border-r-2 border-accent" />

        <div className="mb-8 flex justify-center">
          {/* Subtle decorative motif, using a simple CSS shape or SVG */}
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-accent" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        </div>

        <h2 className="mb-6 font-serif text-3xl text-primary md:text-4xl">
          Join Us in Celebration
        </h2>

        <div className="space-y-6 font-sans text-base leading-relaxed text-foreground/80 md:text-lg">
          <p>
            With the divine blessings of the Almighty and our beloved elders, we joyfully invite you to share in the beginning of our new life together.
          </p>
          <p>
            Two families come together in harmony, and two hearts unite in love. Please grace the auspicious occasion of our marriage with your presence, blessings, and good wishes.
          </p>
          <p className="mt-8 font-serif font-medium text-accent">
            We look forward to welcoming you.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

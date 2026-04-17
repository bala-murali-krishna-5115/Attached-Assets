import { motion } from "framer-motion";
import { MapPin, Clock, Calendar } from "lucide-react";

export function EventsHighlight() {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative overflow-hidden rounded-xl border border-accent/20 bg-card p-8 shadow-lg hover:border-accent/50"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-secondary opacity-50 transition-transform duration-500 group-hover:scale-150" />
            
            <div className="relative z-10">
              <h3 className="mb-2 font-serif text-3xl text-primary">Haldi & Sangeet</h3>
              <div className="mb-6 h-px w-16 bg-accent" />
              
              <div className="space-y-4 text-foreground/80">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-accent" />
                  <span>6 May 2026 (Evening)</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span>Home Residence</span>
                </div>
                <div className="mt-6 inline-block rounded border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
                  Dress Code: Yellow & Vibrant
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative overflow-hidden rounded-xl border border-accent/20 bg-card p-8 shadow-lg hover:border-accent/50"
          >
            <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-primary/5 opacity-50 transition-transform duration-500 group-hover:scale-150" />
            
            <div className="relative z-10">
              <h3 className="mb-2 font-serif text-3xl text-primary">Grand Reception</h3>
              <div className="mb-6 h-px w-16 bg-accent" />
              
              <div className="space-y-4 text-foreground/80">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-accent" />
                  <span>7 May 2026</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-accent" />
                  <span>7:00 PM Onwards</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-accent" />
                  <span>Kalyana Mandapam, Gajuwaka</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

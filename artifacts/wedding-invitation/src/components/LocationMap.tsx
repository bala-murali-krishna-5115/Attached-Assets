import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export function LocationMap() {
  const mapUrl = "https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU0VPA&q=24-78-19+Vempal+Nagar+Rd+Gajuwaka+Andhra+Pradesh";
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=24-78-19+Vempal+Nagar+Rd+Gajuwaka+Andhra+Pradesh";

  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="mb-4 font-serif text-4xl text-primary md:text-5xl">Venue</h2>
          <div className="mx-auto mb-10 h-1 w-24 bg-accent" />

          <div className="mb-8 text-foreground/80">
            <p className="font-semibold text-lg">Kalyana Mandapam</p>
            <p>24-78-19, Vempal Nagar Rd, behind Shiridi Sai Shanti Dhamam,</p>
            <p>Vempalnagar, Samatha Nagar, Gajuwaka,</p>
            <p>Andhra Pradesh – 530044</p>
          </div>

          <div className="overflow-hidden rounded-xl border-2 border-accent/20 shadow-lg">
            <iframe
              src={mapUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Wedding Venue Location"
            ></iframe>
          </div>

          <div className="mt-8">
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_15px_rgba(139,26,26,0.4)] transition-all"
            >
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

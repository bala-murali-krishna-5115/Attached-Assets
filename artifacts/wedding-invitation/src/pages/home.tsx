import { FallingPetals } from "@/components/FallingPetals";
import { HeroSection } from "@/components/HeroSection";
import { InvitationMessage } from "@/components/InvitationMessage";
import { RitualsTimeline } from "@/components/RitualsTimeline";
import { EventsHighlight } from "@/components/EventsHighlight";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Gallery } from "@/components/Gallery";
import { LocationMap } from "@/components/LocationMap";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-background font-sans text-foreground selection:bg-accent/30 selection:text-primary">
      <FallingPetals />
      <HeroSection />
      <InvitationMessage />
      <RitualsTimeline />
      <EventsHighlight />
      <CountdownTimer />
      <Gallery />
      <LocationMap />
      <Footer />
    </main>
  );
}

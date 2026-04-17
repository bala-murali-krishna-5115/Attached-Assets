import { Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary py-16 text-center text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Top Decorative Border */}
        <div className="mx-auto mb-10 flex w-full max-w-xs items-center justify-center">
          <div className="h-px flex-1 bg-accent/40" />
          <div className="mx-4 text-accent">✧</div>
          <div className="h-px flex-1 bg-accent/40" />
        </div>

        <h2 className="font-serif text-3xl italic text-secondary md:text-4xl">
          Thank you for being part of our celebration
        </h2>
        
        <p className="mt-6 font-serif text-2xl font-bold tracking-wide">
          Likitha <span className="text-accent">❤️</span> Karthik
        </p>

        <div className="mt-8 flex items-center justify-center gap-2 text-secondary/80">
          <Phone className="h-4 w-4" />
          <span>Contact: +91 970499527</span>
        </div>

        {/* Bottom Decorative Border */}
        <div className="mx-auto mt-10 flex w-full max-w-xs items-center justify-center">
          <div className="h-px flex-1 bg-accent/40" />
          <div className="mx-4 text-accent">✧</div>
          <div className="h-px flex-1 bg-accent/40" />
        </div>

        <p className="mt-8 font-telugu text-2xl font-semibold tracking-wide text-accent md:text-3xl">
          ధన్యవాదాలు
        </p>
      </div>
    </footer>
  );
}

import { motion } from "framer-motion";

interface Ritual {
  id: string;
  titleEn: string;
  titleTe: string;
  date: string;
  time: string;
  desc: string;
  image: string;
}

const rituals: Ritual[] = [
  {
    id: "pasupu",
    titleEn: "Buying Turmeric",
    titleTe: "పసుపు కొనటం",
    date: "21 March 2026",
    time: "10:00 AM – 6:00 PM",
    desc: "The auspicious beginning with the purchase of sacred turmeric.",
    image: "/ritual-pasupu.png",
  },
  {
    id: "shopping",
    titleEn: "Gold & Clothes Shopping",
    titleTe: "బంగారం, శతమానం, బట్టలు కొనటం",
    date: "21 March 2026",
    time: "3:00 PM – 5:00 PM",
    desc: "Selecting the mangalsutra, gold ornaments, and traditional silk garments.",
    image: "/ritual-shopping.png",
  },
  {
    id: "pelliraata",
    titleEn: "Pelli Raata",
    titleTe: "పెళ్లి రాట",
    date: "6 May 2026 (Wednesday)",
    time: "8:32 AM",
    desc: "The ceremonial erection of the wedding pole, marking the commencement of wedding festivities.",
    image: "/ritual-pelli-raata.png",
  },
  {
    id: "pellikoduku",
    titleEn: "Making of the Groom",
    titleTe: "పెళ్లి కొడుకుని చేయటం",
    date: "6 May 2026",
    time: "9:51 AM",
    desc: "Traditional haldi ceremony and rituals to prepare the groom.",
    image: "/ritual-pelli-koduku.png",
  },
  {
    id: "pratanam",
    titleEn: "Pratanam",
    titleTe: "ప్రధానము",
    date: "6 May 2026 & 7 May 2026",
    time: "2:00 PM (6th) | 1:30 PM – 2:30 PM (7th)",
    desc: "Exchange of formal vows and traditional gifts between the families.",
    image: "/ritual-pratanam.png",
  },
  {
    id: "departure",
    titleEn: "Departure to Mandapam",
    titleTe: "కళ్యాణ మండప బయలుదేరడం",
    date: "7 May 2026",
    time: "1:30 PM – 2:30 PM",
    desc: "The grand procession towards the wedding venue.",
    image: "/ritual-departure.png",
  },
  {
    id: "ooregimpu",
    titleEn: "Baraat Procession",
    titleTe: "ఊరేగింపు",
    date: "7 May 2026",
    time: "2:00 PM",
    desc: "The bride and groom set off from home in a grand procession, accompanied by family and loved ones, journeying together to the sacred marriage venue.",
    image: "/ritual-departure.png",
  },
  {
    id: "wedding",
    titleEn: "Wedding Ceremony",
    titleTe: "వివాహం",
    date: "7 May 2026",
    time: "10:30 PM",
    desc: "The sacred union in the holy presence of Agni.",
    image: "/ritual-wedding.png",
  },
];

export function RitualsTimeline() {
  return (
    <section className="relative w-full overflow-hidden bg-secondary/30 py-24">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 z-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9922A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="font-serif text-4xl text-primary md:text-5xl">Ceremonies & Rituals</h2>
          <div className="mx-auto mt-4 h-1 w-24 bg-accent" />
        </motion.div>

        <div className="relative mx-auto max-w-5xl">
          {/* Vertical Line */}
          <div className="absolute bottom-0 left-8 top-0 w-px bg-accent/30 md:left-1/2 md:-ml-px" />

          <div className="space-y-24">
            {rituals.map((ritual, index) => (
              <motion.div
                key={ritual.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 top-0 h-4 w-4 -translate-x-[7.5px] rounded-full border-2 border-accent bg-background md:left-1/2" />

                {/* Content Side */}
                <div className={`ml-16 w-[calc(100%-4rem)] md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"
                }`}>
                  <div className="mb-6 overflow-hidden rounded-lg shadow-xl shadow-primary/10">
                    <img 
                      src={ritual.image} 
                      alt={ritual.titleEn}
                      className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-telugu text-2xl font-semibold text-primary">{ritual.titleTe}</h3>
                    <h4 className="text-lg font-medium text-accent">{ritual.titleEn}</h4>
                    <div className="flex flex-col gap-1 text-sm text-foreground/80 md:text-base">
                      <span className="font-semibold">{ritual.date}</span>
                      <span>{ritual.time}</span>
                    </div>
                    <p className="mt-4 text-foreground/70">{ritual.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

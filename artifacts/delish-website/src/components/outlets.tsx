import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

export function Outlets() {
  const outlets = [
    {
      name: "Attapur",
      address: "Laxmi Nagar Colony, Ambience Fort, Radha Krishna Nagar, Attapur, Hyderabad",
      phone: "+91 89770 06852",
      hours: "12:30 PM - 10:00 PM",
    },
    {
      name: "Madhapur",
      address: "Madhapur, Hyderabad",
      phone: "+91 89770 06852",
      hours: "12:30 PM - 10:00 PM",
    }
  ];

  return (
    <section id="outlets" className="py-24 relative bg-dot-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white text-glow-primary">
            Find Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {outlets.map((outlet, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-8 rounded-3xl hover-glow-card flex flex-col"
            >
              <h3 className="text-3xl font-display font-bold text-primary mb-6">{outlet.name}</h3>
              
              <div className="space-y-4 mb-8 flex-grow">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-white/50 shrink-0 mt-1" />
                  <p className="text-white/90">{outlet.address}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-white/50 shrink-0" />
                  <p className="text-white/90">{outlet.phone}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="w-6 h-6 text-white/50 shrink-0" />
                  <p className="text-white/90">{outlet.hours}</p>
                </div>
              </div>

              <a 
                href="https://wa.me/918977006852" 
                target="_blank" 
                rel="noreferrer"
                className="w-full py-4 rounded-xl border-2 border-primary/30 flex items-center justify-center gap-2 font-bold text-primary hover:bg-primary hover:text-black hover:border-primary transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Contact {outlet.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

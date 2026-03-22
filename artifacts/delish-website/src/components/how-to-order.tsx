import { motion } from "framer-motion";
import { UtensilsCrossed, Smartphone, Truck } from "lucide-react";

export function HowToOrder() {
  const steps = [
    { 
      icon: UtensilsCrossed, 
      title: "Browse Menu", 
      desc: "Pick your favourite items from our fresh chaat & combo menu.",
      delay: 0.1
    },
    { 
      icon: Smartphone, 
      title: "WhatsApp Us", 
      desc: "Send your order directly on our WhatsApp line. Fast & easy.",
      delay: 0.2
    },
    { 
      icon: Truck, 
      title: "Get Delivered", 
      desc: "Enjoy piping hot, fresh food at your door in under 30 mins.",
      delay: 0.3
    }
  ];

  return (
    <section id="how-to-order" className="py-24 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-accent/5 rounded-[100%] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Order in <span className="text-accent text-glow-accent">3 Simple Steps</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-10 right-10 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: step.delay, duration: 0.5 }}
              className="glass-panel p-8 rounded-3xl text-center hover-glow-card relative z-10 bg-background/80"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-black border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_20px_hsla(152,100%,50%,0.1)] group-hover:border-primary transition-colors duration-300">
                <step.icon className="w-10 h-10 text-primary" />
              </div>
              <div className="text-sm font-black text-white/30 tracking-widest mb-2">STEP 0{i + 1}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a 
            href="https://wa.me/918977006852" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 btn-neon-primary text-lg"
          >
            Order Now on WhatsApp
            <span className="text-xl">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Star, Users, MapPin, Zap } from "lucide-react";

export function Stats() {
  const stats = [
    { icon: Star, label: "4.2★ Rating", desc: "Consistently highly rated", color: "text-accent" },
    { icon: Users, label: "3800+ Customers", desc: "Happy and returning", color: "text-primary" },
    { icon: MapPin, label: "2 Outlets", desc: "Attapur & Madhapur", color: "text-accent" },
    { icon: Zap, label: "30 Min Delivery", desc: "Hot & fresh to you", color: "text-primary" },
  ];

  return (
    <section className="py-12 relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/5">
          {stats.map((stat, i) => (
            <div key={i} className={`flex flex-col items-center text-center ${i % 2 === 0 ? '' : 'border-l-0 sm:border-l'}`}>
              <div className={`p-4 rounded-2xl bg-white/5 mb-4 ${stat.color} shadow-inner`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide mb-1">{stat.label}</h3>
              <p className="text-sm text-muted-foreground">{stat.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

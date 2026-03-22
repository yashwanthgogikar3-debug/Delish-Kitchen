import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      name: "Priya R.",
      rating: 5,
      text: "Amazing homestyle food! The chaat is absolutely delicious and the portions are very generous!",
    },
    {
      name: "Rahul M.",
      rating: 5,
      text: "Best veg combos in Attapur! Affordable prices and super fast delivery. Love it!",
    },
    {
      name: "Sneha K.",
      rating: 4,
      text: "The aloo paratha tastes exactly like home food. My go-to breakfast spot in Hyderabad!",
    }
  ];

  return (
    <section id="reviews" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black text-white text-glow-accent">
          What Hyderabad Says
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover-glow-card-accent"
          >
            <Quote className="absolute -top-4 -right-4 w-24 h-24 text-white/5 rotate-12 group-hover:text-accent/10 transition-colors duration-500" />
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, j) => (
                <Star 
                  key={j} 
                  className={`w-5 h-5 ${j < review.rating ? 'text-accent fill-accent' : 'text-white/20'}`} 
                />
              ))}
            </div>
            <p className="text-lg text-white mb-8 leading-relaxed italic">
              "{review.text}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-black font-bold text-xl">
                {review.name.charAt(0)}
              </div>
              <div className="font-bold text-white tracking-wide">{review.name}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

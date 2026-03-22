import { motion } from "framer-motion";

export function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600",
    "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600",
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600",
    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600"
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white text-glow-primary">
            Fresh Every Day 🔥
          </h2>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden glass-panel"
            >
              <img 
                src={src} 
                alt={`Delish food ${i+1}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-colors duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

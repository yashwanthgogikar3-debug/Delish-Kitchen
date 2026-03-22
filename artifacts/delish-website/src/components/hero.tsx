import { motion } from "framer-motion";
import { Star, Zap, MapPin, Smile } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-dot-grid">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-primary/30">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="text-sm font-semibold tracking-wider text-white">
                4.2 Rated | 3800+ Happy Customers
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white text-glow-primary leading-none">
                DELISH
              </h1>
              <p className="text-2xl sm:text-3xl font-display text-muted-foreground tracking-widest">
                by <span className="text-white">Home's Kitchen</span>
              </p>
            </div>

            <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
              Hyderabad's Most Loved Chaat & Veg Combos. 
              Experience the perfect blend of spice, crunch, and soul-comforting flavors.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="https://wa.me/918977006852" target="_blank" rel="noreferrer" className="btn-neon-primary text-center">
                Order Now
              </a>
              <a href="#menu" className="btn-neon-accent text-center">
                View Menu
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 rounded-full" />
            <motion.img 
              src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80&auto=format" 
              alt="Delicious Samosa Chaat"
              className="w-full max-w-md h-auto rounded-[2rem] object-cover shadow-[0_0_50px_hsla(152,100%,50%,0.2)] border-2 border-white/10 animate-float"
            />
            {/* Floating decoration cards */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -right-4 top-1/4 glass-panel p-4 rounded-2xl hidden md:block"
            >
              <div className="text-accent font-bold text-lg">Fresh</div>
              <div className="text-xs text-muted-foreground">Made Daily</div>
            </motion.div>
            <motion.div 
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute -left-8 bottom-1/4 glass-panel p-4 rounded-2xl hidden md:block"
            >
              <div className="text-primary font-bold text-lg">Spicy</div>
              <div className="text-xs text-muted-foreground">Authentic Taste</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

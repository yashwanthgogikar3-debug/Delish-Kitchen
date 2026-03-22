import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Chaat", "Breakfast", "Combos", "Sweets"];

const menuItems = [
  { id: 1, name: "Samosa Ragda Chaat", price: 60, category: "Chaat", desc: "Crispy samosa topped with ragda, chutneys and sev", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400" },
  { id: 2, name: "Chatpata Aloo Matar Samosa", price: 20, category: "Chaat", desc: "Classic chatpata samosa with meethi chutney", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400" },
  { id: 3, name: "Khasta Kachori", price: 30, category: "Chaat", desc: "Crispy kachori with spicy filling and chutney", image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400" },
  { id: 4, name: "Dabeli", price: 40, category: "Chaat", desc: "Mumbai style dabeli with sweet and spicy filling", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400" },
  { id: 5, name: "Dhokla", price: 40, category: "Chaat", desc: "Soft steamed dhokla with green chutney", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400" },
  { id: 6, name: "Aloo Paratha", price: 100, category: "Breakfast", desc: "Stuffed paratha served with curd and pickle", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400" },
  { id: 7, name: "Chola Batura", price: 80, category: "Breakfast", desc: "Fluffy batura with spicy chole gravy", image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400" },
  { id: 8, name: "Vada Pav", price: 30, category: "Breakfast", desc: "Mumbai style vada pav with green and red chutney", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400" },
  { id: 9, name: "Jeera Rice + Dal Tadka", price: 120, category: "Combos", desc: "Fragrant jeera rice with smooth comforting dal tadka", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400" },
  { id: 10, name: "Chinese Combo", price: 150, category: "Combos", desc: "Fried rice or noodles with Manchurian gravy", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400" },
  { id: 11, name: "Moong Dal Halwa (100g)", price: 60, category: "Sweets", desc: "Rich and aromatic moong dal halwa made fresh daily", image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400" },
  { id: 12, name: "Gulab Jamun (1 pc)", price: 20, category: "Sweets", desc: "Soft melt-in-mouth gulab jamun in sugar syrup", image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400" },
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = menuItems.filter(item => 
    activeCategory === "All" ? true : item.category === activeCategory
  );

  return (
    <section id="menu" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16 space-y-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-white text-glow-primary"
        >
          OUR MENU
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground tracking-wide font-display"
        >
          Fresh. Delish. Always.
        </motion.p>
      </div>

      {/* Filter Pills */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-6 py-2 rounded-full font-bold transition-all duration-300 border",
              activeCategory === cat 
                ? "bg-primary text-black border-primary shadow-[0_0_15px_hsla(152,100%,50%,0.5)] scale-105" 
                : "bg-white/5 text-white border-white/10 hover:border-primary/50 hover:text-primary"
            )}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Menu Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className="glass-panel rounded-2xl overflow-hidden hover-glow-card flex flex-col group h-full"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-primary/50">
                  <span className="text-primary font-black tracking-wide">₹{item.price}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs text-accent font-bold tracking-widest uppercase mb-2">
                  {item.category}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow">{item.desc}</p>
                <a
                  href={`https://wa.me/918977006852?text=Hi! I would like to order: ${item.name} (₹${item.price})`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-xl border border-white/10 flex items-center justify-center gap-2 font-bold text-white hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 mt-auto"
                >
                  <MessageCircle className="w-5 h-5" />
                  Add to Order
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

import { Instagram, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-xl relative z-10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-3xl font-display font-black text-white text-glow-primary">
              DELISH<span className="text-primary">.</span>
            </h3>
            <p className="text-muted-foreground max-w-sm">
              Hyderabad's Most Loved Chaat & Combos. Bringing homestyle taste to your doorstep.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a href="https://instagram.com/homeskitchen.hyd" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                  @homeskitchen.hyd
                </a>
              </li>
              <li>
                <a href="tel:+918977006852" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="w-5 h-5" />
                  +91 89770 06852
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">Visit Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span>Attapur Outlet<br/>Laxmi Nagar Colony, Hyderabad</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span>Madhapur Outlet<br/>Hyderabad</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Delish by Home's Kitchen. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/40">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

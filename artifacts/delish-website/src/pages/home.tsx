import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { MenuSection } from "@/components/menu";
import { HowToOrder } from "@/components/how-to-order";
import { Gallery } from "@/components/gallery";
import { Reviews } from "@/components/reviews";
import { Outlets } from "@/components/outlets";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <MenuSection />
        <HowToOrder />
        <Gallery />
        <Reviews />
        <Outlets />
      </main>
      <Footer />
    </div>
  );
}

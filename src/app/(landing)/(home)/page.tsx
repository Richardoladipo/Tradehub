import HeroSection from "./Herosection";
import Toppicks from "./Toppicks";
import Promo from "../../../components/promo";
import Footer from "@/src/components/footer";

export default function Home() {
  return (
    <div className="">
      <section className="s">
        <HeroSection />
      </section>
      <Promo />
      <div>
        <Toppicks />
      </div>
      <Footer />
    </div>
  );
}
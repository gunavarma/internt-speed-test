import BackgroundLayers from "../components/BackgroundLayers";
import Header from "../components/Header";
import SpeedGauge from "../components/SpeedGauge";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <BackgroundLayers />
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center relative z-20 -mt-16">
        <SpeedGauge />
        <div className="mt-8 flex flex-col items-center">
          <button className="relative group cursor-pointer">
            <span className="text-[48px] font-thin tracking-[0.25em] text-white/10 group-hover:text-white transition-all duration-1000 ease-out italic uppercase">
              Analysis
            </span>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[var(--color-primary-fast)]/50 group-hover:w-full transition-all duration-1000"></div>
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
}

import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <section className="min-h-screen bg-[#0d0d0d] flex items-center justify-center px-8">
        <div className="max-w-2xl text-center">
          <p className="text-white/20 text-xs tracking-[0.4em] uppercase mb-6">Next Section</p>
          <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight">
            Built for the future of urban mobility.
          </h2>
          <p className="text-white/40 mt-6 text-base leading-relaxed">
            ITZFIZZ redefines how cities move — connecting people to smarter, faster, and more reliable transit experiences.
          </p>
        </div>
      </section>
    </main>
  );
}

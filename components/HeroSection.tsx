import { Play } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background to-background/50 z-0"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
          New Episodes Every Week
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
          ScoopCast: The Pop Culture Hub
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Dive deep into the worlds of Marvel, DC, Anime, and Indian Cinema with your favorite hosts. Unfiltered opinions, latest news, and passionate debates.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="#community" className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-red-600 transition-all shadow-lg shadow-red-900/20 flex items-center justify-center gap-2">
            Join the Discussion
          </Link>
          <Link href="#episodes" className="px-8 py-4 bg-secondary text-white rounded-full font-bold text-lg hover:bg-zinc-700 transition-all border border-white/10 flex items-center justify-center gap-2">
            <Play className="w-5 h-5 fill-current" />
            Watch Latest
          </Link>
        </div>
      </div>
    </section>
  );
}

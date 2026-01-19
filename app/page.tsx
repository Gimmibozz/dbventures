'use client';

import ScrollImageSequence from "@/components/ScrollImageSequence";
import TextBeat from "@/components/TextBeat";
import { motion, useTransform } from "framer-motion";

export default function Home() {
  const FRAME_COUNT = 120; // As requested

  return (
    <main className="bg-[#050505] min-h-screen">
      <ScrollImageSequence
        frameCount={FRAME_COUNT}
        imagePathPrefix="/sequence/frame_"
      >
        {(progress) => {
          // Scroll to Explore indicator opacity
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const scrollIndicatorOpacity = useTransform(progress, [0, 0.1], [1, 0]);

          return (
            <>
              {/* Scroll Indicator */}
              <motion.div
                style={{ opacity: scrollIndicatorOpacity }}
                className="fixed bottom-10 left-0 right-0 flex justify-center pointer-events-none"
              >
                <div className="flex flex-col items-center gap-2 text-white/40 text-sm tracking-widest uppercase">
                  <span>Scroll to Explore</span>
                  <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
                </div>
              </motion.div>

              {/* Beat A: 0-20% */}
              <TextBeat progress={progress} start={0} end={0.2} alignment="center">
                <h1 className="text-7xl md:text-9xl font-bold tracking-tighter text-white/90 mb-6">
                  GBVentures
                </h1>
                <p className="text-xl md:text-2xl text-white/60 font-light tracking-wide max-w-2xl mx-auto">
                  A lab for building what doesn’t exist yet.
                </p>
              </TextBeat>

              {/* Beat B: 25-45% */}
              <TextBeat progress={progress} start={0.25} end={0.45} alignment="left">
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 mb-4">
                  Ideas <span className="text-white/30">→</span> Experiments
                </h2>
                <p className="text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
                  We explore relentlessly. Most things fail. The right ones evolve.
                </p>
              </TextBeat>

              {/* Beat C: 50-70% */}
              <TextBeat progress={progress} start={0.50} end={0.70} alignment="right">
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 mb-4">
                  Experiments <span className="text-white/30">→</span> Companies
                </h2>
                <p className="text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
                  When something works, we scale it with precision.
                </p>
              </TextBeat>

              {/* Beat D: 75-95% */}
              <TextBeat progress={progress} start={0.75} end={0.95} alignment="center">
                <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white/90 mb-8">
                  The Portfolio
                </h2>
                <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
                  A growing set of independent ventures under one vision.
                </p>
                <div className="flex flex-col md:flex-row gap-6 justify-center pointer-events-auto">
                  <button className="px-8 py-4 border border-white/20 hover:border-white/60 hover:bg-white/5 text-white/80 transition-all rounded-sm tracking-wide uppercase text-sm">
                    Explore the Lab
                  </button>
                  <button className="px-8 py-4 bg-white text-black hover:bg-white/90 transition-all rounded-sm tracking-wide uppercase text-sm font-medium">
                    View Active Experiments
                  </button>
                </div>
              </TextBeat>
            </>
          );
        }}
      </ScrollImageSequence>

      {/* Footer or extra content could go here if outside scroll canvas */}
    </main>
  );
}

"use client";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#050505]">
      {/* Base Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-[#050505] to-black" />

      {/* Purple Glow */}
      <div className="absolute -left-80 top-0 h-[900px] w-[900px] rounded-full bg-violet-600/20 blur-[180px] animate-pulse" />

      {/* Blue Glow */}
      <div className="absolute -right-80 top-20 h-[900px] w-[900px] rounded-full bg-cyan-500/15 blur-[180px] animate-pulse" />

      {/* Center Spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center 20%, rgba(255,255,255,0.06), transparent 45%)",
        }}
      />

      {/* Bottom Ambient Light */}
      <div className="absolute bottom-[-250px] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-fuchsia-500/10 blur-[180px]" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle, transparent 45%, rgba(0,0,0,.75) 100%)",
        }}
      />
    </div>
  );
}
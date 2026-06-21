export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-4 text-center text-white">
        <p className="text-xs font-bold uppercase tracking-[3px] sm:text-sm sm:tracking-[6px]">
          SSA Hunter Valley
        </p>

        <h1 className="mt-4 text-3xl font-light leading-tight sm:text-5xl lg:text-6xl">
          GROW YOUR GAME WITH THE
        </h1>

        <h2 className="text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
          PROFESSIONALS
        </h2>

        <div className="mt-4 h-px w-full max-w-xs bg-white sm:max-w-md lg:max-w-xl" />

        <div
          className="mt-6 px-4 py-3 sm:px-8 sm:py-4"
          style={{
            background:
              "linear-gradient(to right, #BFD85A 0%, #6E801F 50%, #BFD85A 100%)",
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs uppercase tracking-[2px] text-white sm:gap-6 sm:text-sm sm:tracking-[4px] lg:text-lg">
            <span>ADOPT</span>
            <span>•</span>
            <span>NURTURE</span>
            <span>•</span>
            <span>DELIVER</span>
          </div>
        </div>

        <button
          className="mt-8 rounded-full border border-[#8DAA2D] px-6 py-3 text-sm transition-all duration-300 hover:bg-[#8DAA2D] hover:text-white sm:px-8"
        >
          Register Now
        </button>
      </div>

      {/* Weather Card */}
      <div className="absolute bottom-4 left-4 right-4 z-20 md:bottom-10 md:left-auto md:right-10 md:w-auto">
        <div className="mb-3 flex items-center gap-2 text-xs text-white sm:text-sm">
          <span>❮❮</span>
          <span>WEATHER</span>
          <div className="h-px w-10 bg-[#8DAA2D] sm:w-16" />
        </div>

        <div className="relative w-full max-w-[280px] bg-[#8DAA2D]/90 p-4 text-white sm:p-6">
          <div className="absolute right-0 top-0 h-full w-16 translate-x-4 skew-x-[-25deg] bg-white/10 sm:w-20 sm:translate-x-6" />

          <p className="text-base font-semibold sm:text-lg">
            Hunter Valley
          </p>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <span className="text-4xl font-bold sm:text-6xl">19</span>
              <span className="text-xl sm:text-3xl">°C</span>
            </div>

            <div>
              <p className="font-semibold">Weather</p>
              <p className="text-xs sm:text-sm">Saturday, 8 pm</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-white sm:text-sm">
          <span>❮❮</span>
          <span>ONGOING MATCHES</span>
          <div className="h-px w-10 bg-[#8DAA2D] sm:w-16" />
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-white sm:text-sm">
          <span>❮❮</span>
          <span>SCORE</span>
          <div className="h-px w-12 bg-[#8DAA2D] sm:w-20" />
        </div>
      </div>
    </section>
  );
}
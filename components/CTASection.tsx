import Image from "next/image";

export default function CTASection() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT */}
        <div className="relative min-h-[400px] md:min-h-[500px]">
          <Image
            src="/cta.jpg"
            alt="Our Coaches"
            fill
            priority={false}
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative z-10 flex h-full items-center px-6 sm:px-8 md:px-12 lg:px-16">
            <div className="max-w-xl">
              <div className="flex items-start gap-3 mb-4 md:mb-6">
                <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
                  Our Coaches
                </h2>

                <span className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white mt-2 md:mt-4" />
              </div>

              <p className="text-white/90 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed mb-8 md:mb-12">
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s.
              </p>

              <button className="text-white text-lg md:text-xl lg:text-2xl flex items-center gap-3 md:gap-5 hover:translate-x-1 transition-transform">
                Read More
                <span className="text-2xl md:text-3xl lg:text-4xl">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative bg-[#A4BE1D] min-h-[400px] md:min-h-[500px] overflow-hidden">
          <div className="flex h-full items-center px-6 sm:px-8 md:px-12 lg:px-16">
            <div className="max-w-xl z-10">
              <div className="flex items-start gap-3 mb-4 md:mb-6">
                <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
                  Events
                </h2>

                <span className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white mt-2 md:mt-4" />
              </div>

              <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed mb-8 md:mb-12">
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s.
              </p>

              <button className="text-white text-lg md:text-xl lg:text-2xl flex items-center gap-3 md:gap-5 hover:translate-x-1 transition-transform">
                Read More
                <span className="text-2xl md:text-3xl lg:text-4xl">→</span>
              </button>
            </div>
          </div>

          {/* Optional silhouette */}
          {/*
          <Image
            src="/silhuete.jpg"
            alt=""
            width={600}
            height={600}
            className="absolute right-0 bottom-0 h-full w-auto opacity-20"
          />
          */}
        </div>
      </div>
    </section>
  );
}
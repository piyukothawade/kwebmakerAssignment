import Image from "next/image";

export default function GlimpseSection() {
  return (
    <section
      className="relative overflow-hidden bg-white py-16 md:py-24"
      aria-labelledby="glimpse-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-start gap-3">
              <h2
                id="glimpse-heading"
                className="text-3xl font-bold text-black sm:text-4xl md:text-5xl"
              >
                A Glimpse of Excellence
              </h2>

              <div className="mt-3 h-3 w-3 rounded-full bg-[#A4BE1D]" />
            </div>

            <p className="text-base text-gray-600 sm:text-lg">
              Lorem Ipsum has been the industry's standard dummy text ever
              since the 1500s.
            </p>
          </div>

          <button
            className="
              w-full
              rounded-full
              bg-[#A4BE1D]
              px-6
              py-3
              text-sm
              font-medium
              text-white
              transition-all
              duration-300
              hover:opacity-90
              md:w-auto
              md:px-8
              md:py-4
              md:text-base
            "
          >
            Register Now
          </button>
        </div>

        {/* Images */}
        <div className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-6">
          {/* Left Image */}
          <div className="relative overflow-hidden rounded-xl">
            <Image
              src="/left-glimpse.jpg"
              alt="Tennis player training"
              width={800}
              height={1200}
              sizes="(max-width: 768px) 100vw, 33vw"
              className="
                h-[300px]
                w-full
                object-cover
                transition-transform
                duration-500
                hover:scale-105
                sm:h-[400px]
                md:h-[520px]
              "
            />
          </div>

          {/* Right Image */}
          <div className="relative overflow-hidden rounded-xl">
            <Image
              src="/right-glimpse.jpg"
              alt="Professional tennis court"
              width={1400}
              height={1200}
              sizes="(max-width: 768px) 100vw, 66vw"
              className="
                h-[300px]
                w-full
                object-cover
                transition-transform
                duration-500
                hover:scale-105
                sm:h-[400px]
                md:h-[520px]
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
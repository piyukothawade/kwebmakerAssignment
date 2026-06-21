import Image from "next/image";

export default function AboutSection() {
  const stats = [
    { value: "20", label: "courts" },
    { value: "12", label: "coaches" },
    { value: "17", label: "years" },
    { value: "10", label: "clubs" },
  ];

  return (
    <section
      className="relative overflow-hidden bg-[#F8F8F8] py-16 md:py-24"
      aria-labelledby="about-heading"
    >
      {/* Background Letter */}
      <div
        aria-hidden="true"
        className="
          absolute
          -left-10
          top-0
          text-[180px]
          sm:text-[280px]
          lg:text-[550px]
          font-black
          text-[#DDE7AE]
          opacity-70
          select-none
          z-0
          leading-none
        "
      >
        A
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro Text */}
        <div className="mx-auto mb-16 max-w-4xl text-center md:mb-24">
          <p className="text-lg leading-relaxed text-black sm:text-2xl md:text-3xl">
            To be the first venue in the world to have
            <span className="font-semibold text-[#A4BE1D]">
              {" "}
              60 multi surface courts
            </span>
            <br className="hidden md:block" />
            at one location and establish the first one-stop tennis academy
            <br className="hidden md:block" />
            in the Asia Pacific producing grand slam champions.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-4 md:mb-20 md:gap-12">
          <button className="border-b-4 border-[#A4BE1D] pb-2 text-lg font-semibold text-black md:text-3xl">
            About Us
          </button>

          <button className="text-lg text-gray-400 transition-colors hover:text-black md:text-3xl">
            Coaches
          </button>

          <button className="text-lg text-gray-400 transition-colors hover:text-black md:text-3xl">
            Vision
          </button>

          <button className="text-lg text-gray-400 transition-colors hover:text-black md:text-3xl">
            Mission
          </button>
        </div>

        {/* Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <div>
            <div className="mb-3 flex items-start gap-3">
              <h2
                id="about-heading"
                className="text-3xl font-bold text-black sm:text-4xl md:text-5xl"
              >
                About Us
              </h2>

              <div className="mt-3 h-3 w-3 rounded-full bg-[#A4BE1D]" />
            </div>

            <p className="mb-10 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8 md:mb-12">
              To be the first venue in the world to have 60 multi-surface
              courts at one location and establish the first one-stop tennis
              academy in the Asia Pacific producing grand slam champions.
            </p>

            {/* Stats */}
            <div className="mb-10 grid grid-cols-2 gap-6 md:mb-12 md:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label}>
                  <h3 className="text-3xl font-bold text-[#A4BE1D] sm:text-4xl md:text-5xl">
                    {item.value}
                  </h3>

                  <p className="text-base text-gray-700 sm:text-lg md:text-xl">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <button
              className="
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
                md:px-10
                md:py-4
                md:text-base
              "
            >
              Read More
            </button>
          </div>

          {/* Right Images */}
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            <div className="col-span-2">
              <Image
                src="/couple.jpg"
                alt="Tennis coaching session"
                width={800}
                height={500}
                sizes="(max-width: 768px) 66vw, 40vw"
                className="h-[180px] w-full object-cover sm:h-[220px] md:h-[250px]"
              />
            </div>

            <div>
              <Image
                src="/kids.jpg"
                alt="Kids tennis training"
                width={400}
                height={500}
                sizes="(max-width: 768px) 33vw, 20vw"
                className="h-[180px] w-full object-cover sm:h-[220px] md:h-[250px]"
              />
            </div>

            <div className="col-span-3 grid grid-cols-2 gap-3 md:gap-4">
              <Image
                src="/boy.jpg"
                alt="Junior tennis player practicing"
                width={600}
                height={400}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="h-[150px] w-full object-cover sm:h-[180px] md:h-[220px]"
              />

              <Image
                src="/girl.jpg"
                alt="Female tennis player training"
                width={600}
                height={400}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="h-[150px] w-full object-cover sm:h-[180px] md:h-[220px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
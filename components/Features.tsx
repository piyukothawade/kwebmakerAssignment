import Image from "next/image";

export default function KeyFeaturesSection() {
  const features = [
    "First venue in the world",
    "First venue in the world",

    "First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium",
    "First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium",

    "First facility in the world to have capabilities to hold WTA & ATP events on any three court surface at one location",
    "First facility in the world to have capabilities to hold WTA & ATP events on any three court surface at one location",

    "First tennis academy in the world to have capabilities to stage WTA & ATP events too",
    "First tennis academy in the world to have capabilities to stage WTA & ATP events too",

    "First venue in the world with tennis academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Culture Museum, Stadium, 5 Star Hunter Valley resort and airport all in 500 meters radius",
    "First venue in the world with tennis academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Culture Museum, Stadium, 5 Star Hunter Valley resort and airport all in 500 meters radius",

    "First one stop tennis academy in Asia Pacific",
    "First one stop tennis academy in Asia Pacific",
  ];

  return (
    <section
      className="relative overflow-hidden bg-[#f7f7f7] py-16 md:py-24 lg:py-32"
      aria-labelledby="key-features-heading"
    >
      {/* Left Background Pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 hidden w-[35%] opacity-20 lg:block"
      >
        <Image
          src="/feature-bottom.jpg"
          alt=""
          fill
          sizes="35vw"
          className="object-cover"
        />
      </div>

      {/* Bottom Background Pattern */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[150px] w-full opacity-20 md:h-[250px]"
      >
        <Image
          src="/feature-bottom.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 md:mb-20 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-start gap-3">
              <h2
                id="key-features-heading"
                className="text-3xl font-bold text-black sm:text-4xl md:text-5xl"
              >
                Key Features
              </h2>

              <div className="mt-3 h-3 w-3 rounded-full bg-[#A4BE1D]" />
            </div>

            <p className="text-base text-gray-500 sm:text-lg">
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
              hover:scale-105
              hover:opacity-90
              md:w-auto
              md:px-10
              md:py-4
              md:text-base
            "
          >
            Register Now
          </button>
        </div>

        {/* Features */}
        <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2 lg:gap-x-24 lg:gap-y-10">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-3 md:gap-4"
            >
              <span
                className="mt-1 text-xl text-[#A4BE1D] md:text-2xl"
                aria-hidden="true"
              >
                →
              </span>

              <p className="text-base leading-7 text-gray-700 sm:text-lg sm:leading-8">
                {feature}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
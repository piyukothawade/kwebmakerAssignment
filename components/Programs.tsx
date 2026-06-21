import Image from "next/image";

export default function ProgramsSection() {
  const programs = [
    {
      title: "Academy",
      subtitle: "Live and train with us",
      image: "/court.png",
    },
    {
      title: "Camps",
      subtitle: "Train like a pro with us",
      image: "/camp.jpg",
    },
    {
      title: "Performance",
      subtitle: "Elevate your game with us",
      image: "/performance.jpg",
    },
  ];

  return (
    <section
      className="overflow-hidden bg-white py-16 md:py-24 lg:py-28"
      aria-labelledby="programs-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 md:mb-20 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-start gap-3">
              <h2
                id="programs-heading"
                className="text-3xl font-bold text-black sm:text-4xl md:text-5xl"
              >
                Programs
              </h2>

              <div className="mt-3 h-3 w-3 rounded-full bg-[#A4BE1D]" />
            </div>

            <p className="text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a
              galley of type and scrambled it to make a type specimen
              book.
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
              md:mt-4
              md:w-auto
              md:px-10
              md:py-4
              md:text-base
            "
          >
            Register Now
          </button>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {programs.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-xl"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={800}
                height={1000}
                sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                className="
                  h-[350px]
                  w-full
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                  sm:h-[450px]
                  lg:h-[500px]
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8">
                <h3 className="mb-2 text-2xl font-semibold sm:text-3xl md:text-4xl">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base md:text-lg">
                  {item.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 overflow-hidden md:mt-24">
          <div
            className="
              flex
              min-w-max
              items-center
              gap-4
              whitespace-nowrap
              text-[#A4BE1D]
              sm:gap-6
              md:gap-10
            "
          >
            <span className="text-3xl font-extrabold sm:text-4xl md:text-5xl">
              ADOPT
            </span>

            <span className="text-xl md:text-2xl">•</span>

            <span
              className="text-3xl font-extrabold text-transparent sm:text-4xl md:text-5xl"
              style={{ WebkitTextStroke: "2px #A4BE1D" }}
            >
              NURTURE
            </span>

            <span className="text-xl md:text-2xl">•</span>

            <span className="text-3xl font-extrabold sm:text-4xl md:text-5xl">
              DELIVER
            </span>

            <span className="text-xl md:text-2xl">•</span>

            <span
              className="text-3xl font-extrabold text-transparent sm:text-4xl md:text-5xl"
              style={{ WebkitTextStroke: "2px #A4BE1D" }}
            >
              ADOPT
            </span>

            <span className="text-xl md:text-2xl">•</span>

            <span className="text-3xl font-extrabold sm:text-4xl md:text-5xl">
              NURTURE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
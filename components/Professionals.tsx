import Image from "next/image";

export default function ProfessionalsSection() {
  const professionals = [
    {
      image: "/pro1.jpg",
      name: "Craig Tiley",
      role: "CEO Tennis Australia & Australian Open",
    },
    {
      image: "/pro2.jpg",
      name: "Stephen Farrow",
      role: "Director - Tournament, Players & International Relations",
    },
    {
      image: "/pro3.jpg",
      name: "Cameron Pearson",
      role: "Head Major Events - Tennis Australia",
    },
  ];

  return (
    <section
      className="bg-[#F7F7F7] py-16 md:py-24"
      aria-labelledby="professionals-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-start gap-3">
              <h2
                id="professionals-heading"
                className="text-3xl font-bold text-black sm:text-4xl md:text-5xl"
              >
                Meet our professionals
              </h2>

              <span
                aria-hidden="true"
                className="mt-3 h-3 w-3 rounded-full bg-[#A4BE1D]"
              />
            </div>

            <p className="text-base leading-7 text-gray-600 sm:text-lg md:text-xl md:leading-9">
              Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s.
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
              md:px-10
              md:py-4
              md:text-base
              lg:mt-0
              lg:w-auto
            "
          >
            View All
          </button>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {professionals.map((person) => (
            <article
              key={person.name}
              className="group"
            >
              <div className="overflow-hidden rounded-xl">
                <Image
                  src={person.image}
                  alt={person.name}
                  width={800}
                  height={900}
                  sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                  className="
                    h-[300px]
                    w-full
                    object-contain
                    transition-transform
                    duration-500
                    group-hover:scale-105
                    sm:h-[350px]
                    md:h-[400px]
                  "
                />
              </div>

              <h3 className="mt-5 mb-3 text-2xl font-semibold text-black sm:text-3xl">
                {person.name}
              </h3>

              <p className="max-w-sm text-base italic leading-7 text-gray-600 sm:text-lg md:text-xl md:leading-8">
                {person.role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
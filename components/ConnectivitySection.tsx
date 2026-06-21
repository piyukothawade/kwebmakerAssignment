import Image from "next/image";

export default function ConnectivitySection() {
  const locations = [
    {
      name: "Hunter Valley Golf And Country Club",
      distance: "220m",
    },
    {
      name: "Rydges Resort Hunter Valley",
      distance: "550m",
    },
    {
      name: "Cressnock Airport",
      distance: "1.7km",
    },
    {
      name: "Cressnock CBD",
      distance: "7km",
    },
    {
      name: "Nulkaba Public School",
      distance: "4.8km",
    },
    {
      name: "Cressnock Hospital",
      distance: "7.3km",
    },
    {
      name: "McDonalds, KFC, Oporto",
      distance: "7km",
    },
  ];

  return (
    <section
      className="bg-white py-16 md:py-24"
      aria-labelledby="connectivity-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden border border-gray-300">
          <div className="grid lg:grid-cols-2">
            {/* Left Side */}
            <div
              className="
                bg-gradient-to-b
                from-[#0D4664]
                via-[#3E7A3D]
                to-[#83A61C]
                p-6
                text-white
                sm:p-8
                md:p-10
                lg:p-16
              "
            >
              <p className="mb-6 text-sm uppercase tracking-[0.25em] sm:text-base md:text-lg">
                Launching
              </p>

              <h2
                id="connectivity-heading"
                className="mb-8 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
              >
                Signature Slam Academy
                <br />
                Hunter Valley
              </h2>

              <h3 className="mb-8 text-2xl font-semibold sm:text-3xl">
                SSA Connectivity
              </h3>

              <ul className="space-y-5 md:space-y-6 lg:space-y-8">
                {locations.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3"
                  >
                    {/* Icon */}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-lg"
                    >
                      ⚑
                    </span>

                    {/* Location */}
                    <span className="min-w-0 text-sm sm:text-base md:text-lg">
                      {item.name}
                    </span>

                    {/* Divider */}
                    <div className="flex-1 border-b border-dashed border-white/40" />

                    {/* Distance */}
                    <span className="shrink-0 text-sm font-medium sm:text-base md:text-lg">
                      {item.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Side */}
            <div className="relative">
              <Image
                src="/bunglow.png"
                alt="Signature Slam Academy Connectivity Map"
                width={1200}
                height={1200}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="
                  h-[350px]
                  w-full
                  object-cover
                  sm:h-[500px]
                  md:h-[650px]
                  lg:h-full
                "
              />

              {/* Slider Dots */}
              <div
                className="
                  absolute
                  bottom-4
                  right-4
                  flex
                  gap-2
                  md:bottom-8
                  md:right-8
                  md:gap-3
                "
                aria-label="Image indicators"
              >
                <button
                  aria-label="Slide 1"
                  className="h-3 w-3 rounded-full bg-white md:h-4 md:w-4"
                />

                <button
                  aria-label="Slide 2"
                  className="h-3 w-3 rounded-full bg-white/50 md:h-4 md:w-4"
                />

                <button
                  aria-label="Slide 3"
                  className="h-3 w-3 rounded-full bg-white/50 md:h-4 md:w-4"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
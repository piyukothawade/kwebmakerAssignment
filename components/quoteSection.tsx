import Image from "next/image";

export default function QuoteSection() {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-32"
      aria-labelledby="quote-heading"
    >
      {/* Background Image */}
      <Image
        src="/background.jpg"
        alt="Tennis performance centre"
        fill
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[450px] max-w-6xl items-center px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <blockquote className="text-center">
            <h2
              id="quote-heading"
              className="
                mx-auto
                max-w-5xl
                text-xl
                font-bold
                leading-relaxed
                text-white/80
                sm:text-2xl
                md:text-4xl
                md:leading-tight
              "
            >
              “ We have created an environment ideal for building craft.
              Our goal is to be recognized as the best tennis performance
              centre in the world. ”
            </h2>
          </blockquote>

          {/* Divider */}
          <div className="mx-auto my-8 h-px w-full max-w-xs bg-white/50 sm:max-w-xl md:my-12 md:max-w-3xl" />

          {/* Author */}
          <footer className="mx-auto max-w-5xl text-center md:text-left">
            <cite className="not-italic">
              <h3 className="text-2xl font-medium text-white md:text-3xl">
                John Doe
              </h3>

              <p className="mt-2 text-base text-white/80 md:text-lg">
                Chairman
              </p>
            </cite>
          </footer>
        </div>
      </div>
    </section>
  );
}
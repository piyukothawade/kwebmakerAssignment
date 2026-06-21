"use client";

import Image from "next/image";
import { FaPlay } from "react-icons/fa";

export default function Facilities() {
  return (
    <section
      className="relative overflow-hidden bg-[#f7f7f7]"
      aria-labelledby="facilities-heading"
    >
      {/* Vertical Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden lg:flex justify-evenly pointer-events-none"
      >
        <div className="w-px bg-[#e5e5e5]" />
        <div className="w-px bg-[#e5e5e5]" />
        <div className="w-px bg-[#e5e5e5]" />
      </div>

      {/* Background Strip */}
      <div
        aria-hidden="true"
        className="
          absolute
          left-0
          right-0
          top-[420px]
          md:top-[460px]
          lg:top-[500px]
          h-[500px]
          md:h-[600px]
          lg:h-[700px]
          bg-gradient-to-r
          from-[#003A63]
          via-[#165A56]
          to-[#6B972D]
        "
      />

      {/* Watermark */}
      <div
        aria-hidden="true"
        className="
          hidden
          md:block
          absolute
          right-[-40px]
          lg:right-[-120px]
          top-[330px]
          text-[180px]
          lg:text-[500px]
          font-bold
          text-white/10
          leading-none
          select-none
        "
      >
        S
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 pt-16 md:pt-24 pb-20 md:pb-32">
        {/* Heading */}
        <div className="mb-12 md:mb-20">
          <div className="relative inline-block">
            <h2
              id="facilities-heading"
              className="
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-[72px]
                font-bold
                leading-none
                text-black
              "
            >
              Facilities
            </h2>

            <div className="absolute -top-1 md:-top-2 -right-5 md:-right-8 w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#A4BE1D]" />
          </div>

          <p
            className="
              mt-6
              md:mt-8
              text-base
              sm:text-lg
              md:text-[20px]
              leading-7
              md:leading-[34px]
              max-w-[420px]
              text-[#333]
            "
          >
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s.
          </p>
        </div>

        {/* TOP ROW */}
        <div className="flex flex-col lg:flex-row justify-start gap-8 lg:gap-20">
          {/* Tennis */}
          <div className="w-full lg:max-w-[550px]">
            <div className="relative overflow-hidden rounded-[22px] group">
              <Image
                src="/tenniscourt.jpg"
                alt="Tennis Courts"
                width={550}
                height={340}
                sizes="(max-width:768px) 100vw, 550px"
                className="
                  w-full
                  h-[240px]
                  sm:h-[300px]
                  lg:h-[340px]
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="Play Tennis video"
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center"
                >
                  <FaPlay className="text-black ml-1 text-sm" />
                </button>
              </div>
            </div>

            <div className="pt-6 md:pt-10">
              <h3 className="text-white text-2xl md:text-[32px] font-semibold mb-4">
                Tennis
              </h3>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-white rounded-full px-4 py-1 text-sm text-black">
                  9 Clay Courts
                </span>

                <span className="bg-white rounded-full px-4 py-1 text-sm text-black">
                  4 Hard Courts
                </span>
              </div>

              <p className="text-black text-base md:text-lg max-w-[420px]">
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s.
              </p>
            </div>
          </div>

          {/* Accommodation */}
          <div className="w-full lg:max-w-[550px]">
            <div className="relative overflow-hidden rounded-[22px] group">
              <Image
                src="/room.jpg"
                alt="Accommodation"
                width={550}
                height={340}
                sizes="(max-width:768px) 100vw, 550px"
                className="
                  w-full
                  h-[240px]
                  sm:h-[300px]
                  lg:h-[340px]
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="Play Accommodation video"
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center"
                >
                  <FaPlay className="text-black ml-1 text-sm" />
                </button>
              </div>
            </div>

            <div className="pt-6 md:pt-10">
              <h3 className="text-white text-2xl md:text-[32px] font-semibold mb-4">
                Accommodation
              </h3>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-white rounded-full px-4 py-1 text-sm text-black">
                  5 Star Hotel
                </span>
              </div>

              <p className="text-black text-base md:text-lg max-w-[420px]">
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s.
              </p>
            </div>
          </div>
        </div>

        {/* Spacer */}
        <div className="h-12 md:h-20 lg:h-28" />

        {/* BOTTOM ROW */}
        <div className="flex flex-col lg:flex-row justify-end gap-8 lg:gap-20">
          {/* Fitness */}
          <div className="w-full lg:max-w-[550px]">
            <div className="relative overflow-hidden rounded-[22px] group">
              <Image
                src="/fitness.jpg"
                alt="Fitness Center"
                width={550}
                height={340}
                sizes="(max-width:768px) 100vw, 550px"
                className="
                  w-full
                  h-[240px]
                  sm:h-[300px]
                  lg:h-[340px]
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="Play Fitness video"
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center"
                >
                  <FaPlay className="text-black ml-1 text-sm" />
                </button>
              </div>
            </div>

            <div className="pt-6 md:pt-10">
              <h3 className="text-black text-2xl md:text-[32px] font-semibold mb-4">
                Fitness
              </h3>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-[#A4BE1D] text-white rounded-full px-4 py-1 text-sm">
                  Gym
                </span>

                <span className="bg-[#A4BE1D] text-white rounded-full px-4 py-1 text-sm">
                  Fitness Room
                </span>
              </div>

              <p className="text-[#333] text-base md:text-lg max-w-[420px]">
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s.
              </p>
            </div>
          </div>

          {/* Recovery */}
          <div className="w-full lg:max-w-[550px]">
            <div className="relative overflow-hidden rounded-[22px] group">
              <Image
                src="/pool.jpg"
                alt="Recovery Facilities"
                width={550}
                height={340}
                sizes="(max-width:768px) 100vw, 550px"
                className="
                  w-full
                  h-[240px]
                  sm:h-[300px]
                  lg:h-[340px]
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="Play Recovery video"
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center"
                >
                  <FaPlay className="text-black ml-1 text-sm" />
                </button>
              </div>
            </div>

            <div className="pt-6 md:pt-10">
              <h3 className="text-black text-2xl md:text-[32px] font-semibold mb-4">
                Recovery
              </h3>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-[#A4BE1D] text-white rounded-full px-4 py-1 text-sm">
                  Spa
                </span>

                <span className="bg-[#A4BE1D] text-white rounded-full px-4 py-1 text-sm">
                  Pool
                </span>

                <span className="bg-[#A4BE1D] text-white rounded-full px-4 py-1 text-sm">
                  Massage
                </span>
              </div>

              <p className="text-[#333] text-base md:text-lg max-w-[420px]">
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
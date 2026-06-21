import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-20">
          {/* LEFT */}
          <div className="flex justify-center items-center">
  <Image
    src="/logo.png"
    alt="Signature Slam Academy Logo"
    width={170}
    height={120}
    className="h-[70px] md:h-[80px] lg:h-[90px] w-auto object-contain"
  />
</div>

          {/* RIGHT */}
          <div>
            {/* MENU */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-6 text-sm sm:text-base lg:text-lg text-black mb-10 md:mb-14 lg:mb-20">
              <div className="space-y-4 lg:space-y-10">
                <p>About Us</p>
                <p>Programs</p>
              </div>

              <div className="space-y-4 lg:space-y-10">
                <p>Coaches</p>
                <p>Amenities</p>
              </div>

              <div className="space-y-4 lg:space-y-10">
                <p>News</p>
                <p>Blogs</p>
              </div>

              <div>
                <p>Matches</p>
              </div>

              <div>
                <p>Events</p>
              </div>

              <div>
                <p>FAQs</p>
              </div>
            </div>

            <div className="border-t border-gray-400 mb-10 md:mb-12 lg:mb-16" />

            {/* BOTTOM */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-black">
              {/* Contact */}
              <div>
                <h3 className="text-[#A4BE1D] text-xl md:text-2xl font-semibold mb-5 md:mb-8">
                  Signature Slam Academy
                </h3>

                <p className="text-sm sm:text-base lg:text-lg mb-4 md:mb-6">
                  30 Wills Hill Road, Lovedale, NSW
                </p>

                <p className="text-sm sm:text-base lg:text-lg mb-3 md:mb-4">
                  📞 +91 5642589752
                </p>

                <p className="text-sm sm:text-base lg:text-lg break-all sm:break-normal">
                  ✉ info@ssagroup.com
                </p>
              </div>

              {/* Social */}
              <div>
                <h3 className="text-[#A4BE1D] text-xl md:text-2xl font-semibold mb-5 md:mb-8">
                  Connect with us
                </h3>

                <div className="flex gap-5 md:gap-6 lg:gap-8 text-xl md:text-2xl lg:text-[28px]">
                  <FaFacebookF className="cursor-pointer hover:opacity-70 transition" />
                  <FaXTwitter className="cursor-pointer hover:opacity-70 transition" />
                  <FaInstagram className="cursor-pointer hover:opacity-70 transition" />
                  <FaYoutube className="cursor-pointer hover:opacity-70 transition" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
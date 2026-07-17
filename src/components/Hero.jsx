import React from "react";
import {
  FaPlay,
  FaStar,
} from "react-icons/fa";

const mentors = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
];

function Hero() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[420px] max-w-[1280px] items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-2 lg:px-14">
        {/* Left Content */}
        <div className="relative z-10">
          <span className="inline-block rounded-full bg-[#f3efff] px-3 py-1 text-[10px] font-medium text-[#5938df]">
            Our Mentors
          </span>

          <h1 className="mt-4 max-w-[520px] text-[38px] font-bold leading-[1.2] tracking-[-1px] text-[#17171c] sm:text-[44px] lg:text-[42px]">
            Elevate your Skills
            <br />
            with our{" "}
            <span className="relative inline-block">
              Experts
              <span className="absolute bottom-[-5px] left-0 h-[6px] w-full -rotate-1 rounded-full bg-yellow-300" />
            </span>
          </h1>

          {/* Reviews */}
          <div className="mt-5 flex items-center gap-4">
            <div className="flex -space-x-3">
              {mentors.map((mentor, index) => (
                <img
                  key={index}
                  src={mentor}
                  alt="Mentor"
                  className="h-9 w-9 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>

            <div>
              <div className="flex gap-1 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} size={10} />
                ))}
              </div>

              <p className="mt-1 text-[10px] text-gray-600">
                2.5K Reviews
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button className="rounded-full bg-[#5938df] px-6 py-3 text-[11px] font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#4827ce] hover:shadow-xl">
              Explore courses
            </button>

            <button className="flex items-center gap-3 text-[11px] text-gray-700 transition hover:text-[#5938df]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#19191f] text-white">
                <FaPlay size={10} />
              </span>

              How it works
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative flex min-h-[350px] items-end justify-center lg:min-h-[390px]">
          <div className="absolute left-[15%] top-3 text-4xl text-yellow-400">
            ☀
          </div>

          <div className="absolute right-[12%] top-5 rotate-12 text-4xl text-violet-500">
            📘
          </div>

          <div className="absolute bottom-8 left-[18%] rotate-[-15deg] text-4xl">
            🎓
          </div>

          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=90"
            alt="Professional mentor"
            className="relative z-10 h-[310px] w-[230px] object-cover object-top [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%,0_25%)] sm:h-[370px] sm:w-[280px]"
          />

          <img
            src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=90"
            alt="Student"
            className="relative z-20 -ml-10 h-[260px] w-[190px] object-cover object-top sm:h-[320px] sm:w-[230px]"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
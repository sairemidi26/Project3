import React from "react";
import {
  FiShare2,
  FiLayers,
} from "react-icons/fi";

const tutorAvatars = [
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
];

function MentorIllustration() {
  return (
    <div className="relative mx-auto h-[215px] w-[220px] sm:h-[250px] sm:w-[250px]">
      {/* Purple Box */}
      <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-[#5938df]">
        {/* Decorative Icons */}
        <FiShare2
          className="absolute left-5 top-5 text-white/30"
          size={20}
        />

        <FiShare2
          className="absolute right-7 top-7 text-white/30"
          size={18}
        />

        <FiLayers
          className="absolute bottom-12 left-4 text-white/30"
          size={20}
        />

        <FiShare2
          className="absolute right-3 top-20 text-white/30"
          size={20}
        />

        {/* Mentor */}
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=90"
          alt="Experienced mentor"
          className="absolute bottom-0 left-1/2 z-10 h-[245px] w-[190px] -translate-x-1/2 object-cover object-top sm:h-[285px] sm:w-[220px]"
        />
      </div>

      {/* Badge */}
      <div className="absolute bottom-0 right-[-12px] z-20 rounded-[8px] bg-white px-3 py-2 shadow-lg sm:right-[-18px]">
        <div className="flex -space-x-2">
          {tutorAvatars.map((avatar, index) => (
            <img
              key={index}
              src={avatar}
              alt="Tutor"
              className="h-5 w-5 rounded-full border border-white object-cover"
            />
          ))}
        </div>

        <p className="mt-1 whitespace-nowrap text-[9px] text-gray-700">
          <span className="font-semibold text-gray-900">
            250+
          </span>{" "}
          Experienced Tutors
        </p>
      </div>
    </div>
  );
}

function BecomeMentor() {
  return (
    <section className="bg-white px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-[850px] items-center gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
        {/* Content */}
        <div>
          <span className="inline-block rounded-full bg-[#f2efff] px-3 py-1 text-[9px] font-medium text-[#5938df]">
            Become a Mentor
          </span>

          <h2 className="mt-3 max-w-[400px] text-[29px] font-semibold leading-[1.28] tracking-[-0.8px] text-[#19191f] sm:text-[31px]">
            Join Our Team —
            <br />
            Inspire Learners Today!
          </h2>

          <p className="mt-3 max-w-[365px] text-[10px] leading-[1.5] text-gray-700">
            Become a part of our passionate educator community and share your
            expertise with learners worldwide. As an instructor, you'll create
            engaging courses, guide students, and help shape their personal and
            professional success
          </p>

          <button className="mt-5 rounded-full bg-[#5938df] px-5 py-3 text-[10px] font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#4928cc] hover:shadow-lg active:scale-95">
            Join our team
          </button>
        </div>

        {/* Illustration */}
        <div className="flex justify-center lg:justify-end">
          <MentorIllustration />
        </div>
      </div>
    </section>
  );
}

export default BecomeMentor;
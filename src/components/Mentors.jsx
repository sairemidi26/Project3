import React from "react";
import {
  FiClock,
  FiUsers,
  FiArrowRight,
} from "react-icons/fi";

const mentors = [
  {
    name: "Sophie Johnson",
    role: "Data Analyst Mentor",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=90",
    watchTime: "20M+",
    followers: "10K+",
  },
  {
    name: "Colin Munro",
    role: "AI/ML Expert Mentor",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=90",
    watchTime: "35M+",
    followers: "12K+",
  },
];

function MentorCard({ mentor }) {
  return (
    <article className="group flex w-full max-w-[310px] items-center gap-4 rounded-[14px] bg-white p-[9px] shadow-[0_5px_25px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
      {/* Image */}
      <div className="h-[114px] w-[103px] shrink-0 overflow-hidden rounded-[9px] bg-gray-100">
        <img
          src={mentor.image}
          alt={mentor.name}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-1">
        <div>
          <h3 className="truncate text-[14px] font-semibold text-[#5a38e5]">
            {mentor.name}
          </h3>

          <p className="mt-1 truncate text-[10px] text-gray-700">
            {mentor.role}
          </p>
        </div>

        {/* Stats */}
        <div className="mt-3 flex gap-5">
          <div>
            <p className="text-[15px] font-semibold leading-none text-gray-900">
              {mentor.watchTime}
            </p>

            <span className="mt-1 flex items-center gap-1 text-[9px] text-gray-700">
              <FiClock size={9} />
              Watch time
            </span>
          </div>

          <div>
            <p className="text-[15px] font-semibold leading-none text-gray-900">
              {mentor.followers}
            </p>

            <span className="mt-1 flex items-center gap-1 text-[9px] text-gray-700">
              <FiUsers size={9} />
              Followers
            </span>
          </div>
        </div>

        <button className="mt-2 flex w-fit items-center gap-1 text-[10px] font-medium text-[#5a38e5] transition-all hover:gap-2">
          View profile
          <FiArrowRight size={12} />
        </button>
      </div>
    </article>
  );
}

function Mentors() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[850px]">
        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-[#f3efff] px-3 py-1 text-[10px] font-medium text-[#5a38e5]">
            Our Team
          </span>

          <h2 className="mt-3 text-[28px] font-semibold leading-tight tracking-[-0.8px] text-[#19191f] sm:text-[30px]">
            Learn from Industry Experts
          </h2>

          <p className="mx-auto mt-3 max-w-[390px] text-[10px] leading-[1.45] text-gray-700">
            Gain insights from industry experts and master real-world skills
            for career
            <br className="hidden sm:block" />
            growth and professional development
          </p>
        </div>

        {/* Cards */}
        <div className="mt-9 flex flex-col items-center justify-center gap-5 md:flex-row">
          {mentors.map((mentor) => (
            <MentorCard key={mentor.name} mentor={mentor} />
          ))}
        </div>

        {/* Button */}
        <div className="mt-9 flex justify-center">
          <button className="rounded-full bg-[#5a38e5] px-5 py-2.5 text-[10px] font-medium text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#4927cf] hover:shadow-lg active:scale-95">
            See all
          </button>
        </div>
      </div>
    </section>
  );
}

export default Mentors;
import React from "react";
import { FiMail } from "react-icons/fi";

function Newsletter() {
  return (
    <section className="bg-[#fafafa] px-4 py-16 sm:px-8 lg:px-16">
      <div className="relative mx-auto flex min-h-[253px] max-w-[642px] items-center justify-center overflow-hidden rounded-[14px] bg-[#5735dc] px-5 py-8 sm:px-10">
        {/* Left Image */}
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=90"
          alt="Student"
          className="absolute bottom-0 left-[-5px] z-10 h-[238px] w-[150px] rounded-t-[80px] object-cover object-top sm:left-[-10px] sm:h-[245px] sm:w-[160px]"
        />

        {/* Right Image */}
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=90"
          alt="Student"
          className="absolute bottom-0 right-[-5px] z-10 h-[238px] w-[150px] rounded-t-[80px] object-cover object-top sm:right-[-10px] sm:h-[245px] sm:w-[160px]"
        />

        {/* Content */}
        <div className="relative z-20 w-full max-w-[350px] text-center">
          <h2 className="text-[25px] font-semibold leading-[1.45] text-white sm:text-[27px]">
            Subscribe to our
            <br />
            newsletter for updates
          </h2>

          <p className="mx-auto mt-2 max-w-[290px] text-[9px] leading-[1.5] text-white/80 sm:text-[10px]">
            Stay informed with the latest news, insights, and updates
            <br className="hidden sm:block" />
            delivered straight to your inbox
          </p>

          <form
            className="mx-auto mt-4 flex max-w-[285px] items-center gap-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="flex h-[33px] flex-1 items-center gap-2 rounded-full border border-white/30 px-3 transition focus-within:border-white">
              <FiMail size={13} className="text-white/80" />

              <input
                type="email"
                required
                placeholder="Email address"
                className="w-full bg-transparent text-[10px] text-white outline-none placeholder:text-white/60"
              />
            </div>

            <button
              type="submit"
              className="h-[33px] rounded-full bg-white px-5 text-[10px] font-medium text-[#5735dc] transition duration-300 hover:scale-105 hover:bg-gray-100 hover:shadow-lg active:scale-95"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
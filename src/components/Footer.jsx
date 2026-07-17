import React from "react";
import {
  FiMail,
  FiChevronRight,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
} from "react-icons/fi";
import {
  FaApple,
  FaGooglePlay,
} from "react-icons/fa";

const companyLinks = [
  "Home",
  "Mentors",
  "About us",
  "Contact us",
];

const courseLinks = [
  "UI/UX Designing",
  "Web Development",
  "Data Visualization",
  "Digital Marketing",
  "AI/ML",
];

function Logo() {
  return (
    <a
      href="#home"
      className="flex items-center gap-1.5 text-[17px] font-semibold text-white"
    >
      <span className="text-[20px]">✺</span>
      Sparkly
    </a>
  );
}

function NewsletterForm() {
  return (
    <form
      className="mt-6 flex flex-col items-start gap-2.5"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="flex h-[33px] w-[205px] items-center gap-2 rounded-full border border-white/30 px-3 transition focus-within:border-white">
        <FiMail size={12} className="text-white/80" />

        <input
          type="email"
          required
          placeholder="Email address"
          className="w-full bg-transparent text-[10px] text-white outline-none placeholder:text-white/70"
        />
      </div>

      <button
        type="submit"
        className="h-[33px] rounded-full bg-white px-5 text-[10px] font-medium text-[#5735dc] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-lg active:scale-95"
      >
        Submit
      </button>
    </form>
  );
}

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="text-[14px] font-semibold text-white">
        {title}
      </h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-[10px] text-white/80 transition hover:text-white"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DownloadButton({ type }) {
  const isApple = type === "apple";

  return (
    <a
      href="#"
      className="flex h-[33px] w-[120px] items-center justify-between rounded-[7px] bg-[#704fe7] px-3 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8062ed] hover:shadow-lg"
    >
      <div className="flex items-center gap-2">
        {isApple ? (
          <FaApple size={14} />
        ) : (
          <FaGooglePlay size={13} />
        )}

        <span className="text-[10px] font-medium">
          {isApple ? "App store" : "Play store"}
        </span>
      </div>

      <FiChevronRight size={13} />
    </a>
  );
}

function SocialIcons() {
  return (
    <div className="flex items-center gap-3">
      <a
        href="#"
        aria-label="X"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white hover:text-[#5735dc]"
      >
        <span className="text-[11px] font-semibold">
          𝕏
        </span>
      </a>

      <a
        href="#"
        aria-label="Facebook"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white hover:text-[#5735dc]"
      >
        <FiFacebook size={13} />
      </a>

      <a
        href="#"
        aria-label="Instagram"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white hover:text-[#5735dc]"
      >
        <FiInstagram size={13} />
      </a>

      <a
        href="#"
        aria-label="LinkedIn"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white hover:text-[#5735dc]"
      >
        <FiLinkedin size={13} />
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#5735dc] px-6 py-12 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-[970px]">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:gap-14">
          {/* Newsletter */}
          <div>
            <Logo />
            <NewsletterForm />
          </div>

          {/* Company */}
          <FooterLinks
            title="Company"
            links={companyLinks}
          />

          {/* Courses */}
          <FooterLinks
            title="Courses"
            links={courseLinks}
          />

          {/* App Download */}
          <div>
            <h3 className="text-[14px] font-semibold text-white">
              Download our app
            </h3>

            <div className="mt-5 flex flex-col gap-2">
              <DownloadButton type="apple" />
              <DownloadButton type="google" />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-9 h-px bg-white/15" />

        {/* Bottom */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="text-[10px] text-white/80">
            © Sparkly Inc. All Rights Reserved.
          </p>

          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
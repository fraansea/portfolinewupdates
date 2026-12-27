import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const RESUME_PATH = "/Francis Gigi Resume.pdf";
const WHATSAPP_URL = "https://wa.me/+919495703736";

function useThrissurTime() {
  const format = () =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());

  const [time, setTime] = useState<string>(() => format());

  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const time = useThrissurTime();

  useEffect(() => {
    const onScroll = () => {
      const threshold = location.pathname === "/" ? window.innerHeight * 5.1 : 18;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[rgba(22,22,26,0.1)] bg-[#EFECE6]/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-[72px] w-full max-w-[1360px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        {/* Left identity */}
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex flex-col justify-self-start leading-[1.15] text-[#16161A] no-underline"
        >
          <span className="font-sans text-[15px] font-semibold tracking-[-0.01em]">
            Francis Gigi
          </span>
          <span className="font-sans text-[12.5px] text-[#9A99A0]">
            Product &amp; brand designer
          </span>
        </Link>

        {/* Center editorial nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          <Link
            to="/projects"
            className="folia-nav-link"
            data-active={location.pathname.startsWith("/projects")}
          >
            Index
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="folia-nav-link cursor-pointer bg-transparent"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("services")}
            className="folia-nav-link cursor-pointer bg-transparent"
          >
            Services
          </button>
          <Link
            to="/gallery"
            className="folia-nav-link"
            data-active={location.pathname === "/gallery"}
          >
            Gallery
          </Link>
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="folia-nav-link"
          >
            Résumé
          </a>
        </nav>

        {/* Right live clock + CTA */}
        <div className="hidden items-center gap-4 justify-self-end lg:flex">
          <span className="whitespace-nowrap font-sans text-[13px] text-[#9A99A0]">
            <strong className="font-medium tabular-nums text-[#16161A]">
              {time}
            </strong>{" "}
            Thrissur
          </span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#16161A] px-4 font-sans text-[12.5px] font-medium text-[#EFECE6] transition-colors hover:bg-[#9B1C31]"
          >
            <span>Let’s talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-full border border-[rgba(22,22,26,0.14)] text-[#16161A] lg:hidden"
        >
          {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {isMenuOpen && (
        <div className="border-t border-[rgba(22,22,26,0.1)] bg-[#FBFAF7] px-6 py-7 lg:hidden">
          <div className="flex flex-col gap-4">
            <Link
              to="/projects"
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-[rgba(22,22,26,0.08)] pb-3 font-serif text-[26px] font-light text-[#16161A]"
            >
              Index
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection("about")}
              className="border-b border-[rgba(22,22,26,0.08)] pb-3 text-left font-serif text-[26px] font-light text-[#16161A]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("services")}
              className="border-b border-[rgba(22,22,26,0.08)] pb-3 text-left font-serif text-[26px] font-light text-[#16161A]"
            >
              Services
            </button>
            <Link
              to="/gallery"
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-[rgba(22,22,26,0.08)] pb-3 font-serif text-[26px] font-light text-[#16161A]"
            >
              Gallery
            </Link>
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-[rgba(22,22,26,0.08)] pb-3 font-serif text-[26px] font-light text-[#16161A]"
            >
              Résumé
            </a>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="font-sans text-[13px] text-[#9A99A0]">
              <strong className="font-medium tabular-nums text-[#16161A]">
                {time}
              </strong>{" "}
              Thrissur
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#16161A] px-5 font-sans text-[13px] font-medium text-[#EFECE6]"
            >
              <span>Let’s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

const EMAIL = "francis19gigi21@gmail.com";
const WHATSAPP_URL = "https://wa.me/+919495703736";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/francis-gigi-kuyilanparambil-39942a27b/";
const INSTAGRAM_URL =
  "https://www.instagram.com/fraansea?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const GITHUB_URL = "https://github.com/fraansea";
const RESUME_PATH = "/Francis Gigi Resume.pdf";

export const Footer: React.FC = () => {
  const [time, setTime] = useState(() =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date()),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="w-full border-t border-[rgba(22,22,26,0.1)] bg-[#EFECE6] px-5 pb-12 pt-24 text-[#16161A] sm:px-8 lg:pt-32"
    >
      <div className="mx-auto max-w-[1296px]">
        <Reveal>
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="folia-eyebrow">The end — for now</span>
            <SplitHeading
              as="h2"
              staggerMs={55}
              className="mt-5 max-w-[12ch] font-serif text-[clamp(46px,6.6vw,88px)] font-light leading-[1.02] tracking-[-0.035em] text-[#16161A]"
              parts={[
                { text: "Let’s write the" },
                {
                  text: "next chapter.",
                  italic: true,
                  className: "text-[#9B1C31]",
                },
              ]}
            />
            <a
              href={`mailto:${EMAIL}`}
              className="mt-8 inline-block max-w-full break-all border-b border-[rgba(22,22,26,0.18)] pb-1.5 font-serif text-[clamp(20px,2.4vw,30px)] font-light leading-[1.2] text-[#16161A] transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
            >
              {EMAIL}
            </a>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <span className="folia-eyebrow">Thrissur, Kerala · Remote</span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#16161A] px-6 font-sans text-[13.5px] font-medium text-[#EFECE6] transition-colors hover:bg-[#9B1C31]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        </Reveal>

        {/* Colophon grid */}
        <Reveal delay={100}>
        <div className="mt-24 grid grid-cols-1 gap-10 border-t border-[rgba(22,22,26,0.1)] pt-8 sm:grid-cols-2 lg:mt-28 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <h4 className="folia-eyebrow mb-3.5">Colophon</h4>
            <p className="max-w-[34ch] font-sans text-[14px] leading-[1.6] text-[#5C5B63]">
              Francis Gigi — product &amp; brand designer in Thrissur, Kerala.
              Set in Newsreader &amp; Inter Tight. Vol. 07, {year}.
            </p>
          </div>

          <div>
            <h4 className="folia-eyebrow mb-3.5">Pages</h4>
            <div className="flex flex-col font-sans text-[14px] leading-[2] text-[#5C5B63]">
              <Link to="/projects" className="w-fit hover:text-[#9B1C31]">
                Index
              </Link>
              <a href="/#about" className="w-fit hover:text-[#9B1C31]">
                About
              </a>
              <a href="/#services" className="w-fit hover:text-[#9B1C31]">
                Services
              </a>
              <Link to="/gallery" className="w-fit hover:text-[#9B1C31]">
                Gallery
              </Link>
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit hover:text-[#9B1C31]"
              >
                Résumé
              </a>
            </div>
          </div>

          <div>
            <h4 className="folia-eyebrow mb-3.5">Elsewhere</h4>
            <div className="flex flex-col font-sans text-[14px] leading-[2] text-[#5C5B63]">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1 hover:text-[#9B1C31]"
              >
                LinkedIn <span className="text-[11px]">↗</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1 hover:text-[#9B1C31]"
              >
                Instagram <span className="text-[11px]">↗</span>
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1 hover:text-[#9B1C31]"
              >
                GitHub <span className="text-[11px]">↗</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex w-fit items-center gap-1 hover:text-[#9B1C31]"
              >
                Email <span className="text-[11px]">↗</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="folia-eyebrow mb-3.5">Local time</h4>
            <p className="font-sans text-[14px] font-medium tabular-nums text-[#16161A]">
              {time} IST
            </p>
            <p className="mt-1 font-sans text-[13.5px] text-[#5C5B63]">
              in Thrissur, India
            </p>
            <p className="mt-3 font-sans text-[13px] text-[#9A99A0]">
              Replies within a day
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-[rgba(22,22,26,0.08)] pt-6 font-sans text-[12.5px] text-[#9A99A0] sm:flex-row sm:items-center">
          <span>© {year} Francis Gigi. All rights reserved.</span>
          <span>Thrissur, Kerala · Design &amp; Code</span>
        </div>
        </Reveal>
      </div>
    </footer>
  );
};

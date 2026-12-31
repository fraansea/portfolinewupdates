import React, { useEffect, useRef, useState } from "react";

interface ContactStickerProps {
  /** Whether the parent Contact band is actively hovered/focused. */
  active?: boolean;
  /** Flight path direction so the plane loops through open pastel-pink space on desktop vs mobile. */
  popDirection?: "left" | "up-right";
  /** Positioning and sizing classes applied to the outer wrapper. */
  className?: string;
}

const MESSAGES = [
  { tag: "AIRMAIL", text: "francis19gigi21@gmail.com", bg: "#FFF5B5", accent: "#FF622F" },
  { tag: "PING", text: "Let's build something cool", bg: "#C4FF72", accent: "#151518" },
  { tag: "WHATSAPP", text: "+91 94957 03736", bg: "#CAE5F0", accent: "#15C97B" },
  { tag: "SOCIAL", text: "@fraansea · Say hi!", bg: "#FFFFFF", accent: "#B7A6F6" },
];

// Desktop 380×120 flight canvas: starts inside badge (346, 86), does a graceful loop-de-loop,
// and finishes gliding upright up-right toward (104, 38) so the plane lands with nose tilted up!
const DESKTOP_PATH =
  "M 346 86 C 308 16, 224 14, 212 58 C 204 88, 250 100, 260 66 C 272 28, 178 14, 128 48 C 102 66, 84 62, 98 40";

// Mobile 210×110 flight canvas: starts inside badge (24, 86), loops playfully up-right to (148, 24).
const MOBILE_PATH =
  "M 24 86 C 48 16, 114 14, 108 54 C 104 78, 76 76, 84 48 C 94 18, 128 18, 148 30";

/** Crisp symmetric origami dart oriented along +X so offset-rotate aligns nose-first cleanly. */
const PaperPlaneIcon: React.FC<{ color: string; className?: string }> = ({
  color,
  className = "",
}) => (
  <svg viewBox="0 0 36 28" className={className} fill="none" aria-hidden="true">
    <path
      d="M2 3 L34 14 L2 25 L8 14 Z"
      fill="#FFFDF8"
      stroke="#151518"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path d="M8 14 L34 14" stroke="#151518" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M8 14 L2 25 L15 16.5 Z" fill={color} fillOpacity="0.9" stroke="#151518" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

/**
 * Creative Contact badge:
 * At rest, an origami paper airplane waits inside the pastel-blue seal.
 * On hover/tap, it launches out along an animated dashed loop-de-loop flight trail,
 * scatters tiny ink sparks, hovers in open pink space, and drops a message tag.
 */
const ContactSticker: React.FC<ContactStickerProps> = ({
  active = false,
  popDirection = "left",
  className = "",
}) => {
  const [selfActive, setSelfActive] = useState(false);
  const [flightSeq, setFlightSeq] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const prevEngagedRef = useRef(false);
  const tapTimerRef = useRef<number | null>(null);

  const engaged = active || selfActive;

  useEffect(() => {
    if (engaged && !prevEngagedRef.current) {
      setFlightSeq((s) => s + 1);
      setMsgIdx((i) => (i + 1) % MESSAGES.length);
    }
    prevEngagedRef.current = engaged;
  }, [engaged]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const triggerLaunch = () => {
    setSelfActive(true);
    setFlightSeq((s) => s + 1);
    setMsgIdx((i) => (i + 1) % MESSAGES.length);
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = window.setTimeout(() => {
      setSelfActive(false);
    }, 2400);
  };

  const isMobile = popDirection === "up-right";
  const pathD = isMobile ? MOBILE_PATH : DESKTOP_PATH;
  const msg = MESSAGES[msgIdx];

  return (
    <span
      onPointerEnter={() => setSelfActive(true)}
      onPointerLeave={() => setSelfActive(false)}
      onTouchStart={triggerLaunch}
      className={`relative z-20 inline-flex shrink-0 select-none items-center justify-center ${className}`}
    >
      {/* Expanding radar ping right as the plane launches */}
      {flightSeq > 0 && (
        <span
          key={`ring-${flightSeq}`}
          aria-hidden="true"
          className="animate-contact-ring-burst pointer-events-none absolute left-1/2 top-1/2 h-full w-full rounded-full border-2 border-black/70"
        />
      )}

      {/* Animated loop-de-loop flight stage */}
      {engaged && (
        <span
          key={`flight-${flightSeq}`}
          aria-hidden="true"
          className={`pointer-events-none absolute z-0 ${
            isMobile
              ? "bottom-0 left-0 h-[110px] w-[210px]"
              : "bottom-0 right-0 h-[120px] w-[380px]"
          }`}
        >
          {/* Hand-drawn dashed flight path drawing live along the loop-de-loop */}
          <svg
            viewBox={isMobile ? "0 0 210 110" : "0 0 380 120"}
            className="h-full w-full overflow-visible"
            fill="none"
          >
            <defs>
              <mask id={`trail-reveal-${popDirection}-${flightSeq}`}>
                <path
                  d={pathD}
                  pathLength={100}
                  stroke="#fff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="100"
                  className="animate-contact-trail-draw"
                />
              </mask>
            </defs>
            <path
              d={pathD}
              stroke="#151518"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeDasharray="6 6"
              mask={`url(#trail-reveal-${popDirection}-${flightSeq})`}
              opacity="0.72"
            />
            {/* Tiny zine sparkles twinkling along the loop */}
            {isMobile ? (
              <>
                <circle cx="72" cy="24" r="3" fill={msg.accent} stroke="#000" strokeWidth="1" className="animate-contact-spark-twinkle" style={{ animationDelay: "0.24s", transformOrigin: "72px 24px" }} />
                <path d="M108 16 L110.2 21.8 L116 24 L110.2 26.2 L108 32 L105.8 26.2 L100 24 L105.8 21.8 Z" fill="#C4FF72" stroke="#000" strokeWidth="1" className="animate-contact-spark-twinkle" style={{ animationDelay: "0.42s", transformOrigin: "108px 24px" }} />
              </>
            ) : (
              <>
                <path d="M236 20 L238.5 26.5 L245 29 L238.5 31.5 L236 38 L233.5 31.5 L227 29 L233.5 26.5 Z" fill="#C4FF72" stroke="#000" strokeWidth="1.2" className="animate-contact-spark-twinkle" style={{ animationDelay: "0.26s", transformOrigin: "236px 29px" }} />
                <circle cx="248" cy="86" r="3.6" fill={msg.accent} stroke="#000" strokeWidth="1.2" className="animate-contact-spark-twinkle" style={{ animationDelay: "0.45s", transformOrigin: "248px 86px" }} />
                <path d="M174 22 L176 27 L181 29 L176 31 L174 36 L172 31 L167 29 L172 27 Z" fill="#B7A6F6" stroke="#000" strokeWidth="1.1" className="animate-contact-spark-twinkle" style={{ animationDelay: "0.58s", transformOrigin: "174px 29px" }} />
              </>
            )}
          </svg>

          {/* Origami plane literally flying the exact loop-de-loop curve via offset-path */}
          <span
            className="animate-contact-plane-fly absolute left-0 top-0"
            style={{
              offsetPath: `path('${pathD}')`,
              offsetRotate: "auto 0deg",
            }}
          >
            <span className="animate-contact-plane-hover block">
              <PaperPlaneIcon
                color={msg.accent}
                className={isMobile ? "h-[24px] w-[30px] drop-shadow-[0_4px_6px_rgba(0,0,0,0.18)]" : "h-[30px] w-[38px] drop-shadow-[0_6px_8px_rgba(0,0,0,0.2)]"}
              />
            </span>
          </span>

          {/* Unfurling airmail message tag right beneath where the plane parks */}
          <span
            className="animate-contact-note-pop absolute z-20 whitespace-nowrap rounded-[4px] border-[1.6px] border-black px-2 py-0.5 shadow-[3px_4px_0_#000] md:px-2.5 md:py-1"
            style={{
              backgroundColor: msg.bg,
              left: isMobile ? "128px" : "98px",
              top: isMobile ? "46px" : "68px",
            }}
          >
            <span className="flex items-center gap-1 font-mono text-[6.5px] font-bold uppercase tracking-[0.05em] text-black md:gap-1.5 md:text-[8.5px] md:tracking-[0.06em]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full border border-black/60"
                style={{ backgroundColor: msg.accent }}
              />
              <span className="text-black/55">{msg.tag}</span>
              <span>{msg.text}</span>
            </span>
          </span>
        </span>
      )}

      {/* Pastel-blue scalloped circle launchpad */}
      <span
        className={`relative z-10 flex h-full w-full items-center justify-center rounded-full border-[1.8px] border-black bg-[#CAE5F0] text-black shadow-[3px_3px_0_#000] transition-transform duration-300 group-hover:scale-105 ${
          engaged ? "animate-contact-badge-pop" : ""
        }`}
      >
        {/* Waiting origami plane inside the launchpad — lifts off when engaged */}
        <span
          className="transition-all duration-200"
          style={{
            opacity: engaged ? 0.16 : 1,
            transform: engaged ? "translate(8px, -10px) scale(0.55) rotate(-18deg)" : "rotate(-16deg)",
          }}
        >
          <PaperPlaneIcon
            color={engaged ? msg.accent : "#FF7E4D"}
            className="h-[22px] w-[28px] md:h-[28px] md:w-[36px]"
          />
        </span>

        {/* Live color-cycling wax seal dot */}
        <span
          aria-hidden="true"
          className={`absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-[1.5px] border-black shadow-sm transition-transform duration-300 ${
            engaged ? "animate-contact-seal-cycle scale-[1.15]" : "bg-[#FF7E4D]"
          }`}
        />
      </span>
    </span>
  );
};

export default ContactSticker;


const marqueeItems = [
  "WEB DEVELOPMENT",
  "FRONTEND DEVELOPMENT",
  "BACKEND DEVELOPMENT",
  "FULLSTACK DEVELOPMENT",
  "DEVOPS",
];

export default function Marquee() {
  return (
    <section
      aria-label="Technologies and expertise"
      className="relative w-full overflow-hidden border-y border-[#353A34] bg-[#C5F36A] py-5"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center gap-8 pr-8"
            aria-hidden={group === 1}
          >
            {marqueeItems.map((item, index) => (
              <div
                key={`${group}-${index}`}
                className="flex items-center gap-8"
              >
                <span className="whitespace-nowrap font-mono text-sm font-bold tracking-wider text-[#111311] md:text-base">
                  {item}
                </span>

                <span className="text-xl font-bold text-[#111311]">
                  ✳
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

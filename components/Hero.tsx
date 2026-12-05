import Image from "next/image";

const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "MongoDB",
  "Snowflake",
  "SQL",
  "Python",
  "Power BI",
  "Agentic AI",
];
const tickerItems: string[] = Array(3).fill(stack).flat();

export function Hero() {
  return (
    <section id="home" className="section pt-28 pb-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-y border-ink/15 flex items-stretch">
          <span className="flex shrink-0 items-center border-r border-ink/15 py-4 pr-6 font-mono text-xs uppercase tracking-widest text-ink/50">
            Core stack
          </span>
          <p className="sr-only">
            Core stack: TypeScript, React, Next.js, MongoDB, Snowflake, SQL,
            Python, Power BI, Agentic AI.
          </p>
          <div className="flex-1 overflow-hidden" aria-hidden="true">
            <div className="flex w-max animate-ticker py-4 hover:[animation-play-state:paused]">
              {[0, 1].map((half) => (
                <ul key={half} className="flex shrink-0">
                  {tickerItems.map((item, i) => (
                    <li
                      key={`${half}-${i}`}
                      className="flex items-center font-mono text-sm uppercase tracking-wider text-ink/80"
                    >
                      <span className="px-6">{item}</span>
                      <span className="text-pine">&middot;</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-8">
            <p className="font-mono text-sm uppercase tracking-[0.25em] text-pine">
              Web Developer &amp; Data Engineer
            </p>
            <h1 className="font-display text-6xl md:text-7xl xl:text-8xl leading-[0.95] tracking-tight mt-5">
              Lemine Mbareck
            </h1>

            <p className="mt-10 text-xl leading-relaxed text-ink/80 max-w-2xl">
              I build and maintain websites and web apps with HTML, CSS,
              JavaScript, React, and Next.js, and I plan for accessibility and
              search before launch. By day I build data pipelines and
              reporting at the Walton Arts Center and Walmart AMP with
              Snowflake, SQL, Python, and Power BI. CD Freight, a relay freight
              marketplace I built, is live at{" "}
              <a
                href="https://cdfreight.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-1 hover:text-pine transition-colors"
              >
                cdfreight.com
              </a>
              .
            </p>
            <p className="mt-5 text-xl leading-relaxed text-ink/80 max-w-2xl">
              I trained as a journalist: a B.A. in Journalism focused on new
              media, then an M.A. in Journalism at the University of
              Arkansas as a Fulbright Scholar, where I used APIs and text
              mining to analyze news coverage. Before moving into tech, I spent
              six years in nonprofits, advocating for low-income and vulnerable
              communities. The legal services program I built and led was
              recognized with the 2024 Arkansas Access to Justice Award.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#projects"
                className="bg-pine text-paper px-7 py-3.5 font-medium hover:bg-pine-deep transition-colors"
              >
                View projects
              </a>
              <a
                href="/Lemine-Mbareck-Resume-Web.pdf"
                download
                className="font-mono text-sm underline underline-offset-4 decoration-1 hover:text-pine transition-colors"
              >
                Web resume (PDF) &#8595;
              </a>
              <a
                href="/Lemine-Mbareck-Resume-Software.pdf"
                download
                className="font-mono text-sm underline underline-offset-4 decoration-1 hover:text-pine transition-colors"
              >
                Software resume (PDF) &#8595;
              </a>
              <a
                href="/Lemine-Mbareck-Resume.pdf"
                download
                className="font-mono text-sm underline underline-offset-4 decoration-1 hover:text-pine transition-colors"
              >
                Data resume (PDF) &#8595;
              </a>
              <a
                href="https://linkedin.com/in/lemine-mbareck"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm underline underline-offset-4 decoration-1 hover:text-pine transition-colors"
              >
                LinkedIn &#8599;
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <figure>
              <div className="relative aspect-[4/5] border border-ink/15">
                <Image
                  src="/images/profile.jpg"
                  alt="Lemine Mbareck"
                  fill
                  className="object-cover object-center grayscale hover:grayscale-0 transition duration-700"
                  sizes="(max-width: 1024px) 100vw, 360px"
                  priority
                  quality={90}
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-mono text-xs text-ink/50">
                <span>Fayetteville, Arkansas</span>
                <span>2026</span>
              </figcaption>
            </figure>
          </div>
        </div>

      </div>
    </section>
  );
}

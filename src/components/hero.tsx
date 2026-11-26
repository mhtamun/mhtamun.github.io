import Link from "next/link";

interface HeroData {
  name: string;
  title: string;
  description: string;
  ctaButtons: {
    primary: {
      text: string;
      href: string;
      icon: string;
    };
    secondary: {
      text: string;
      href: string;
      icon: string;
    };
  };
  socialLinks?: {
    github: string;
    linkedin: string;
  };
}

interface HeroProps {
  data: HeroData;
}

const Hero = ({ data }: HeroProps) => {
  const nameParts = data.name.trim().split(/\s+/);
  const firstName = nameParts[0] ?? data.name;
  const restName = nameParts.slice(1).join(" ");

  return (
    <section className="min-h-screen flex items-center pt-24 pb-16 px-4 md:px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-[1.35fr_0.65fr] gap-10 md:gap-16 items-end">
        <div>
          <h1 className="font-display font-semibold text-[clamp(3rem,8vw,5.5rem)] leading-[0.92] tracking-[-0.03em] text-[var(--qb-parchment)] mb-5 animate-fade-in">
            {firstName}
            {restName ? (
              <>
                <br />
                {restName}
              </>
            ) : null}
          </h1>
          <p className="font-ui text-lg md:text-xl text-[var(--qb-body)] mb-5 animate-fade-in delay-200">
            {data.title}
          </p>
          <p className="font-ui text-[var(--qb-body)] text-base md:text-lg leading-relaxed max-w-xl mb-9 animate-fade-in delay-300">
            {data.description}
          </p>
          <div className="flex flex-wrap gap-3 animate-fade-in delay-400">
            <Link
              href={data.ctaButtons.primary.href}
              className="font-ui inline-flex items-center px-5 py-3 text-sm bg-[var(--qb-burgundy)] text-[var(--qb-parchment)] hover:bg-[var(--qb-burgundy-hover)] transition-colors duration-300"
            >
              {data.ctaButtons.primary.text}
            </Link>
            <Link
              href={data.ctaButtons.secondary.href}
              className="font-ui inline-flex items-center px-5 py-3 text-sm border border-[rgba(244,241,234,0.35)] text-[var(--qb-parchment)] hover:border-[rgba(244,241,234,0.7)] transition-colors duration-300"
            >
              {data.ctaButtons.secondary.text}
            </Link>
          </div>
          {data.socialLinks ? (
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 animate-fade-in delay-500">
              <a
                href={data.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-base text-[var(--qb-body)] hover:text-[var(--qb-parchment)] transition-colors"
              >
                GitHub
              </a>
              <a
                href={data.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-base text-[var(--qb-body)] hover:text-[var(--qb-parchment)] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          ) : null}
        </div>

        <div className="flex justify-start md:justify-end animate-fade-in delay-200 mt-2 md:mt-0">
          <div className="relative w-36 h-44 md:w-52 md:h-64 border border-[rgba(244,241,234,0.22)] overflow-hidden">
            <img
              src="/assets/images/profile.png"
              alt={data.name}
              className="w-full h-full object-cover grayscale-[20%] contrast-[1.05]"
              loading="eager"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

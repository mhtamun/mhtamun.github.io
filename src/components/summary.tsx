interface SummaryData {
  textBig: string;
  textSmall: string;
  contactInfo: {
    location: string;
    email: string;
    github: string;
    portfolio: string;
    linkedin: string;
  };
}

interface SummaryProps {
  data: SummaryData;
}

const Summary = ({ data }: SummaryProps) => {
  const links = [
    { icon: "fas fa-map-marker-alt", label: data.contactInfo.location },
    {
      icon: "fas fa-envelope",
      label: data.contactInfo.email,
      href: `mailto:${data.contactInfo.email}`,
    },
    {
      icon: "fab fa-github",
      label: data.contactInfo.github.replace(/^https?:\/\//, ""),
      href: data.contactInfo.github,
    },
    {
      icon: "fas fa-globe",
      label: data.contactInfo.portfolio.replace(/^https?:\/\//, ""),
      href: data.contactInfo.portfolio,
    },
    {
      icon: "fab fa-linkedin",
      label: "LinkedIn",
      href: data.contactInfo.linkedin,
    },
  ];

  return (
    <section id="summary" className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--qb-line)]">
      <div className="container mx-auto max-w-3xl">
        <p className="qb-label mb-3 text-center">About</p>
        <h2 className="qb-section-title text-center mb-12">About me</h2>
        <div className="animate-on-scroll space-y-5">
          {data.textBig.split(/\n\n+/).map((para, index) => (
            <p
              key={index}
              className="font-ui text-[var(--qb-muted)] leading-relaxed text-lg md:text-xl text-center"
            >
              {para}
            </p>
          ))}
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {links.map((item, index) =>
              item.href ? (
                <a
                  key={index}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="font-ui text-sm text-[var(--qb-parchment)]/80 hover:text-[var(--qb-parchment)] inline-flex items-center gap-2 transition-colors"
                >
                  <i className={`${item.icon} text-[0.7rem] opacity-60`}></i>
                  <span>{item.label}</span>
                </a>
              ) : (
                <span
                  key={index}
                  className="font-ui text-sm text-[var(--qb-parchment)]/80 inline-flex items-center gap-2"
                >
                  <i className={`${item.icon} text-[0.7rem] opacity-60`}></i>
                  <span>{item.label}</span>
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Summary;

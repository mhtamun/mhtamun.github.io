interface FooterData {
  name: string;
  title: string;
  social: {
    linkedin: string;
    github: string;
    email: string;
  };
}

interface FooterProps {
  data: FooterData;
}

const Footer = ({ data }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-14 px-4 md:px-6 border-t border-[var(--qb-line)] bg-[var(--qb-ink-elevated)]">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="font-display font-semibold text-2xl text-[var(--qb-parchment)] mb-1">
              {data.name}
            </h2>
            <p className="qb-label">{data.title}</p>
          </div>

          <div className="flex gap-5">
            <a
              href={`https://linkedin.com/in/${data.social.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui text-sm text-[var(--qb-muted)] hover:text-[var(--qb-parchment)] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`https://github.com/${data.social.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui text-sm text-[var(--qb-muted)] hover:text-[var(--qb-parchment)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${data.social.email}`}
              className="font-ui text-sm text-[var(--qb-muted)] hover:text-[var(--qb-parchment)] transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--qb-line)] text-center">
          <p className="qb-label">
            © {currentYear} {data.name}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

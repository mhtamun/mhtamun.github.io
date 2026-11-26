interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  icon: string;
}

interface EducationData {
  items: EducationItem[];
}

interface EducationProps {
  data: EducationData;
}

const Education = ({ data }: EducationProps) => {
  return (
    <section
      id="education"
      className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--qb-line)]"
    >
      <div className="container mx-auto">
        <p className="qb-label mb-3 text-center">Background</p>
        <h2 className="qb-section-title text-center mb-14">Education</h2>

        <div className="max-w-3xl mx-auto space-y-8">
          {data.items.map((item, index) => (
            <div
              key={index}
              className="animate-on-scroll flex gap-5 items-start border-t border-[var(--qb-line)] pt-6"
            >
              <i className={`fas ${item.icon} text-[var(--qb-muted)] mt-1 text-sm`}></i>
              <div>
                <h3 className="font-display text-2xl text-[var(--qb-parchment)] mb-1">
                  {item.degree}
                </h3>
                <p className="font-ui text-sm text-[var(--qb-muted)] mb-1">{item.institution}</p>
                <p className="qb-label">{item.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

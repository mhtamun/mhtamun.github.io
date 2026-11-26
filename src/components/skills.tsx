interface SkillsData {
  categories: {
    title: string;
    mainSkills: { name: string }[];
    otherSkills: { name: string }[];
  }[];
}

interface SkillsProps {
  data: SkillsData;
}

const Skills = ({ data }: SkillsProps) => {
  const { categories } = data;
  return (
    <section id="skills" className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--qb-line)]">
      <div className="container mx-auto max-w-4xl">
        <p className="qb-label mb-3 text-center">Capabilities</p>
        <h2 className="qb-section-title text-center mb-14">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {categories.map((category, index) => {
            const mainSkills = category.mainSkills?.map((s) => s.name) || [];
            const otherSkills = category.otherSkills?.map((s) => s.name) || [];
            return (
              <div key={index} className="animate-on-scroll border-t border-[var(--qb-line)] pt-5">
                <h3 className="font-display text-xl text-[var(--qb-parchment)] mb-3">
                  {category.title}
                </h3>
                <p className="font-ui text-sm text-[var(--qb-muted)] leading-relaxed">
                  {mainSkills.join(" · ")}
                </p>
                {otherSkills.length > 0 && (
                  <p className="font-ui text-xs text-[var(--qb-muted)]/70 mt-2 leading-relaxed">
                    Also: {otherSkills.join(" · ")}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

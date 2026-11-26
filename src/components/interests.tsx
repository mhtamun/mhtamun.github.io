interface InterestItem {
  name: string;
  icon: string;
}

interface InterestsData {
  items: InterestItem[];
}

interface InterestsProps {
  data: InterestsData;
}

const Interests = ({ data }: InterestsProps) => {
  return (
    <section
      id="interests"
      className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--qb-line)]"
    >
      <div className="container mx-auto">
        <p className="qb-label mb-3 text-center">Outside work</p>
        <h2 className="qb-section-title text-center mb-14">Interests</h2>

        <div className="max-w-3xl mx-auto flex flex-wrap justify-center gap-x-8 gap-y-6">
          {data.items.map((item, index) => (
            <div key={index} className="animate-on-scroll flex items-center gap-3 min-w-[140px]">
              <i className={`fas ${item.icon} text-[var(--qb-muted)] text-sm`}></i>
              <span className="font-ui text-sm text-[var(--qb-parchment)]">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;

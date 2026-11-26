"use client";

import { useState } from "react";

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description?: string[];
  responsibilities?: string[];
  isHidden?: boolean;
}

interface ExperienceData {
  items: ExperienceItem[];
}

interface ExperienceProps {
  data: ExperienceData;
}

const ExperienceEntry = ({ item }: { item: ExperienceItem }) => (
  <div className="timeline-item animate-on-scroll">
    <h3 className="font-display font-semibold text-2xl text-[var(--qb-parchment)] mb-2">
      {item.company}
    </h3>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
      <span className="font-ui text-base text-[var(--qb-parchment)]/85">{item.title}</span>
      <span className="text-[var(--qb-line)]">|</span>
      <span className="qb-label !normal-case tracking-normal">{item.period}</span>
    </div>
    {item.description && (
      <ul className="space-y-2 font-ui text-[var(--qb-body)] text-base leading-relaxed mb-2">
        {item.description.map((desc, idx) => (
          <li key={idx} className="pl-3 border-l border-[var(--qb-line)]">
            {desc}
          </li>
        ))}
      </ul>
    )}
    {item.responsibilities && (
      <ul className="space-y-2 font-ui text-[var(--qb-body)] text-base leading-relaxed">
        {item.responsibilities.map((responsibility, idx) => (
          <li key={idx} className="pl-3 border-l border-[var(--qb-line)]">
            {responsibility}
          </li>
        ))}
      </ul>
    )}
  </div>
);

const Experience = ({ data }: ExperienceProps) => {
  const [showHidden, setShowHidden] = useState(false);

  const visibleItems = data.items.filter((item) => !item.isHidden);
  const hiddenItems = data.items.filter((item) => item.isHidden);

  return (
    <section
      id="experiences"
      className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--qb-line)]"
    >
      <div className="container mx-auto">
        <p className="qb-label mb-3 text-center">Work</p>
        <h2 className="qb-section-title text-center mb-14">Experience</h2>
        <div className="max-w-3xl mx-auto">
          {visibleItems.map((item, index) => (
            <ExperienceEntry key={index} item={item} />
          ))}

          {hiddenItems.length > 0 && (
            <div id="hidden-experience" className={`hidden-content ${showHidden ? "show" : ""}`}>
              {hiddenItems.map((item, index) => (
                <ExperienceEntry key={index} item={item} />
              ))}
            </div>
          )}

          {hiddenItems.length > 0 && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setShowHidden(!showHidden)}
                className="font-ui text-sm px-5 py-3 border border-[rgba(244,241,234,0.3)] text-[var(--qb-parchment)] hover:border-[rgba(244,241,234,0.65)] transition-colors"
              >
                {showHidden ? "Show less" : "More experience"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;

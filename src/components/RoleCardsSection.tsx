import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { COPY } from "../data/eudrData";
import type { Language, RoleTab } from "../types/eudr";

interface RoleCardsSectionProps {
  lang: Language;
  onOpenRoleTab: (tab: RoleTab) => void;
}

export const RoleCardsSection: React.FC<RoleCardsSectionProps> = ({
  lang,
  onOpenRoleTab,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const t = COPY[lang].rolesSection;

  return (
    <section id="roles" className="border-b border-[#DFDAD8] bg-[#F8F3F0] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#007236]">{t.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F291E] sm:text-4xl [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0F291E]/75">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {t.cards.map((card) => (
            <article
              key={card.tab}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DFDAD8] bg-white transition-colors duration-150 hover:border-[#007236]/50"
            >
              <div>
                {/* Clean Unobstructed 4:3 Photograph */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1EADF]">
                  {!imgErrors[card.tab] ? (
                    <img
                      src={card.imageUrl}
                      alt={card.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [card.tab]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#F1EADF] to-[#DFDAD8]" />
                  )}
                </div>

                <div className="p-6">
                  <p className="font-mono text-xs font-medium text-[#007236]">
                    {card.index} · {card.role}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[#0F291E]">{card.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0F291E]/75">
                    {card.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#DFDAD8]/70 pt-5 text-sm text-[#0F291E]/80">
                    {card.highlights.map((item, idx) => (
                      <li key={idx} className="leading-snug">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onOpenRoleTab(card.tab)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F291E] px-5 py-2.5 text-xs font-semibold text-[#F8F3F0] transition-colors duration-150 hover:bg-[#007236] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007236]"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-300" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

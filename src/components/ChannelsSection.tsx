import { useState } from 'react';
import { Film, Radio } from 'lucide-react';
import {
  CHANNEL_CATEGORIES,
  SHOWCASE_ITEMS,
  type ChannelCategory,
  type ShowcaseItem,
} from '../data/catalog';

function ShowcaseCard({
  item,
  colSpanClass,
  isWide,
}: {
  item: ShowcaseItem;
  colSpanClass: string;
  isWide: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.image) {
    return (
      <article
        className={`group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#12141A] ${colSpanClass}`}
      >
        <div
          className={`relative w-full overflow-hidden bg-[#181B24] ${
            isWide ? 'aspect-[16/9] lg:aspect-[16/8]' : 'aspect-[4/3]'
          }`}
        >
          {!imgFailed ? (
            <img
              src={item.image}
              alt={item.imageAlt ?? item.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161922] to-[#0E1015]">
              <Film className="h-10 w-10 text-white/20" aria-hidden="true" />
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-[#12141A]/35 to-transparent"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9BA1AE]">
              <span className="font-medium text-amber-400">{item.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{item.count}</span>
            </div>
            <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A8AEBC] sm:text-[15px]">
              {item.description}
            </p>
          </div>
          <p className="mt-5 border-t border-white/10 pt-4 text-xs text-[#9BA1AE]">
            {item.meta}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`flex flex-col justify-between rounded-xl border border-white/10 bg-[#12141A] p-6 sm:p-7 ${colSpanClass}`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-[#9BA1AE]">
            <span className="font-medium text-amber-400">{item.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.count}</span>
          </div>
          <Radio className="h-4 w-4 text-[#9BA1AE]" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#F5F5F7]">
          {item.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A8AEBC] sm:text-[15px]">
          {item.description}
        </p>
      </div>
      <p className="mt-6 border-t border-white/10 pt-4 text-xs text-[#9BA1AE]">
        {item.meta}
      </p>
    </article>
  );
}

export function ChannelsSection() {
  const [activeCategory, setActiveCategory] = useState<ChannelCategory>('all');

  const filteredItems =
    activeCategory === 'all'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="channels" className="border-b border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#F5F5F7] [text-wrap:balance]">
              Built for live evenings and weekend cinema
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9BA1AE]">
              Browse curated categories with accurate 7-day program listings and stable regional routing.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter channel categories"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#12141A] p-1"
          >
            {CHANNEL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ease-settle ${
                    isActive
                      ? 'bg-[#F5F5F7] text-[#0A0B0E]'
                      : 'text-[#A8AEBC] hover:text-[#F5F5F7]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid gap-6 ${
            filteredItems.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
          }`}
        >
          {filteredItems.map((item) => {
            const isAll = activeCategory === 'all';
            const colSpanClass = !isAll
              ? 'col-span-1'
              : item.id === 'sports'
                ? 'lg:col-span-4'
                : item.id === 'cinema'
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3';
            return (
              <ShowcaseCard
                key={item.id}
                item={item}
                colSpanClass={colSpanClass}
                isWide={Boolean(item.featured) && isAll}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

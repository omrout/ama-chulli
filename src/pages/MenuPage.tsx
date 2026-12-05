import { Info, Utensils } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MenuCard } from '../components/MenuCard';
import { PageMeta } from '../components/PageMeta';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { MENU_ITEMS, THALI_SPECIALS } from '../data/menu';
import type { MenuFilter } from '../types';

const FILTER_TABS: { key: MenuFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'non-veg', label: 'Non-Veg' },
  { key: 'veg', label: 'Veg' },
  { key: 'pitha', label: 'Pithas & Snacks' },
  { key: 'beverages', label: 'Beverages' },
];

export function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('filter') as MenuFilter | null;
  const [activeFilter, setActiveFilter] = useState<MenuFilter>(
    initialParam && FILTER_TABS.some((t) => t.key === initialParam) ? initialParam : 'all',
  );

  useEffect(() => {
    const param = searchParams.get('filter') as MenuFilter | null;
    if (param && FILTER_TABS.some((t) => t.key === param)) {
      setActiveFilter(param);
    }
  }, [searchParams]);

  const handleSelectFilter = (filter: MenuFilter) => {
    setActiveFilter(filter);
    setSearchParams(filter === 'all' ? {} : { filter });
  };

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'non-veg') return item.dietary === 'non-veg';
    if (activeFilter === 'veg') return item.dietary === 'veg';
    if (activeFilter === 'pitha') return item.category === 'pitha';
    if (activeFilter === 'beverages') return item.category === 'beverages';
    return true;
  });

  const mainCourseItems = filteredItems.filter((item) => item.category === 'main-course');
  const pithaItems = filteredItems.filter((item) => item.category === 'pitha');
  const beverageItems = filteredItems.filter((item) => item.category === 'beverages');

  return (
    <>
      <PageMeta
        title="Menu – Authentic Odia Curries, Dalma & Traditional Drinks"
        description="Explore the AMA CHULLI menu: Odia Mutton Curry, Macha Besara, Chicken Curry, Dahi Baigana, Dalma with Rice, Traditional Odia Thalis, and refreshing Chaas, Lassi, Chilli Mango, Limbu Pani, and Jaljira."
      />

      <section className="border-b border-[#29251F]/10 bg-[#29251F] py-14 text-[#FFF6E9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#D9A441] uppercase">
                <Utensils className="h-3.5 w-3.5" />
                Freshly Prepared Odia Cuisine
              </span>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Explore Our Menu
              </h1>
              <p className="font-odia mt-2 text-lg text-[#D9A441]">
                ଆମ ଚୁଲିର ସ୍ୱତନ୍ତ୍ର ଓଡ଼ିଆ ଖାଦ୍ୟ ତାଲିକା
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[#D9A441]/30 bg-[#FFF6E9]/10 px-4 py-3 text-xs text-[#FFF6E9]/90 md:max-w-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A441]" />
              <span>{BUSINESS_CONFIG.pricing.notice}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-earthen-texture py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#29251F]/10 pb-6">
            <div
              role="tablist"
              aria-label="Menu category filter"
              className="inline-flex flex-wrap gap-2 rounded-xl border border-[#29251F]/10 bg-white p-1.5 shadow-xs"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectFilter(tab.key)}
                    className={`rounded-lg px-5 py-2 text-sm font-bold transition ${
                      active
                        ? 'bg-[#A8492D] text-[#FFF6E9]'
                        : 'text-[#29251F]/80 hover:bg-[#F4E6D2]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <p className="text-sm font-medium text-[#645B50]">
              Showing <strong>{filteredItems.length}</strong>{' '}
              {filteredItems.length === 1 ? 'dish' : 'dishes'}
            </p>
          </div>

          {/* Category A: Main Course */}
          {mainCourseItems.length > 0 && (
            <div className="mt-10">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-[#29251F] sm:text-3xl">
                  Main Course
                </h2>
                <p className="mt-1 text-sm text-[#645B50]">
                  Slow-simmered traditional Odia curries and comforting Dalma served fresh.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {mainCourseItems.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* Category B: Traditional Odia Pithas & Snacks */}
          {pithaItems.length > 0 && (
            <div className="mt-14">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-[#29251F] sm:text-3xl">
                  Traditional Odia Pithas & Snacks
                </h2>
                <p className="mt-1 text-sm text-[#645B50]">
                  Handcrafted festive pithas and steamed homestyle snacks made with coconut, jaggery, and rice flour.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {pithaItems.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* Category C: Beverages */}
          {beverageItems.length > 0 && (
            <div className="mt-14">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-[#29251F] sm:text-3xl">
                  Beverages
                </h2>
                <p className="mt-1 text-sm text-[#645B50]">
                  Cooling yoghurt drinks, tangy fruit refreshers, and traditional Indian coolers.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {beverageItems.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* Traditional Odia Thalis */}
          {(activeFilter === 'all' || activeFilter === 'veg' || activeFilter === 'non-veg') && (
            <div className="mt-14 border-t border-[#29251F]/10 pt-12">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-[#29251F] sm:text-3xl">
                  Traditional Odia Thalis
                </h2>
                <p className="mt-1 text-sm text-[#645B50]">
                  Complete homestyle meal boxes inspired by Odisha's brass thali tradition.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {THALI_SPECIALS.filter((thali) =>
                  activeFilter === 'all' ? true : thali.dietary === activeFilter,
                ).map((thali) => (
                  <MenuCard key={thali.id} item={thali} highlightTag="Traditional Thali" />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

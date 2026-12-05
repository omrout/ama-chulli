import {
  ArrowRight,
  ChevronDown,
  Flame,
  Heart,
  Instagram,
  Leaf,
  ShieldCheck,
  Sparkles,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DeliveryChecker } from '../components/DeliveryChecker';
import { MenuCard } from '../components/MenuCard';
import { PageMeta } from '../components/PageMeta';
import { VegBadge } from '../components/VegBadge';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useCart } from '../context/CartContext';
import {
  DEMO_TESTIMONIALS,
  FAQ_ITEMS,
  MENU_ITEMS,
  THALI_SPECIALS,
} from '../data/menu';
import type { MenuFilter } from '../types';
import { assetUrl } from '../utils/assetUrl';
import { formatInr } from '../utils/orderUtils';

const FILTER_OPTIONS: { key: MenuFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'non-veg', label: 'Non-Veg' },
  { key: 'veg', label: 'Veg' },
  { key: 'pitha', label: 'Pithas & Snacks' },
  { key: 'beverages', label: 'Beverages' },
];

const WHY_CHOOSE_FEATURES = [
  {
    title: 'Authentic Odia Recipes',
    description: 'Traditional flavours and regional recipes.',
    icon: Flame,
  },
  {
    title: 'Freshly Prepared',
    description: 'Food prepared fresh for every order.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Quality Ingredients',
    description: 'Carefully selected ingredients.',
    icon: ShieldCheck,
  },
  {
    title: 'Homemade Taste',
    description: "Comforting meals inspired by Odisha's kitchens.",
    icon: Heart,
  },
];

const GALLERY_IMAGES = [
  { src: assetUrl('/images/mutton-curry.jpg'), alt: 'Odia Mutton Curry in earthen bowl' },
  { src: assetUrl('/images/macha-besara.jpg'), alt: 'Macha Besara mustard fish curry' },
  { src: assetUrl('/images/odia-thali.jpg'), alt: 'Traditional Odia Thali on brass kansa plate' },
  { src: assetUrl('/images/dahi-baigana.jpg'), alt: 'Dahi Baigana tempered with mustard and curry leaves' },
  { src: assetUrl('/images/chaas.jpg'), alt: 'Spiced buttermilk Chaas in clay kulhad' },
  { src: assetUrl('/images/lassi.jpg'), alt: 'Creamy yoghurt Lassi garnished with pistachios' },
];

export function HomePage() {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const { addToCart, openCartDrawer } = useCart();

  const bestsellers = MENU_ITEMS.filter((item) => item.isBestseller);
  const todaysSpecials = MENU_ITEMS.filter((item) => item.isTodaysSpecial);
  const customerFavourites = MENU_ITEMS.filter((item) => item.isCustomerFavourite);

  const filteredMenu = MENU_ITEMS.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'non-veg') return item.dietary === 'non-veg';
    if (activeFilter === 'veg') return item.dietary === 'veg';
    if (activeFilter === 'pitha') return item.category === 'pitha';
    if (activeFilter === 'beverages') return item.category === 'beverages';
    return true;
  });

  return (
    <>
      <PageMeta
        title="The Taste of Our Roots | Authentic Odia Cloud Kitchen"
        description="AMA CHULLI (ଆମ ଚୁଲି) delivers authentic homestyle Odia cuisine fresh to your home — Mutton Curry, Macha Besara, Dalma with Rice, Dahi Baigana, and traditional beverages."
      />

      {/* 1. Full-Width Hero Section */}
      <section className="relative overflow-hidden bg-[#29251F] text-[#FFF6E9]">
        <div className="absolute inset-0">
          <img
            src={assetUrl('/images/hero-odia-spread.jpg')}
            alt="Traditional Odia feast featuring Mutton Curry, Macha Besara, Dalma, steamed rice, and Dahi Baigana beside an earthen chulha"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#29251F] via-[#29251F]/85 to-[#29251F]/35" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-2xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D9A441]/40 bg-[#29251F]/80 px-3.5 py-1.5 text-xs font-semibold text-[#D9A441] backdrop-blur-xs">
              <Flame className="h-3.5 w-3.5" />
              <span>AMA CHULLI • ଆମ ଚୁଲି • Authentic Odia Cloud Kitchen</span>
            </div>

            <h1 className="mt-5 font-display text-4xl leading-[1.12] font-bold tracking-tight text-[#FFF6E9] sm:text-5xl lg:text-[3.4rem]">
              Bringing the Taste of Odisha to Your Home.
            </h1>

            <p className="font-odia mt-4 text-xl font-semibold text-[#D9A441] sm:text-2xl">
              ଓଡ଼ିଶାର ଅସଲି ସ୍ୱାଦ, ଏବେ ଆପଣଙ୍କ ଘରେ।
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FFF6E9]/85 sm:text-lg">
              From traditional Mutton and Macha Jhola to comforting Dalma and Rice, experience the
              authentic taste of an Odia home, freshly prepared with love.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A8492D] px-6 py-3.5 text-sm font-bold text-[#FFF6E9] shadow-lg transition hover:bg-[#C76B35]"
              >
                Explore Our Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/checkout"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D9A441] bg-[#29251F]/70 px-6 py-3.5 text-sm font-bold text-[#FFF6E9] backdrop-blur-xs transition hover:bg-[#D9A441] hover:text-[#29251F]"
              >
                Order Now
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#FFF6E9]/15 pt-6 text-xs font-medium text-[#FFF6E9]/75">
              <span>Freshly Cooked Per Order</span>
              <span className="h-1 w-1 rounded-full bg-[#D9A441]" />
              <span>Delivery in {BUSINESS_CONFIG.delivery.estimatedDeliveryTime}</span>
              <span className="h-1 w-1 rounded-full bg-[#D9A441]" />
              <span>COD & WhatsApp Ordering</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bestsellers Showcase */}
      <section className="bg-earthen-texture py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#A8492D] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Most Ordered From Our Chulha
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#29251F] sm:text-4xl">
                Bestsellers
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#A8492D] transition hover:text-[#8A3A22]"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bestsellers.map((item) => (
              <MenuCard key={item.id} item={item} highlightTag="Bestseller" />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Food Menu with Filtering */}
      <section id="interactive-menu" className="border-t border-[#29251F]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#A8492D] uppercase">
                Crafted Fresh Daily
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#29251F] sm:text-4xl">
                Our Homestyle Menu
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#645B50]">
                {BUSINESS_CONFIG.pricing.notice}
              </p>
            </div>

            {/* Category Filters */}
            <div
              role="tablist"
              aria-label="Filter menu items"
              className="inline-flex flex-wrap gap-2 rounded-xl border border-[#29251F]/10 bg-[#FFF6E9] p-1.5"
            >
              {FILTER_OPTIONS.map((filter) => {
                const isActive = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`rounded-lg px-4 py-2 text-xs font-bold tracking-wide transition sm:text-sm ${
                      isActive
                        ? 'bg-[#A8492D] text-[#FFF6E9] shadow-xs'
                        : 'text-[#29251F]/80 hover:bg-[#F4E6D2] hover:text-[#29251F]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMenu.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Traditional Odia Thali Showcase */}
      <section className="border-t border-[#29251F]/10 bg-[#29251F] py-16 text-[#FFF6E9] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#D9A441]/30 shadow-2xl">
                <img
                  src={assetUrl('/images/odia-thali.jpg')}
                  alt="Traditional Odia Thali served on brass kansa plate with rice, Dalma, vegetables, and accompaniments"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A441]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#D9A441] uppercase">
                <Leaf className="h-3.5 w-3.5" />
                Complete Meal Experience
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Traditional Odia Thali
              </h2>
              <p className="font-odia mt-2 text-lg text-[#D9A441]">
                ପାରମ୍ପରିକ ଓଡ଼ିଆ ଥାଳି – ଘରୋଇ ସ୍ୱାଦର ସମ୍ପୂର୍ଣ୍ଣ ଅନୁଭବ।
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#FFF6E9]/80 sm:text-base">
                Inspired by festive brass kansa platters and banana-leaf meals, our curated thalis
                bring steamed rice, comforting Dalma, Dahi Baigana, seasonal greens, and your choice
                of curry together in one generous meal box.
              </p>

              <div className="mt-6 space-y-3.5">
                {THALI_SPECIALS.map((thali) => (
                  <div
                    key={thali.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#FFF6E9]/15 bg-[#FFF6E9]/5 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <VegBadge type={thali.dietary} />
                        <h3 className="font-bold text-[#FFF6E9]">{thali.name}</h3>
                      </div>
                      <p className="mt-1 text-xs text-[#FFF6E9]/70">{thali.description}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-lg font-extrabold text-[#D9A441]">
                        {formatInr(thali.samplePriceInr)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(thali, 1);
                          openCartDrawer();
                        }}
                        className="rounded-lg bg-[#A8492D] px-4 py-2 text-xs font-bold text-[#FFF6E9] transition hover:bg-[#C76B35]"
                      >
                        Add Thali
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Today's Specials & Customer Favourites */}
      <section className="bg-[#FFF6E9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Today's Specials */}
            <div>
              <span className="text-xs font-bold tracking-wider text-[#A8492D] uppercase">
                Fresh From Today's Kitchen
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#29251F] sm:text-3xl">
                Today's Specials
              </h2>
              <div className="mt-6 space-y-4">
                {todaysSpecials.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-xl border border-[#29251F]/10 bg-white p-3.5 shadow-xs transition hover:border-[#A8492D]/30"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-20 w-24 shrink-0 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <VegBadge type={item.dietary} />
                        <h3 className="text-base font-bold text-[#29251F]">{item.name}</h3>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-[#645B50]">{item.description}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[#A8492D]">
                          {formatInr(item.samplePriceInr)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item, 1)}
                          className="rounded-md bg-[#F4E6D2] px-3 py-1 text-xs font-bold text-[#29251F] transition hover:bg-[#A8492D] hover:text-[#FFF6E9]"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Favourites */}
            <div>
              <span className="text-xs font-bold tracking-wider text-[#526B42] uppercase">
                Most Loved Combos & Dishes
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#29251F] sm:text-3xl">
                Customer Favourites
              </h2>
              <div className="mt-6 space-y-4">
                {customerFavourites.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-xl border border-[#29251F]/10 bg-white p-3.5 shadow-xs transition hover:border-[#526B42]/40"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-20 w-24 shrink-0 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <VegBadge type={item.dietary} />
                        <h3 className="text-base font-bold text-[#29251F]">{item.name}</h3>
                      </div>
                      <p className="font-odia text-xs text-[#A8492D]">{item.odiaName}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[#29251F]">
                          {formatInr(item.samplePriceInr)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item, 1)}
                          className="rounded-md bg-[#A8492D] px-3 py-1 text-xs font-bold text-[#FFF6E9] transition hover:bg-[#8A3A22]"
                        >
                          + Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Story Section */}
      <section className="border-t border-[#29251F]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold tracking-wider text-[#A8492D] uppercase">
                Our Story • ଆମ କାହାଣୀ
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#29251F] sm:text-4xl">
                More Than Food. It's Our Tradition.
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#645B50]">
                <p>
                  AMA CHULLI was born from the love of authentic Odia food and the memories of
                  home-cooked meals. Inspired by the traditional chulli (ଚୁଲି), we bring you the
                  flavours, aromas and warmth of Odisha's kitchens.
                </p>
                <p>
                  Every dish reflects our connection to our roots, our culture and the food we grew
                  up loving.
                </p>
                <p>
                  From the richness of traditional Mutton Curry to the comfort of Dalma and Rice,
                  every meal is prepared to make you feel at home.
                </p>
              </div>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#A8492D] px-5 py-2.5 text-sm font-bold text-[#A8492D] transition hover:bg-[#A8492D] hover:text-[#FFF6E9]"
                >
                  Read Our Full Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#29251F]/10 shadow-lg">
                <img
                  src={assetUrl('/images/story-chulha-cooking.jpg')}
                  alt="Traditional Odia earthen chulha with clay handi pot and authentic spices"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Why Choose AMA CHULLI */}
      <section className="bg-earthen-texture border-t border-[#29251F]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-wider text-[#A8492D] uppercase">
              The AMA CHULLI Promise
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#29251F] sm:text-4xl">
              Why Choose AMA CHULLI?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-xl border border-[#29251F]/10 bg-white p-6 shadow-xs transition hover:border-[#A8492D]/30"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#A8492D]/10 text-[#A8492D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#29251F]">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#645B50]">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Delivery Checker */}
      <DeliveryChecker />

      {/* 9. Customer Testimonials (Clearly Labelled Demo Content) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A441]/20 px-3 py-1 text-xs font-bold text-[#29251F]">
                Sample Demo Reviews (Placeholder until live customer reviews are collected)
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#29251F] sm:text-4xl">
                Warmth Shared Around the Table
              </h2>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {DEMO_TESTIMONIALS.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-[#29251F]/10 bg-[#FFF6E9]/60 p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[#D9A441]" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded bg-[#29251F]/10 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#645B50] uppercase">
                      Demo Review
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#29251F]">“{review.quote}”</p>
                </div>
                <footer className="mt-5 border-t border-[#29251F]/10 pt-3">
                  <p className="text-sm font-bold text-[#29251F]">{review.name}</p>
                  <p className="text-xs text-[#645B50]">
                    {review.location} • Ordered {review.dishOrdered}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Instagram / Social Media Gallery */}
      <section className="border-t border-[#29251F]/10 bg-[#F4E6D2]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#A8492D] uppercase">
                <Instagram className="h-3.5 w-3.5" />
                From Our Kitchen Gallery
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#29251F]">
                Follow {BUSINESS_CONFIG.contact.instagramHandle}
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#29251F]/20 bg-white px-4 py-2 text-xs font-bold text-[#29251F] transition hover:border-[#A8492D] hover:text-[#A8492D]"
            >
              <Instagram className="h-4 w-4 text-[#A8492D]" />
              Instagram Profile (Placeholder)
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.src}
                className="group aspect-square overflow-hidden rounded-xl border border-[#29251F]/10 bg-white shadow-xs"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section className="border-t border-[#29251F]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-wider text-[#A8492D] uppercase">
              Helpful Answers
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#29251F]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 divide-y divide-[#29251F]/10 rounded-xl border border-[#29251F]/10 bg-[#FFF6E9]/40">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="px-5 py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#29251F] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#A8492D] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm leading-relaxed text-[#645B50]">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

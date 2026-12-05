import { Flame, Heart, ShieldCheck, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { assetUrl } from '../utils/assetUrl';

const PILLARS = [
  {
    title: 'Authentic Odia Recipes',
    description: 'Traditional flavours and regional recipes passed down through Odia households.',
    icon: Flame,
  },
  {
    title: 'Freshly Prepared',
    description: 'Food prepared fresh for every order with care, patience, and balanced spices.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Quality Ingredients',
    description: 'Carefully selected ingredients, aromatic whole spices, and mustard-oil warmth.',
    icon: ShieldCheck,
  },
  {
    title: 'Homemade Taste',
    description: "Comforting meals inspired by Odisha's kitchens — never rushed or generic.",
    icon: Heart,
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us – Our Story & Odia Culinary Heritage"
        description="Learn about AMA CHULLI (ଆମ ଚୁଲି) — an authentic Odia cloud kitchen inspired by the traditional chulli, bringing homestyle Odisha flavours to your home."
      />

      <section className="bg-[#29251F] py-16 text-[#FFF6E9]">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-[#D9A441] uppercase">
            About AMA CHULLI • ଆମ ଚୁଲି
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            More Than Food. It's Our Tradition.
          </h1>
          <p className="font-odia mt-3 text-lg text-[#D9A441]">
            ଆମ ମାଟିର ସ୍ୱାଦ, ଆମ ଚୁଲିରୁ।
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#29251F]/10 shadow-lg">
                <img
                  src={assetUrl('/images/story-chulha-cooking.jpg')}
                  alt="Traditional Odia earthen chulha with clay cooking pot and spices"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[#645B50] lg:col-span-6">
              <h2 className="font-display text-3xl font-bold text-[#29251F]">
                Rooted in the Warmth of an Odia Kitchen
              </h2>
              <p>
                AMA CHULLI was born from the love of authentic Odia food and the memories of
                home-cooked meals. Inspired by the traditional chulli (ଚୁଲି), we bring you the
                flavours, aromas and warmth of Odisha's kitchens.
              </p>
              <p>
                Every dish reflects our connection to our roots, our culture and the food we grew up
                loving.
              </p>
              <p>
                From the richness of traditional Mutton Curry to the comfort of Dalma and Rice,
                every meal is prepared to make you feel at home.
              </p>
              <div className="pt-2">
                <Link
                  to="/menu"
                  className="inline-flex items-center rounded-lg bg-[#A8492D] px-6 py-3 text-sm font-bold text-[#FFF6E9] transition hover:bg-[#8A3A22]"
                >
                  Explore Our Menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-earthen-texture border-t border-[#29251F]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-bold text-[#29251F]">
            What Guides Every Meal
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#29251F]/10 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#A8492D]/10 text-[#A8492D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#29251F]">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-[#645B50]">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

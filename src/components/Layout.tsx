import { ShoppingBag } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatInr } from '../utils/orderUtils';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { totalItemCount, totals, openCartDrawer } = useCart();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  const showFloatingCartBar = totalItemCount > 0 && pathname !== '/checkout';

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF6E9] text-[#29251F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#A8492D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
      <CartDrawer />

      {/* Mobile-first sticky bottom cart bar */}
      {showFloatingCartBar && (
        <div className="fixed inset-x-0 bottom-3 z-30 mx-auto max-w-md px-4 md:hidden">
          <div className="flex items-center justify-between rounded-xl border border-[#D9A441]/40 bg-[#29251F] px-4 py-3 text-[#FFF6E9] shadow-xl">
            <button
              type="button"
              onClick={openCartDrawer}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A8492D] text-white">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#D9A441]">
                  {totalItemCount} {totalItemCount === 1 ? 'Item' : 'Items'} Added
                </p>
                <p className="text-sm font-bold">{formatInr(totals.subtotal)} + taxes</p>
              </div>
            </button>
            <Link
              to="/checkout"
              className="rounded-lg bg-[#A8492D] px-4 py-2 text-xs font-bold text-[#FFF6E9] transition hover:bg-[#8A3A22]"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

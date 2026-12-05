import { PageMeta } from '../components/PageMeta';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { formatInr } from '../utils/orderUtils';

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms and Conditions"
        description="Terms and Conditions for ordering from AMA CHULLI (ଆମ ଚୁଲି)."
      />
      <section className="bg-[#29251F] py-12 text-[#FFF6E9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Terms and Conditions</h1>
          <p className="mt-2 text-xs text-[#FFF6E9]/70">
            Last updated: December 2026 • {BUSINESS_CONFIG.brand.name} ({BUSINESS_CONFIG.brand.odiaName})
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#645B50] sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">1. Service Scope & Local Delivery</h2>
            <p className="mt-2">
              AMA CHULLI operates as a local cloud kitchen serving select serviceable PIN codes.
              Orders outside serviceable zones may not be fulfilled. Estimated delivery time is{' '}
              {BUSINESS_CONFIG.delivery.estimatedDeliveryTime}, subject to kitchen volume and
              traffic conditions.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">2. Pricing & Minimum Order</h2>
            <p className="mt-2">
              Menu prices are listed in Indian Rupees (INR). Current MVP prices are sample prices
              and may be updated by the kitchen management. The current minimum order threshold is{' '}
              {formatInr(BUSINESS_CONFIG.delivery.minimumOrderAmount)} before taxes and delivery
              charges.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">3. Order Confirmation & Payments</h2>
            <p className="mt-2">
              Orders sent via WhatsApp are confirmed once acknowledged by our kitchen team. Payment
              may be completed via Cash on Delivery or UPI once payment gateway / UPI verification
              is enabled.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">4. Allergens & Dietary Notes</h2>
            <p className="mt-2">
              Our kitchen prepares both vegetarian and non-vegetarian dishes, and uses traditional
              ingredients such as mustard, dairy/yoghurt, and regional spices. Please include any
              dietary notes in your special instructions before ordering.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

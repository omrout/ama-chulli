import { PageMeta } from '../components/PageMeta';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function RefundPolicyPage() {
  return (
    <>
      <PageMeta
        title="Refund and Cancellation Policy"
        description="Refund and Cancellation Policy for AMA CHULLI (ଆମ ଚୁଲି) fresh cloud kitchen orders."
      />
      <section className="bg-[#29251F] py-12 text-[#FFF6E9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Refund and Cancellation Policy
          </h1>
          <p className="mt-2 text-xs text-[#FFF6E9]/70">
            Last updated: December 2026 • {BUSINESS_CONFIG.brand.name} ({BUSINESS_CONFIG.brand.odiaName})
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#645B50] sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">1. Order Cancellations</h2>
            <p className="mt-2">
              Because every dish at AMA CHULLI is freshly prepared per order, cancellations are
              accepted only within 5 minutes of order confirmation or before cooking begins.
              Please message us immediately on WhatsApp to request a cancellation.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">2. Missing or Incorrect Items</h2>
            <p className="mt-2">
              If an item is missing, spilled in transit, or incorrect upon delivery, please share a
              photo and your order details via WhatsApp within 2 hours of receiving your meal so we
              can offer a replacement or appropriate refund.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">3. Refund Processing</h2>
            <p className="mt-2">
              Approved refunds for prepaid UPI orders are processed back to the original payment
              method within 5–7 working days. For enquiries, reach out to{' '}
              <strong>{BUSINESS_CONFIG.contact.email}</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

import { PageMeta } from '../components/PageMeta';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Privacy Policy for AMA CHULLI (ଆମ ଚୁଲି) cloud kitchen online ordering."
      />
      <section className="bg-[#29251F] py-12 text-[#FFF6E9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-xs text-[#FFF6E9]/70">
            Last updated: December 2026 • {BUSINESS_CONFIG.brand.name} ({BUSINESS_CONFIG.brand.odiaName})
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#645B50] sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">1. Information We Collect</h2>
            <p className="mt-2">
              When you prepare an order on AMA CHULLI, we collect only the details needed to
              fulfil and deliver your food: your full name, mobile number, delivery address,
              landmark, PIN code, and any special cooking or delivery instructions you provide.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">2. How Your Information Is Used</h2>
            <p className="mt-2">
              Your details are used strictly to verify delivery serviceability, prepare your food
              order, format your WhatsApp order request, and coordinate doorstep delivery. Your
              shopping cart is stored locally in your browser so your selections stay intact while
              browsing.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">3. Third-Party Services</h2>
            <p className="mt-2">
              Orders placed through our WhatsApp ordering button open WhatsApp directly with your
              pre-filled order message. Any UPI payment integration added in future phases will be
              governed by the respective payment provider's security standards.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#29251F]">4. Contact for Privacy Questions</h2>
            <p className="mt-2">
              For questions regarding your personal data, contact us at{' '}
              <strong>{BUSINESS_CONFIG.contact.email}</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

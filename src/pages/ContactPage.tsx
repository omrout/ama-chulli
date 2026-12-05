import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { DeliveryChecker } from '../components/DeliveryChecker';
import { PageMeta } from '../components/PageMeta';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappQuickUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.phoneNumber.replace(
    /[^\d]/g,
    '',
  )}?text=${encodeURIComponent(
    `Hello AMA CHULLI (${BUSINESS_CONFIG.brand.odiaName}), I have an enquiry regarding an order.`,
  )}`;

  return (
    <>
      <PageMeta
        title="Contact Us – Kitchen Hours, Location & WhatsApp Support"
        description="Get in touch with AMA CHULLI (ଆମ ଚୁଲି) for fresh Odia meal orders, delivery serviceability, and catering enquiries."
      />

      <section className="bg-[#29251F] py-14 text-[#FFF6E9]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-[#D9A441] uppercase">
            We're Here to Serve You
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Contact Us</h1>
          <p className="mt-3 max-w-2xl text-sm text-[#FFF6E9]/80 sm:text-base">
            Questions about today's menu, local PIN code delivery, or family meal boxes? Reach out
            directly or message us on WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-earthen-texture py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Details Card */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-xl border border-[#29251F]/10 bg-white p-6 shadow-xs">
                <h2 className="font-display text-2xl font-bold text-[#29251F]">
                  Cloud Kitchen Details
                </h2>
                <p className="mt-1 text-xs text-[#645B50]">
                  Configure live contact details in{' '}
                  <code className="rounded bg-[#F4E6D2] px-1.5 py-0.5 text-[#A8492D]">
                    src/config/businessConfig.ts
                  </code>
                  .
                </p>

                <ul className="mt-6 space-y-4 text-sm text-[#29251F]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A8492D]" />
                    <div>
                      <p className="font-bold">Kitchen Hub (Placeholder)</p>
                      <p className="text-[#645B50]">{BUSINESS_CONFIG.contact.kitchenAddress}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#A8492D]" />
                    <div>
                      <p className="font-bold">Phone / WhatsApp</p>
                      <p className="text-[#645B50]">{BUSINESS_CONFIG.contact.phoneDisplay}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#A8492D]" />
                    <div>
                      <p className="font-bold">Email (Placeholder)</p>
                      <p className="text-[#645B50]">{BUSINESS_CONFIG.contact.email}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#A8492D]" />
                    <div>
                      <p className="font-bold">Kitchen Hours</p>
                      <p className="text-[#645B50]">{BUSINESS_CONFIG.contact.operatingHours}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#A8492D]" />
                    <div>
                      <p className="font-bold">Instagram (Placeholder)</p>
                      <p className="text-[#645B50]">{BUSINESS_CONFIG.contact.instagramHandle}</p>
                    </div>
                  </li>
                </ul>

                <a
                  href={whatsappQuickUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#526B42] px-5 py-3 text-sm font-bold text-[#FFF6E9] transition hover:bg-[#526B42]/90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#29251F]/10 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#29251F]">
                  Send Us a Message
                </h2>
                <p className="mt-1 text-sm text-[#645B50]">
                  Have feedback or a bulk homestyle meal request? Leave a note below.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-[#526B42]/30 bg-[#526B42]/10 p-6 text-sm text-[#29251F]">
                    <p className="font-bold text-[#526B42]">
                      Thank you{name ? `, ${name}` : ''}! Your message preview has been recorded.
                    </p>
                    <p className="mt-2 text-[#645B50]">
                      For immediate order assistance, please use WhatsApp ordering on our Checkout
                      page.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="mt-4 rounded-lg bg-[#A8492D] px-4 py-2 text-xs font-bold text-white"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquiry} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-bold text-[#29251F]">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-bold text-[#29251F]">
                          Mobile Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-msg" className="block text-xs font-bold text-[#29251F]">
                        Message *
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your order enquiry or feedback..."
                        className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="rounded-lg bg-[#A8492D] px-6 py-3 text-sm font-bold text-[#FFF6E9] transition hover:bg-[#8A3A22]"
                    >
                      Submit Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <DeliveryChecker />
    </>
  );
}

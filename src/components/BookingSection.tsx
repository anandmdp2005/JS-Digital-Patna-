import {CalendarCheck2, Check, Copy, MessageCircle} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {
  buildWhatsAppUrl,
  STUDIO_INFO,
  STUDIO_SERVICES,
} from '../data/studioData';

interface BookingSectionProps {
  selectedServiceTitle?: string;
}

interface BookingSubmission {
  customerName: string;
  phoneNumber: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  message: string;
}

export function BookingSection({selectedServiceTitle}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [eventType, setEventType] = useState(
    selectedServiceTitle || STUDIO_SERVICES[0].title
  );
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('Patna, Bihar');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedBooking, setSubmittedBooking] =
    useState<BookingSubmission | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedServiceTitle) {
      setEventType(selectedServiceTitle);
    }
  }, [selectedServiceTitle]);

  const buildBookingText = (data: BookingSubmission) => {
    return [
      `Hello JS Digital Patna, I would like to book a photography session.`,
      ``,
      `Name: ${data.customerName}`,
      `Phone: ${data.phoneNumber}`,
      `Service / Event Type: ${data.eventType}`,
      `Event Date: ${data.eventDate || 'Flexible / To be discussed'}`,
      `Event Location: ${data.eventLocation || 'Patna, Bihar'}`,
      data.message ? `Message: ${data.message}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedPhone = phoneNumber.trim();

    if (!trimmedName) {
      setFormError('Please enter your full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    setFormError(null);
    setSubmittedBooking({
      customerName: trimmedName,
      phoneNumber: trimmedPhone,
      eventType,
      eventDate,
      eventLocation: eventLocation.trim() || 'Patna, Bihar',
      message: message.trim(),
    });
  };

  const handleCopySummary = async () => {
    if (!submittedBooking) return;
    try {
      await navigator.clipboard.writeText(buildBookingText(submittedBooking));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted frame
    }
  };

  return (
    <section
      id="booking"
      className="bg-[#0B0A09] py-20 text-[#FAF7F2] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial booking brief */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C59B5F]">
              Reserve Your Date
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.12] tracking-tight text-[#FAF7F2] [text-wrap:balance] sm:text-5xl">
              Book Your Photoshoot with JS Digital
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#C4BDB2]">
              Share your event date, venue in Patna or across Bihar, and the
              style of coverage you envision. Once submitted, send your
              prefilled booking brief directly to our studio desk on WhatsApp
              for immediate availability confirmation.
            </p>

            <div className="mt-10 space-y-5 border-t border-white/10 pt-8 text-sm">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B5F]">
                  Direct WhatsApp Booking Desk
                </p>
                <p className="mt-1 text-[#D6CFC5] tabular-nums">
                  {STUDIO_INFO.phoneDisplay}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B5F]">
                  Studio Consultations
                </p>
                <p className="mt-1 leading-relaxed text-[#B6AFA5]">
                  {STUDIO_INFO.addressLine1}, {STUDIO_INFO.addressLine2},{' '}
                  {STUDIO_INFO.addressLine3}
                </p>
              </div>
            </div>
          </div>

          {/* Right booking form or WhatsApp handoff confirmation */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-white/12 bg-[#141210] p-6 sm:p-10">
              {submittedBooking ? (
                <div>
                  <div className="flex items-center gap-3 text-[#C59B5F]">
                    <CalendarCheck2 className="h-6 w-6" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                      Booking Brief Prepared
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-medium text-[#FAF7F2]">
                    Thank You, {submittedBooking.customerName}
                  </h3>
                  <p className="mt-2 text-sm text-[#B6AFA5]">
                    Your inquiry details are ready. Tap below to send this
                    prefilled booking request directly to JS Digital on
                    WhatsApp.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-white/10 py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs uppercase text-[#8A8379]">Phone</dt>
                      <dd className="mt-1 font-medium text-[#FAF7F2] tabular-nums">
                        {submittedBooking.phoneNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase text-[#8A8379]">
                        Event Type
                      </dt>
                      <dd className="mt-1 font-medium text-[#FAF7F2]">
                        {submittedBooking.eventType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase text-[#8A8379]">
                        Event Date
                      </dt>
                      <dd className="mt-1 font-medium text-[#FAF7F2] tabular-nums">
                        {submittedBooking.eventDate || 'To be finalized'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase text-[#8A8379]">
                        Location
                      </dt>
                      <dd className="mt-1 font-medium text-[#FAF7F2]">
                        {submittedBooking.eventLocation}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(buildBookingText(submittedBooking))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2.5 rounded-sm bg-[#25D366] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#0B140E] transition-opacity hover:opacity-90"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Booking on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-white/20 px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] transition-colors hover:border-[#C59B5F]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedBooking(null)}
                      className="inline-flex min-h-12 items-center px-3 text-xs font-medium text-[#A39C92] underline underline-offset-4 hover:text-[#FAF7F2]"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 min-h-11 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-4 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7D766D] focus:border-[#C59B5F] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-2 min-h-11 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-4 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7D766D] focus:border-[#C59B5F] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-event-type"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
                      >
                        Event Type
                      </label>
                      <select
                        id="booking-event-type"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="mt-2 min-h-11 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-4 py-2.5 text-sm text-[#FAF7F2] focus:border-[#C59B5F] focus:outline-none"
                      >
                        {STUDIO_SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
                      >
                        Event Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-2 min-h-11 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-4 py-2.5 text-sm text-[#FAF7F2] focus:border-[#C59B5F] focus:outline-none [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
                    >
                      Event Location
                    </label>
                    <input
                      id="booking-location"
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="Venue / City (e.g., Boring Road, Patna)"
                      className="mt-2 min-h-11 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-4 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7D766D] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
                    >
                      Message
                    </label>
                    <textarea
                      id="booking-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your ceremony schedule, number of days, or portrait requirements..."
                      className="mt-2 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#7D766D] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-400"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#C59B5F] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#14110E] transition-colors hover:bg-[#D4AE74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2] sm:w-auto"
                  >
                    <span>Prepare WhatsApp Booking</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

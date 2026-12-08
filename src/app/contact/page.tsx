import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact — Oxford Public School, Kotulpur",
  description: "Get in touch with Oxford Public School, Kotulpur for admissions, academics, or general support.",
};

// NOTE: An online enquiry form is planned for a future phase. Until there is a
// backend to receive submissions, this page routes enquiries to email, phone,
// and WhatsApp so nothing is silently lost.
const whatsappMessage = "Hello, I have an enquiry about Oxford Public School.";

export default function ContactPage() {
  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  const channels = [
    {
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      description:
        "Best for detailed enquiries, documents, and admissions paperwork.",
      action: "Send an email",
      external: false,
    },
    {
      label: "Phone",
      value: site.phone,
      href: `tel:${site.phoneLink}`,
      description: `Call the school office for a quick answer. ${site.officeHours}`,
      action: "Call the office",
      external: false,
    },
    {
      label: "WhatsApp",
      value: site.phone,
      href: whatsappHref,
      description:
        "Message us anytime — we reply as soon as the office is available.",
      action: "Chat on WhatsApp",
      external: true,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Have a question?"
        title="Get in touch — we're here to help"
        description="For admissions, academics, fees, or general support, reach out anytime and we'll respond as soon as possible."
      />

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Reach us"
            title="Three easy ways to contact the school"
            description="Pick whichever is most convenient — every message reaches the same school office."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {channels.map((channel) => (
              <div key={channel.label} className="card flex h-full flex-col p-6">
                <p className="eyebrow">{channel.label}</p>
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="mt-3 break-all font-display text-lg font-semibold text-ink hover:text-red"
                >
                  {channel.value}
                </a>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {channel.description}
                </p>
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-marigold hover:underline"
                >
                  {channel.action} <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-max grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Visit us"
              title="Come and see the campus"
              description="Parents are welcome to visit the school office. We recommend calling ahead so the right person is available to meet you."
            />
            <div className="mt-8 space-y-3 text-sm">
              <p>
                <span className="font-semibold text-ink">Address: </span>
                {site.address}
              </p>
              <p>
                <span className="font-semibold text-ink">Email: </span>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-red hover:underline"
                >
                  {site.email}
                </a>
              </p>
              <p>
                <span className="font-semibold text-ink">Phone: </span>
                <a href={`tel:${site.phoneLink}`} className="text-red hover:underline">
                  {site.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold text-ink">Office hours: </span>
                {site.officeHours}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Message us on WhatsApp
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Follow us on Facebook
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <div className="card aspect-video overflow-hidden p-0">
              <iframe
                src={site.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Oxford Public School location map"
              />
            </div>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-sm font-semibold text-red hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

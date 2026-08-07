import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact — Oxford Public School, Kotulpur",
  description: "Get in touch with Oxford Public School, Kotulpur for admissions, academics, or general support.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Have a question?"
        title="Get in touch — we're here to help"
        description="For admissions, academics, fees, or general support, reach out anytime and we'll respond as soon as possible."
      />

      <section>
        <div className="container-max grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div className="card p-8">
            <h2 className="font-display text-lg font-semibold text-ink">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-muted">
              This form opens your email client with the details pre-filled —
              nothing is sent from this page directly.
            </p>
            <form
              className="mt-6 space-y-4"
              action={`mailto:${site.email}`}
              method="post"
              encType="text/plain"
            >
              <div>
                <label className="text-sm font-medium text-ink" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="mt-1 w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-navy"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-ink" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-navy"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-ink" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1 w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-navy"
                />
              </div>
              <button type="submit" className="btn btn-primary w-full">
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="card p-8">
              <h2 className="font-display text-lg font-semibold text-ink">
                Contact us for any inquiries or support
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  <span className="font-semibold text-ink">Email: </span>
                  <a href={`mailto:${site.email}`} className="break-all text-red hover:underline">
                    {site.email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-ink">Phone: </span>
                  <a href={`tel:${site.phone}`} className="text-red hover:underline">
                    {site.phone}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-ink">Address: </span>
                  {site.address}
                </p>
              </div>
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-ink hover:underline"
              >
                Follow us on Facebook →
              </a>
            </div>

            <div className="card flex aspect-video items-center justify-center p-8 text-sm text-faint">
              School location map
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

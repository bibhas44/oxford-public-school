import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import {
  aboutIntroParagraphs,
  academicStages,
  admissionSteps,
  blogPosts,
  events,
  importantDates,
  leadership,
  learningAreas,
  logoIntro,
  logoMeaning,
  missionPoints,
  motto,
  notices,
  site,
  stats,
  team,
  testimonials,
  visionText,
  welcomeParagraphs,
} from "@/lib/data";
import { readCover } from "@/lib/gallery";
import LeadershipSection from "@/components/LeadershipSection";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-gradient-to-b from-paper-2 to-paper">
        <div className="container-max grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow">C.B.S.E. Primary School · Kotulpur</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Where the first pages of learning are written with{" "}
              <span className="text-red">care</span>
            </h1>
            <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-relaxed text-muted">
              {site.strapline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/admission" className="btn btn-primary">
                Start Admission
              </Link>
              <Link href="/academics" className="btn btn-outline">
                See Academics
              </Link>
              <Link
                href="/contact"
                className="text-sm font-semibold text-red hover:underline"
              >
                Have a question?
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-xs uppercase tracking-wide text-faint">
                    {s.label}
                  </p>
                  <p className="mt-1 whitespace-pre-line font-display text-lg font-semibold text-ink">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="card flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-paper-2">
              <div className="flex flex-col items-center gap-3 text-faint">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-navy font-display text-2xl font-bold text-marigold">
                  OPS
                </span>
                <p className="text-sm">Campus photo — to be added</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="border-b border-line bg-paper-2">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Welcome"
            title="Welcome to Oxford Public School"
            center
          />
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-base leading-relaxed text-muted">
            {welcomeParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership messages — portrait alternates sides between the two */}
      {leadership.map((leader, i) => (
        <LeadershipSection
          key={leader.slug}
          leader={leader}
          reverse={i % 2 === 1}
          tinted={i % 2 === 1}
        />
      ))}

      {/* Emblem */}
      <section className="border-b border-line">
        <div className="container-max grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:items-start">
          <div className="lg:sticky lg:top-40">
            <div className="card flex items-center justify-center bg-paper-2 p-8 sm:p-12">
              <Image
                src="/images/logo.png"
                alt={`${site.name} emblem`}
                width={1400}
                height={1313}
                sizes="(min-width: 640px) 24rem, 90vw"
                className="h-auto w-full max-w-sm"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Our Emblem"
              title="The significance of our logo"
              description={logoIntro}
            />
            <dl className="mt-8 space-y-6">
              {logoMeaning.map((item) => (
                <div key={item.element} className="border-l-2 border-marigold pl-4">
                  <dt className="font-display text-base font-semibold text-ink">
                    {item.element}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 rounded-xl bg-paper-2 p-5 text-center">
              <span className="block font-display text-lg font-semibold text-ink">
                सा विद्या या विमुक्तये
              </span>
              <span className="mt-1 block text-sm text-muted">
                True Knowledge Is That Which Liberates
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="border-b border-line">
        <div className="container-max grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="About the school"
              title="A supportive environment for curiosity, discipline, and growth"
              description={aboutIntroParagraphs[0]}
              descriptionClassName="line-clamp-5"
            />
            <Link
              href="/about"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-marigold hover:underline"
            >
              More <span aria-hidden="true">&rarr;</span>
            </Link>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="btn btn-primary">
                Learn more about us
              </Link>
              <Link href="/co-curricular" className="btn btn-outline">
                Explore co-curricular activities
              </Link>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card flex h-full flex-col p-6">
              <h3 className="font-display text-lg font-semibold text-ink">
                Our Mission
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {missionPoints.slice(0, 4).map((point, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-marigold" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/about#mission-vision"
                className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-marigold hover:underline"
              >
                More <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
            <div className="card flex h-full flex-col p-6">
              <h3 className="font-display text-lg font-semibold text-ink">
                Our Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {visionText}
              </p>
              <Link
                href="/about#mission-vision"
                className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-marigold hover:underline"
              >
                More <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Academics */}
      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Academics"
            title="Built for conceptual clarity, not just marks"
            description="A steady, structured path from first concepts to exam-ready confidence."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {academicStages.map((stage) => (
              <div key={stage.stage} className="card p-6">
                <p className="eyebrow">{stage.stage}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning areas */}
      <section className="border-b border-line bg-paper-2">
        <div className="container-max py-8 sm:py-10">
          <SectionHeading
            eyebrow="School life"
            title="Learning beyond textbooks"
            description="Sports, culture, academics, and the people behind it all."
          />
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {learningAreas.map((item) => {
              const cover = readCover(item.slug);
              return (
              <Link
                key={item.title}
                href={item.href}
                className="card group relative aspect-[3/2] overflow-hidden"
              >
                {cover ? (
                  <Image
                    src={cover}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-navy/5 text-[11px] uppercase tracking-wide text-ink/40">
                    {item.title} photo — to be added
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/60 to-transparent px-5 pb-4 pt-12">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-white/75">
                    {item.description}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-marigold">
                    View gallery
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
              );
            })}
          </div>
          <div className="card mt-4 flex flex-wrap items-center justify-between gap-4 px-6 py-3">
            <p className="text-sm font-medium text-ink">
              ▶ Facebook video — Highlights
            </p>
            <div className="flex gap-4">
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-red hover:underline"
              >
                Highlights
              </a>
              <Link
                href="/co-curricular"
                className="text-sm font-semibold text-ink hover:underline"
              >
                View full gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Team"
            title="Our Pillars"
            description="The people who guide academics, discipline, and day-to-day operations."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <div key={member.role} className="card p-6">
                <p className="eyebrow">{member.role}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                  {member.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-b border-line bg-navy text-white">
        <div className="container-max py-16 sm:py-20">
          <p className="eyebrow text-marigold">Testimonials</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            What Students & Parents Have To Say
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <p className="font-display text-3xl text-marigold">&ldquo;</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {t.quote}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-marigold">
                  {t.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events & News */}
      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Events & News"
            title="What's happening"
            description="Stay updated with events, announcements, and school activities."
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h3 className="font-display text-lg font-semibold text-ink">
                Upcoming events
              </h3>
              <div className="mt-4 space-y-4">
                {events.map((event) => (
                  <Link
                    key={event.slug}
                    href={`/events/${event.slug}`}
                    className="card block p-5 transition hover:shadow-md"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                      {event.date}
                    </p>
                    <h4 className="mt-1 font-display text-base font-semibold text-ink">
                      {event.title}
                    </h4>
                    <p className="mt-2 text-sm text-muted">
                      {event.description}
                    </p>
                  </Link>
                ))}
              </div>
              <Link
                href="/events"
                className="mt-4 inline-block text-sm font-semibold text-red hover:underline"
              >
                View all events
              </Link>

              <h3 className="mt-10 font-display text-lg font-semibold text-ink">
                Notice board
              </h3>
              <div className="card mt-4 divide-y divide-rule">
                {notices.map((n) => (
                  <div key={n.title} className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                      {n.date}
                    </p>
                    <h4 className="mt-1 font-display text-base font-semibold text-ink">
                      {n.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted">{n.description}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/notice-board"
                className="mt-4 inline-block text-sm font-semibold text-red hover:underline"
              >
                View notices
              </Link>
            </div>

            <div>
              <div className="card p-6">
                <h3 className="font-display text-lg font-semibold text-ink">
                  Important dates
                </h3>
                <ul className="mt-4 space-y-4">
                  {importantDates.map((d) => (
                    <li
                      key={d.title}
                      className="flex items-start justify-between gap-3 border-b border-rule pb-3 last:border-none last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {d.title}
                        </p>
                        {d.note && (
                          <p className="text-xs text-faint">{d.note}</p>
                        )}
                      </div>
                      <span className="whitespace-nowrap text-xs font-semibold text-red">
                        {d.date}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/important-dates"
                  className="mt-4 inline-block text-sm font-semibold text-red hover:underline"
                >
                  Important dates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="border-b border-line bg-paper-2">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Popular blog"
            title="Guides for parents and students"
            description="Short, helpful reads on learning habits, routines, and primary education."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card block p-6 transition hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                  {post.date}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <Link
            href="/blog"
            className="mt-6 inline-block text-sm font-semibold text-red hover:underline"
          >
            Read all posts
          </Link>
        </div>
      </section>

      {/* Admission */}
      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Admission"
              title="Enquiries open for the new session"
              description="Reach out for the requirements and documents checklist — our team responds as soon as possible."
            />
            <Link href="/admission" className="btn btn-primary">
              Contact Admissions
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((step) => (
              <div key={step.step} className="card p-6">
                <p className="font-display text-2xl font-semibold text-marigold">
                  {step.step}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-navy text-white">
        <div className="container-max grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-marigold">Have a question?</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Get in touch — we&rsquo;re here to help
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70">
              For admissions, academics, fees, or general support, reach out
              anytime and we&rsquo;ll respond as soon as possible.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-marigold">
                Contact page
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="btn border border-white/30 text-white hover:bg-white/10"
              >
                Email now
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-semibold text-marigold">
              Contact us for any inquiries or support
            </p>
            <p className="mt-3 text-sm text-white/70">
              Email:{" "}
              <a href={`mailto:${site.email}`} className="break-all underline">
                {site.email}
              </a>
            </p>
            <p className="mt-1 text-sm text-white/70">
              Phone:{" "}
              <a href={`tel:${site.phoneLink}`} className="underline">
                {site.phone}
              </a>
            </p>
            <div className="mt-4 aspect-video overflow-hidden rounded-xl">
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
              className="mt-3 inline-block text-xs font-semibold text-marigold hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import {
  academicStages,
  admissionSteps,
  blogPosts,
  coCurricular,
  events,
  importantDates,
  notices,
  site,
  stats,
  team,
  testimonials,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-gradient-to-b from-paper-2 to-paper">
        <div className="container-max grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="eyebrow">C.B.S.E. Primary School · Kotulpur</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-navy sm:text-5xl">
              Where the first pages of learning are written with{" "}
              <span className="text-red">care</span>.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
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
                  <p className="mt-1 font-display text-lg font-semibold text-navy">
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
      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Welcome"
            title="A nurturing space where every child's potential is recognised"
            center
          />
          <p className="mx-auto mt-6 max-w-3xl text-center text-base leading-relaxed text-muted">
            Oxford Public School warmly welcomes you to a nurturing space
            where every child&rsquo;s potential is recognised and celebrated.
            We believe education goes beyond academics — it shapes confident,
            curious, and responsible individuals. With a strong C.B.S.E.
            foundation and child-centric teaching methods, we focus on
            conceptual clarity, critical thinking, and hands-on learning. Our
            STEM/STEAM activities and co-curricular programmes build
            creativity and problem-solving skills, while an emphasis on
            values, discipline, health, and wellbeing keeps every child safe
            and supported.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="border-b border-line bg-paper-2">
        <div className="container-max grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="About the school"
              title="A supportive environment for curiosity, discipline, and growth"
              description="We aim to help every child build strong fundamentals, good habits, and confidence — supported by caring teachers, structured learning, and co-curricular experiences."
            />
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
            <div className="card p-6">
              <h3 className="font-display text-lg font-semibold text-navy">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                To provide high-quality primary education in an English
                medium setting, aligned with C.B.S.E. curriculum, while
                nurturing character, discipline, and foundational skills for
                future success.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-display text-lg font-semibold text-navy">
                Our Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                To be a trusted school in Kotulpur where learning is joyful,
                modern, and purposeful — helping students become confident
                learners and responsible citizens.
              </p>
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
                <h3 className="mt-3 font-display text-lg font-semibold text-navy">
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

      {/* Co-curricular */}
      <section className="border-b border-line bg-paper-2">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Co-curricular"
            title="Learning beyond textbooks"
            description="Short clubs and activities that encourage creativity, teamwork, communication, and fitness."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {coCurricular.map((item) => (
              <div key={item.title} className="card overflow-hidden">
                <div className="flex aspect-[4/3] items-center justify-center bg-navy/5 text-xs uppercase tracking-wide text-navy/50">
                  [ {item.tag} ]
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-6">
            <p className="text-sm font-medium text-navy">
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
                className="text-sm font-semibold text-navy hover:underline"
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
                <h3 className="mt-3 font-display text-lg font-semibold text-navy">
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
              <h3 className="font-display text-lg font-semibold text-navy">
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
                    <h4 className="mt-1 font-display text-base font-semibold text-navy">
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

              <h3 className="mt-10 font-display text-lg font-semibold text-navy">
                Notice board
              </h3>
              <div className="card mt-4 divide-y divide-rule">
                {notices.map((n) => (
                  <div key={n.title} className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                      {n.date}
                    </p>
                    <h4 className="mt-1 font-display text-base font-semibold text-navy">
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
                <h3 className="font-display text-lg font-semibold text-navy">
                  Important dates
                </h3>
                <ul className="mt-4 space-y-4">
                  {importantDates.map((d) => (
                    <li
                      key={d.title}
                      className="flex items-start justify-between gap-3 border-b border-rule pb-3 last:border-none last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-navy">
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
                <h3 className="mt-2 font-display text-lg font-semibold text-navy">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-navy"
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
                <h3 className="mt-2 font-display text-base font-semibold text-navy">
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
              <a href={`mailto:${site.email}`} className="underline">
                {site.email}
              </a>
            </p>
            <p className="mt-1 text-sm text-white/70">
              Phone:{" "}
              <a href={`tel:${site.phone}`} className="underline">
                {site.phone}
              </a>
            </p>
            <div className="mt-4 flex aspect-video items-center justify-center rounded-xl bg-white/10 text-xs text-white/50">
              School location map
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import { publicFileExists } from "@/lib/gallery";

type Leader = {
  slug: string;
  deskTitle: string;
  photo: string;
  salutation: string;
  message: string[];
  valediction: string;
  name: string;
  designation: string;
};

function Portrait({ leader }: { leader: Leader }) {
  if (!publicFileExists(leader.photo)) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-paper-2 text-faint">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy/10 text-xs uppercase tracking-wide text-ink/40">
          Photo
        </span>
        <p className="px-6 text-center text-sm">
          {leader.designation.split(",")[0]} portrait — to be added
        </p>
      </div>
    );
  }

  return (
    <Image
      src={leader.photo}
      alt={`${leader.name}, ${leader.designation}`}
      fill
      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, 90vw"
      className="object-cover"
    />
  );
}

export default function LeadershipSection({
  leader,
  reverse = false,
  tinted = false,
}: {
  leader: Leader;
  /** Puts the portrait on the right instead of the left (desktop only). */
  reverse?: boolean;
  tinted?: boolean;
}) {
  return (
    <section
      className={`border-b border-line ${tinted ? "bg-paper-2" : ""}`}
      aria-labelledby={`${leader.slug}-heading`}
    >
      <div className="container-max grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-5 lg:gap-16">
        {/* Portrait */}
        <div className={`lg:col-span-2 ${reverse ? "lg:order-2" : ""}`}>
          <div className="relative mx-auto w-full max-w-sm">
            {/* Soft offset panel behind the portrait — reads as depth, not a stray outline */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 hidden rounded-2xl bg-marigold/20 sm:block ${
                reverse ? "-translate-x-4" : "translate-x-4"
              } translate-y-4`}
            />
            <div className="card relative aspect-[4/5] overflow-hidden">
              <Portrait leader={leader} />
            </div>
          </div>
        </div>

        {/* Message */}
        <div className={`lg:col-span-3 ${reverse ? "lg:order-1" : ""}`}>
          <p className="eyebrow">{leader.deskTitle}</p>
          <h2
            id={`${leader.slug}-heading`}
            className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl"
          >
            {leader.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-red">
            {leader.designation}
          </p>

          {/* Marigold rule on the message — the same accent used by the emblem list */}
          <div className="mt-6 border-l-2 border-marigold pl-5">
            <p className="font-display text-lg text-ink">{leader.salutation}</p>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-muted">
              {leader.message.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-5">
            <p className="text-sm text-muted">{leader.valediction}</p>
            <p className="mt-1 font-display text-xl font-semibold text-ink">
              {leader.name}
            </p>
            <p className="text-sm text-muted">{leader.designation}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

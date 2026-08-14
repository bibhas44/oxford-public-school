export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  descriptionClassName = "",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
  descriptionClassName?: string;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed text-muted ${descriptionClassName}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

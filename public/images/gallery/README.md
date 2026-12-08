# Gallery images

Drop photos into the folder for their category. They are picked up
automatically at build time — no code changes needed.

```
sports/            → /gallery/sports
cultural-program/  → /gallery/cultural-program
academic/          → /gallery/academic
co-curricular/     → /gallery/co-curricular
activities/        → /gallery/activities
faculties/         → /faculties  (kept out of the combined gallery)
```

## Naming

Files are sorted by filename, so **the first file alphabetically becomes that
category's cover image** on the homepage tile. Zero-pad numbers so the order
stays predictable:

```
01-cover.jpg
02-relay-race.jpg
03-prize-giving.jpg
```

Accepted formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`

## Compress before committing

Raw phone photos are ~4 MB each and would bloat the repo. Resize the longest
edge to 1600px and re-encode at quality 80 — usually ~200 KB with no visible
loss. From a folder of originals:

```bash
mkdir -p ./optimized
for f in *.jpg *.jpeg *.JPG *.JPEG *.png *.PNG; do
  [ -e "$f" ] && sips -Z 1600 -s format jpeg -s formatOptions 80 "$f" \
    --out "./optimized/${f%.*}.jpg"
done
```

`sips` ships with macOS — nothing to install, and the photos never leave your
machine. Next.js then generates responsive WebP variants at build time, so
visitors download far less than the committed file.

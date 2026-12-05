import { Polaroid, SectionReveal } from '../components'
import { GALLERY_FRAMES } from '../data/gallery'

export function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-cream px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionReveal className="text-center">
          <p className="font-hand text-2xl text-ocean-blue">Chapter 07</p>
          <h2
            id="gallery-heading"
            className="mt-1 font-serif text-4xl font-semibold text-deep-navy sm:text-5xl"
          >
            Two pictures, one missing memory
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[color:var(--color-ink-secondary)]">
            Two imagined frames while we wait, and a third Polaroid intentionally held open until we take our first real photo together.
          </p>
          <p className="mt-2 font-hand text-lg text-ocean-blue">
            Tap any Polaroid to straighten or inspect it
          </p>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {GALLERY_FRAMES.map((frame) => (
            <Polaroid
              key={frame.id}
              src={frame.src}
              alt={frame.alt}
              caption={frame.caption}
              dateLabel={frame.dateLabel}
              subtext={frame.subtext}
              rotation={frame.rotation}
              locked={frame.locked}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-[color:var(--color-ink-muted)]">
          Frame 3 stays locked until we add our first real photo after 10 December 2026.
        </p>
      </div>
    </section>
  )
}

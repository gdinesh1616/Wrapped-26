/**
 * Gallery Polaroid frames.
 *
 * Frame 1 & Frame 2 are intentionally left as blank image frames for now.
 * When your two AI-generated pictures are ready:
 * 1. Put them in `public/assets/images/` (e.g., `ai-photo-1.png`, `ai-photo-2.png`).
 * 2. Set `src: 'assets/images/ai-photo-1.png'` and `src: 'assets/images/ai-photo-2.png'`.
 *
 * Frame 3 MUST stay `locked: true` until manually replaced by you
 * after 10 December 2026. Never unlock automatically based on the date.
 */

export const GALLERY_FRAMES = [
  {
    id: 'ai-picture-1',
    src: 'assets/images/praneeth1.jpeg',
    alt: 'First AI-generated illustration of the couple',
    caption: '',
    dateLabel: '',
    rotation: -2.5,
    locked: false,
  },
  {
    id: 'ai-picture-2',
    src: 'assets/images/praneeth2.jpeg',
    alt: 'Second AI-generated illustration of the couple',
    caption: '',
    dateLabel: '',
    rotation: 2,
    locked: false,
  },
  {
    id: 'first-real-picture',
    src: null,
    alt: 'Reserved frame for the first real photograph on 10 December 2026',
    caption: 'OUR FIRST REAL PICTURE',
    dateLabel: '10 · 12 · 2026',
    subtext: "Reserved for a memory that hasn't happened yet.",
    rotation: -1.5,
    locked: true,
  },
]

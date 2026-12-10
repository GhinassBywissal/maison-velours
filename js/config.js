export const config = {
  brand: 'Maison Velours',
  product: {
    name: 'Peony Veil Cream',
    description: 'A softly whipped face cream. Take a moment to warm a little between your fingertips and smooth it over clean skin.',
    imageAlt: 'An open glass jar of whipped cream floating above a pink peony',
    shopUrl: '', // Set a product URL to enable the purchase link.
  },
  animation: {
    frames: 145,
    width: 640,
    height: 360,
    travel: '460svh',
    frameUrl: (frame) => new URL(
      '../assets/frames/bloom-' + String(frame).padStart(3, '0') + '.jpg', import.meta.url
    ).href,
    chapters: [
      { at: 0, text: 'Beauty begins with a bloom.' },
      { at: 0.18, text: 'Inspired by nature. Crafted for you.' },
      { at: 0.39, text: 'A delicate ritual of luxury.' },
      { at: 0.60, text: 'Silky texture. Effortless radiance.' },
      { at: 0.84, text: 'Let your skin bloom.' },
    ],
  },
  audio: {
    src: new URL('../assets/audio/velours.mp3', import.meta.url).href,
    volume: 0.34,
    fadeMs: 700,
  },
};

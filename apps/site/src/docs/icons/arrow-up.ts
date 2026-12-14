import type { IconDoc } from '../types.ts';

export const arrowUp: IconDoc = {
  slug: 'arrow-up',
  name: 'Arrow up',
  group: 'Navigation and layout',
  summary: 'Goes up. Back to the top of a page, up a level, or a value that rises.',
  tags: ['top', 'direction', 'scroll', 'rise'],
  designs: [
    {
      id: 'arrow-up',
      label: 'Arrow up',
      motion: 'The arrow crouches and launches out of the top in a puff of smoke, then rises back in from below.',
    },
    {
      id: 'arrow-up-2',
      label: 'Arrow up 2',
      motion: 'A dashed arrow: the head lunges up as the dashes under it bunch up and follow.',
    },
    {
      id: 'arrow-up-3',
      label: 'Arrow up 3',
      motion: 'An arrow to a line: it hits the bar above it, which gives way with a small shock, and both settle.',
    },
  ],
  notes: ['Arrow up 3, which stops at a line, reads as back to the top.'],
};

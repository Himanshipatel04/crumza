import type { IconDoc } from '../types.ts';

export const arrowRight: IconDoc = {
  slug: 'arrow-right',
  name: 'Arrow right',
  group: 'Navigation and layout',
  summary: 'Goes forward. To the next step, the next page, or a link onwards.',
  tags: ['arrow', 'right', 'next', 'forward'],
  designs: [
    {
      id: 'arrow-right',
      label: 'Arrow right',
      motion: 'The arrow draws back, then shoots off to the right leaving a trail, and slides back in from the left.',
    },
    {
      id: 'arrow-right-2',
      label: 'Arrow right 2',
      motion: 'A dashed arrow: the head lunges right as the dashes behind it bunch up and follow.',
    },
    {
      id: 'arrow-right-3',
      label: 'Arrow right 3',
      motion: 'An arrow to a line: it hits the bar on its right, which gives way with a small shock, and both settle.',
    },
  ],
  notes: ['Arrow right 3, which stops at a line, reads as to the end: the last page, or the end of a list.'],
};

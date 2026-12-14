import type { IconDoc } from '../types.ts';

export const arrowLeft: IconDoc = {
  slug: 'arrow-left',
  name: 'Arrow left',
  group: 'Navigation and layout',
  summary: 'Goes back. To the previous page, step or item.',
  tags: ['arrow', 'left', 'back', 'previous'],
  designs: [
    {
      id: 'arrow-left',
      label: 'Arrow left',
      motion: 'The arrow draws back, then shoots off to the left leaving a trail, and slides back in from the right.',
    },
    {
      id: 'arrow-left-2',
      label: 'Arrow left 2',
      motion: 'A dashed arrow: the head lunges left as the dashes behind it bunch up and follow.',
    },
    {
      id: 'arrow-left-3',
      label: 'Arrow left 3',
      motion: 'An arrow to a line: it hits the bar on its left, which gives way with a small shock, and both settle.',
    },
  ],
  notes: [
    'The arrows point the same way on a right-to-left page. Where back is to the right, use <a href="/docs/icons/arrow-right/">Arrow right</a> there.',
  ],
};

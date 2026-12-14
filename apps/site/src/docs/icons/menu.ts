import type { IconDoc } from '../types.ts';

export const menu: IconDoc = {
  slug: 'menu',
  name: 'Menu',
  group: 'Navigation and layout',
  summary:
    'Opens the navigation. Three bars, a cross or a grid of apps, for the navigation a narrow screen tucks away.',
  tags: ['menu', 'hamburger', 'navigation', 'list'],
  designs: [
    {
      id: 'menu',
      label: 'Menu',
      motion:
        'The three bars pinch and stretch from side to side in turn, a wave that runs down the stack and settles.',
    },
    {
      id: 'menu-2',
      label: 'Menu 2',
      motion:
        'The middle bar slips away and the outer two swing into a cross while the whole icon turns, then fold back.',
    },
    {
      id: 'menu-3',
      label: 'Menu 3',
      motion: 'A grid of apps: its corners and edges spin apart and shrink to nothing, then spring back into place.',
    },
  ],
  notes: [
    'Menu 2 passes through a cross on the way, so it reads well on a button that opens a sheet and closes it again.',
  ],
};

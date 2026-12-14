import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Menu, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MenuIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu">
      <g data-part="top">
        <path d="M4 6h16" />
      </g>
      <g data-part="mid">
        <path d="M4 12h16" />
      </g>
      <g data-part="bot">
        <path d="M4 18h16" />
      </g>
    </AnimatedIcon>
  );
}

/** Menu 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MenuIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu-2">
      <g data-part="all">
        <g data-part="top">
          <path d="M4 6h16" />
        </g>
        <g data-part="mid">
          <path d="M4 12h10" />
        </g>
        <g data-part="bot">
          <path d="M4 18h16" />
        </g>
      </g>
      <g data-part="sparks">
        <path d="M12 1.5L12 -1" />
        <path d="M22.5 12L25 12" />
        <path d="M12 22.5L12 25" />
        <path d="M1.5 12L-1 12" />
      </g>
    </AnimatedIcon>
  );
}

/** Menu 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MenuIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu-3">
      <g data-part="ring">
        <circle cx="12" cy="12" r="5" />
      </g>
      <g data-part="corners">
        <circle data-fill="solid" cx="5" cy="5" r="1.1" />
        <circle data-fill="solid" cx="19" cy="5" r="1.1" />
        <circle data-fill="solid" cx="19" cy="19" r="1.1" />
        <circle data-fill="solid" cx="5" cy="19" r="1.1" />
      </g>
      <g data-part="edges">
        <circle data-fill="solid" cx="12" cy="5" r="1.1" />
        <circle data-fill="solid" cx="19" cy="12" r="1.1" />
        <circle data-fill="solid" cx="12" cy="19" r="1.1" />
        <circle data-fill="solid" cx="5" cy="12" r="1.1" />
      </g>
      <g data-part="core">
        <circle data-fill="solid" cx="12" cy="12" r="1.1" />
      </g>
    </AnimatedIcon>
  );
}

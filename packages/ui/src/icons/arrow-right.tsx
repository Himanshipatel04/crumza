import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow right, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right">
      <g data-part="trail">
        <path d="M2.5 8.5h4M1.5 15.5h3.5" />
      </g>
      <g data-part="arrow">
        <path d="M5 12h14" />
        <path data-fill="solid" d="M12 5l7 7-7 7" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow right 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowRightIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right-2">
      <g data-part="d1">
        <path d="M3.5 12L5 12" />
      </g>
      <g data-part="d2">
        <path d="M8 12L10 12" />
      </g>
      <g data-part="head">
        <path d="M13 12L18.5 12" />
        <path data-fill="solid" d="M13 6.5L18.5 12L13 17.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow right 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowRightIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right-3">
      <g data-part="bar">
        <path d="M20 5L20 19" />
      </g>
      <g data-part="shock">
        <path d="M22.6 9L22.6 15" />
      </g>
      <g data-part="arrow">
        <path d="M4 12L15.5 12" />
        <path data-fill="solid" d="M10.5 7L15.5 12L10.5 17" />
      </g>
    </AnimatedIcon>
  );
}

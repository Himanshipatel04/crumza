import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow left, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left">
      <g data-part="trail">
        <path d="M17.5 8.5h4M19 15.5h3.5" />
      </g>
      <g data-part="arrow">
        <path d="M19 12H5" />
        <path data-fill="solid" d="M12 19l-7-7 7-7" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow left 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowLeftIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left-2">
      <g data-part="d1">
        <path d="M20.5 12L19 12" />
      </g>
      <g data-part="d2">
        <path d="M16 12L14 12" />
      </g>
      <g data-part="head">
        <path d="M11 12L5.5 12" />
        <path data-fill="solid" d="M11 17.5L5.5 12L11 6.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow left 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowLeftIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left-3">
      <g data-part="bar">
        <path d="M4 19L4 5" />
      </g>
      <g data-part="shock">
        <path d="M1.3999999999999986 15L1.3999999999999986 9" />
      </g>
      <g data-part="arrow">
        <path d="M20 12L8.5 12" />
        <path data-fill="solid" d="M13.5 17L8.5 12L13.5 7" />
      </g>
    </AnimatedIcon>
  );
}

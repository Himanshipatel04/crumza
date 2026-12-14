import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow up, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up">
      <g data-part="smoke">
        <circle data-fill="solid" cx="9.5" cy="21.5" r="1" />
        <circle data-fill="solid" cx="14.5" cy="21.8" r="0.8" />
        <circle data-fill="solid" cx="12" cy="22.6" r="1.1" />
      </g>
      <g data-part="arrow">
        <path d="M12 20V5" />
        <path data-fill="solid" d="M6 11l6-6 6 6" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow up 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowUpIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up-2">
      <g data-part="d1">
        <path d="M12 20.5L12 19" />
      </g>
      <g data-part="d2">
        <path d="M12 16L12 14" />
      </g>
      <g data-part="head">
        <path d="M12 11L12 5.5" />
        <path data-fill="solid" d="M6.5 11L12 5.5L17.5 11" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow up 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowUpIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up-3">
      <g data-part="bar">
        <path d="M5 4L19 4" />
      </g>
      <g data-part="shock">
        <path d="M9 1.3999999999999986L15 1.3999999999999986" />
      </g>
      <g data-part="arrow">
        <path d="M12 20L12 8.5" />
        <path data-fill="solid" d="M7 13.5L12 8.5L17 13.5" />
      </g>
    </AnimatedIcon>
  );
}

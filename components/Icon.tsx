import React from 'react';

/**
 * Inline SVG icons for the workspace shell.
 *
 * The app used to load Font Awesome from cdnjs; when that host is unreachable
 * every button lost its icon (and bare <i> tags collapsed). These are inline so
 * they render offline and inherit `currentColor`.
 */
export type IconName =
  | 'home'
  | 'menu'
  | 'close'
  | 'gear'
  | 'sun'
  | 'moon'
  | 'printer'
  | 'code'
  | 'file-pdf'
  | 'upload'
  | 'download'
  | 'trash'
  | 'save'
  | 'spinner'
  | 'arrow-up'
  | 'arrow-down';

const PATHS: Record<IconName, React.ReactNode> = {
  home: <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 3l9 7.5M5.25 9.75V20a1 1 0 0 0 1 1H9.5v-5.25h5V21h3.25a1 1 0 0 0 1-1V9.75" />,
  menu: <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />,
  close: <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />,
  gear: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M12 2.5v2M12 19.5v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2.5 12h2M19.5 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </>
  ),
  moon: <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />,
  printer: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 9V4h10v5" />
      <rect x="4" y="9" width="16" height="7" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16h10v4H7z" />
    </>
  ),
  code: <path strokeLinecap="round" strokeLinejoin="round" d="m9 8-4 4 4 4M15 8l4 4-4 4" />,
  'file-pdf': (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v4h4M9 13h6M9 17h4" />
    </>
  ),
  upload: <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3" />,
  download: <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0 4.5-4.5M12 16l-4.5-4.5M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3" />,
  trash: <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6" />,
  save: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h11l3 3v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 4v5h7V4M8 20v-6h8v6" />
    </>
  ),
  spinner: <path strokeLinecap="round" d="M12 3a9 9 0 1 0 9 9" />,
  'arrow-up': <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0-5 5m5-5 5 5" />,
  'arrow-down': <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m0 0 5-5m-5 5-5-5" />,
};

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number | string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 16, className = '', ...rest }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    focusable="false"
    className={`shrink-0 ${className}`}
    {...rest}
  >
    {PATHS[name]}
  </svg>
);

export default Icon;

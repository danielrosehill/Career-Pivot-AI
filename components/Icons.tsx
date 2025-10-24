
import React from 'react';

export const Icon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  />
);

export const ThumbsUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a2 2 0 0 1 3 1.88Z" /></Icon>
);

export const ThumbsDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a2 2 0 0 1-3-1.88Z" /></Icon>
);

export const UploadCloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M12 12v9" /><path d="m16 16-4-4-4 4" /></Icon>
);

export const BrainCircuitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}>
    <path d="M12 2a2.5 2.5 0 0 1 2.5 2.5v.75a2.5 2.5 0 0 1-5 0V4.5A2.5 2.5 0 0 1 12 2Z" />
    <path d="M5.5 13.5a2.5 2.5 0 0 1-2.5 2.5v.75a2.5 2.5 0 0 1 5 0v-.75a2.5 2.5 0 0 1-2.5-2.5Z" />
    <path d="M18.5 13.5a2.5 2.5 0 0 1-2.5 2.5v.75a2.5 2.5 0 0 1 5 0v-.75a2.5 2.5 0 0 1-2.5-2.5Z" />
    <path d="M12 13.5a2.5 2.5 0 0 1-2.5 2.5v.75a2.5 2.5 0 0 1 5 0v-.75a2.5 2.5 0 0 1-2.5-2.5Z" />
    <path d="M12 22a2.5 2.5 0 0 1-2.5-2.5v-.75a2.5 2.5 0 0 1 5 0V19.5A2.5 2.5 0 0 1 12 22Z" />
    <path d="M13.5 5.25a2.5 2.5 0 0 1 2.5-2.5h.75a2.5 2.5 0 0 1 0 5h-.75a2.5 2.5 0 0 1-2.5-2.5Z" />
    <path d="M10.5 5.25a2.5 2.5 0 0 0-2.5-2.5h-.75a2.5 2.5 0 0 0 0 5h.75a2.5 2.5 0 0 0 2.5-2.5Z" />
    <path d="M5 11.5a2.5 2.5 0 0 1-2.5-2.5V8.25a2.5 2.5 0 0 1 5 0v.75a2.5 2.5 0 0 1-2.5 2.5Z" />
    <path d="M19 11.5a2.5 2.5 0 0 1-2.5-2.5V8.25a2.5 2.5 0 0 1 5 0v.75a2.5 2.5 0 0 1-2.5 2.5Z" />
    <path d="M4.5 5.25a2.5 2.5 0 0 0-2.5-2.5h-.75a2.5 2.5 0 0 0 0 5h.75a2.5 2.5 0 0 0 2.5-2.5Z" />
    <path d="M19.5 5.25a2.5 2.5 0 0 1 2.5-2.5h.75a2.5 2.5 0 0 1 0 5h-.75a2.5 2.5 0 0 1-2.5-2.5Z" />
    <path d="M12 8.5V12" /><path d="M5.5 13.5H4" /><path d="M18.5 13.5H20" />
    <path d="m4.75 11-.5-1" /><path d="m19.25 11 .5-1" /><path d="m6 16.5-1 1" />
    <path d="M18 16.5_l1 1" /><path d="M12 17v1.5" /><path d="M8 5.25H7" />
    <path d="M16 5.25h1" /><path d="m7.5 7.5-1-1" /><path d="m16.5 7.5 1-1" />
  </Icon>
);

export const BriefcaseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></Icon>
);
export const DollarSignIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><line x1="12" x2="12" y1="2" y2="22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></Icon>
);
export const UsersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></Icon>
);
export const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></Icon>
);
export const AwardIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></Icon>
);
export const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path d="M15 14c.2-1 .7-1.7 1.5-2.5C17.7 10.2 18 9 18 8a6 6 0 0 0-12 0c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></Icon>
);
export const TrendingUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></Icon>
);
export const KeyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0-3 3L12 7l3-3m-3 3a2 2 0 0 0 2.83 0l.24-.24" /></Icon>
);

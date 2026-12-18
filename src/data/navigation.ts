export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Facilities', href: '#facilities' },
  { label: 'Coaching', href: '#coaching' },
  { label: 'Pricing', href: '#pricing' },
] as const;

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; children: NavLink[] };
export type NavItem = NavLink | NavGroup;

export const mainNav: NavItem[] = [
  { label: "Prayer Times", href: "/prayer-times" },
  { label: "Events", href: "/events" },
  { label: "Programmes", href: "/programmes" },
  {
    label: "Community",
    children: [
      { label: "Executives", href: "/community/executives" },
      { label: "Units & Committees", href: "/community/units" },
      { label: "Advisers", href: "/community/advisers" },
      { label: "Alumni", href: "/community/alumni" },
    ],
  },
  {
    label: "Library",
    children: [
      { label: "Articles", href: "/library/articles" },
      { label: "Resources", href: "/library/resources" },
    ],
  },
  { label: "About", href: "/about" },
];

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
export interface NavItem {
  label: string
  href: string
}

export interface NavDropdownItem extends NavItem {
  slug: string
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Hem', href: '/' },
  { label: 'Om mig', href: '/om-mig' },
  { label: 'Kontakt', href: '/kontakt' },
]

export const SERVICES_NAV: NavDropdownItem[] = [
  { label: 'Trädgårdsarbete', href: '/tradgardsarbete', slug: 'tradgardsarbete' },
  { label: 'Fönsterputs', href: '/fonsterputs', slug: 'fonsterputs' },
  { label: 'Gravstensrengöring', href: '/gravstensrengoring', slug: 'gravstensrengoring' },
]

export const FOOTER_LINKS: NavItem[] = [
  { label: 'Startsida', href: '/' },
  { label: 'Tjänster', href: '/tjanster' },
  { label: 'Om mig', href: '/om-mig' },
  { label: 'Kontakt', href: '/kontakt' },
]

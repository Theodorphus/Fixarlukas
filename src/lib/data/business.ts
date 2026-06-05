/**
 * Gemensamma företagsuppgifter för Fixar Lukas.
 * Importera härifrån i stället för att hårdkoda kontaktuppgifter.
 */
export const BUSINESS = {
  name: 'Fixar Lukas',
  tagline: 'Fönsterputs · Trädgård · Gravstensrengöring',
  /** Lukas personliga ledord (från live-sajten). */
  motto: 'Det ska vara enkelt att ha det fint',
  owner: 'Lukas Uhlgren',
  phone: '076-710 08 47',
  phoneHref: '+46767100847',
  email: 'info@fixarlukas.se',
  siteUrl: 'https://fixarlukas.se',
  /** Primära orter. */
  areas: ['Bräcke', 'Gällö', 'Pilgrimstad'],
  areasText: 'Bräcke, Gällö och Pilgrimstad',
  /** Närliggande byar som också servas. */
  nearbyAreas: [
    'Nyhem',
    'Sidsjö',
    'Stavre',
    'Revsund',
    'Fjälsta',
    'Rissna',
    'Fanbyn',
    'Svedje',
    'Tandsbyn',
    'Brunflo',
  ],
  /** Nöjdhetsgaranti (från live-sajten). */
  guaranteeDays: 3,
  guaranteeText: '3 dagars nöjdhetsgaranti – är du inte nöjd rättar jag till det kostnadsfritt.',
  /** RUT-formuleringar. */
  rutAdminText: 'Jag sköter all administration mot Skatteverket – du betalar bara din del på fakturan.',
  noHiddenFees: 'Inga dolda avgifter, ingen bindningstid.',
  facebook: 'https://www.facebook.com/profile.php?id=61555285093932',
  tiktok: 'https://www.tiktok.com/@fixarlukas',
} as const

import { ServiceData } from '@/types/service'

export const SERVICES: ServiceData[] = [
  {
    slug: 'tradgardsarbete',
    title: 'Trädgårdsarbete',
    seoTitle: 'Trädgårdsarbete Bräcke, Gällö & Pilgrimstad | Fixar Lukas',
    seoDescription:
      'Trädgårdsservice i Bräcke, Gällö och Pilgrimstad: gräsklippning, häckklippning, röjning och skötsel. RUT-avdrag, eget redskap, bortforsling ingår.',
    heroTagline: 'En spikrak häck och nyklippt gräsmatta – utan att du lyfter ett finger',
    description:
      'Trädgårdsservice du kan lita på. Jag sköter gräsklippning, häckklippning, röjning och löpande trädgårdsskötsel i Bräcke-trakten. Eget redskap och bortforsling av ris och avfall ingår alltid.',
    included: [
      'Gräsklippning och kantskärning',
      'Häck- och buskklippning',
      'Rensning av rabatter och ogräs',
      'Röjning av sly och igenvuxna ytor',
      'Beskärning av mindre träd och buskar',
      'Lövkrattning och höststädning',
      'Bortforsling av ris, löv och trädgårdsavfall',
      'Löpande skötsel enligt abonnemang eller enstaka besök',
    ],
    rutEligible: true,
    ecoFriendly: false,
    imageSrc: '/images/services/tradgardsarbete_hero.jpg',
    photoSrc: '/images/services/tradgard-2.png',
    keyPoints: [
      {
        title: 'RUT-avdrag',
        description: 'Trädgårdsarbete ger upp till 50% RUT-avdrag – det dras direkt på fakturan.',
      },
      {
        title: 'Eget redskap',
        description: 'Jag tar med all utrustning och forslar bort avfallet när jobbet är klart.',
      },
      {
        title: 'Abonnemang eller enstaka',
        description: 'Välj löpande skötsel under säsongen eller ett enstaka besök – du bestämmer.',
      },
    ],
    faq: [
      {
        question: 'Hur mycket är RUT-avdraget på trädgårdsarbete?',
        answer:
          'Trädgårdsarbete som gräsklippning, häckklippning och rensning ger normalt 50% RUT-avdrag på arbetskostnaden. Jag drar av det direkt på fakturan, så du betalar bara halva arbetskostnaden.',
      },
      {
        question: 'Tar du med egna redskap?',
        answer:
          'Ja. Jag har med gräsklippare, trimmer, häcksax och övrig utrustning. Du behöver inte hålla med något.',
      },
      {
        question: 'Forslar du bort ris och trädgårdsavfall?',
        answer:
          'Ja, bortforsling av löv, ris och trädgårdsavfall ingår i jobbet om vi inte kommer överens om annat.',
      },
      {
        question: 'Kan jag teckna ett abonnemang för säsongen?',
        answer:
          'Absolut. Många väljer löpande skötsel varannan vecka under växtsäsongen. Det finns ingen bindningstid – vi lägger upp det som passar dig.',
      },
    ],
  },
  {
    slug: 'fonsterputs',
    title: 'Fönsterputs',
    seoTitle: 'Fönsterputs Bräcke, Gällö & Pilgrimstad | Fixar Lukas',
    seoDescription:
      'Professionell fönsterputs i Bräcke, Gällö och Pilgrimstad. In- och utsida, karmar och spröjs. RUT-avdrag och kristallklart resultat.',
    heroTagline: 'Kristallklara fönster som släpper in ljuset igen',
    description:
      'Professionell fönsterputs för villa och hem i Bräcke-trakten. Jag putsar in- och utsida, torkar karmar och får bort smuts som vanlig putsning lämnar kvar – med RUT-avdrag på arbetet.',
    included: [
      'Putsning av fönster in- och utsida',
      'Avtorkning av karmar och bågar',
      'Putsning av spröjs och små rutor',
      'Borttagning av fingeravtryck och smuts',
      'Kontroll så inga ränder lämnas kvar',
      'Miljövänliga rengöringsmedel',
    ],
    rutEligible: true,
    ecoFriendly: true,
    imageSrc: '/images/services/fonsterputs_hero.jpg',
    photoSrc: '/images/services/fonsterputs.png',
    keyPoints: [
      {
        title: 'RUT-avdrag',
        description: 'Spara upp till 50% på fönsterputsen med RUT-avdraget, direkt på fakturan.',
      },
      {
        title: 'In- och utsida',
        description: 'Jag putsar båda sidor samt karmar för ett helt rent slutresultat.',
      },
      {
        title: 'Inga ränder',
        description: 'Jag kontrollerar varje ruta så du får kristallklara fönster utan strimmor.',
      },
    ],
    faq: [
      {
        question: 'Ingår både in- och utsida?',
        answer:
          'Ja, normalt putsar jag både insida och utsida samt torkar av karmarna. Vill du bara ha utsidan går det också bra.',
      },
      {
        question: 'Gäller RUT-avdrag för fönsterputs?',
        answer:
          'Ja, fönsterputs är en RUT-berättigad tjänst. Du får upp till 50% avdrag på arbetskostnaden, vilket jag drar direkt på fakturan.',
      },
      {
        question: 'Hur ofta bör man putsa fönster?',
        answer:
          'De flesta putsar två gånger om året – inför våren och inför hösten. Med abonnemang ser jag till att det blir gjort automatiskt.',
      },
      {
        question: 'Vad använder du för medel?',
        answer:
          'Jag använder skonsamma, miljövänliga rengöringsmedel som ger ett rent resultat utan starka kemikalier.',
      },
    ],
  },
  {
    slug: 'gravstensrengoring',
    title: 'Gravstensrengöring',
    seoTitle: 'Gravstensrengöring Bräcke, Gällö & Pilgrimstad | Fixar Lukas',
    seoDescription:
      'Varsam gravstensrengöring i Bräcke, Gällö och Pilgrimstad. Jag tar bort mossa, lav och smuts och återställer textens läsbarhet med omtanke.',
    heroTagline: 'Vi vårdar minnet med omtanke och respekt',
    description:
      'Gravstensrengöring utförd med varsamhet och respekt. Jag tar bort mossa, lav och smuts, rengör textfält och återställer stenens värdighet. Ett omtänksamt sätt att hedra minnet av en närstående.',
    included: [
      'Skonsam rengöring av hela gravstenen',
      'Borttagning av mossa, lav och alger',
      'Rengöring och uppfräschning av textfält',
      'Avtorkning av sockel och kanter',
      'Varsamma metoder som skyddar stenen',
      'Möjlighet till löpande skötsel inför högtider',
    ],
    rutEligible: false,
    ecoFriendly: true,
    imageSrc: '/images/services/gravstensrengoring_hero.jpg',
    photoSrc: '/images/services/gravsten.png',
    keyPoints: [
      {
        title: 'Med värdighet',
        description: 'Arbetet utförs varsamt och respektfullt med omtanke om minnet.',
      },
      {
        title: 'Skonsamt för stenen',
        description: 'Jag använder metoder och medel som rengör utan att skada ytan.',
      },
      {
        title: 'Inför högtider',
        description: 'Boka enstaka rengöring eller löpande skötsel inför allhelgona och högtider.',
      },
    ],
    faq: [
      {
        question: 'Skadas stenen av rengöringen?',
        answer:
          'Nej. Jag använder skonsamma metoder och medel som är anpassade för gravstenar, så att ytan och texten inte tar skada.',
      },
      {
        question: 'Kan du fräscha upp texten?',
        answer:
          'Ja, jag rengör textfältet så att inskriptionen blir tydligt läsbar igen. Vid behov kan vi prata om uppmålning separat.',
      },
      {
        question: 'Får jag bilder på resultatet?',
        answer:
          'Gärna. Om du inte själv är på plats skickar jag bilder före och efter så du ser att stenen blivit fin.',
      },
      {
        question: 'Kan jag boka inför allhelgona?',
        answer:
          'Ja, många bokar rengöring inför allhelgona och andra högtider. Hör av dig i god tid så hinner jag planera in det.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((service) => service.slug === slug)
}

export function getAllServiceSlugs(): string[] {
  return SERVICES.map((service) => service.slug)
}

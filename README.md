# Fixar Lukas

Hemsida för **Fixar Lukas** – fönsterputs, trädgårdsarbete och gravstensrengöring i Bräcke, Gällö
och Pilgrimstad. Byggd i Next.js (App Router) + Tailwind.

## Kom igång

```bash
npm install
cp .env.local.example .env.local   # fyll i Resend-nyckel
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000).

## Miljövariabler (`.env.local`)

| Variabel | Beskrivning |
|----------|-------------|
| `RESEND_API_KEY` | API-nyckel från [resend.com](https://resend.com) för utgående mail. |
| `RESEND_FROM` | Avsändaradress (verifierad domän, eller `onboarding@resend.dev` i test). |
| `RESEND_TO_OVERRIDE` | Mottagare av offert-/leadmail (Lukas mail). |
| `NEXT_PUBLIC_SITE_URL` | Publik bas-URL, används i metadata/sitemap. |

Utan `RESEND_API_KEY` fungerar sidan men formulären kan inte skicka mail.

## Struktur

- `src/lib/data/business.ts` – central plats för kontaktuppgifter (telefon, mail, orter, sociala medier).
- `src/lib/data/services.ts` – de tre tjänsterna (innehåll, FAQ, RUT). Driver tjänstesidorna.
- `src/app/page.tsx` – startsidan (Hero → trust → tjänster → CTA → steg → resultat → finale → lead magnet → omdömen).
- `src/app/{tradgardsarbete,fonsterputs,gravstensrengoring}/` – tjänstesidor via `ServicePageTemplate`.
- `src/app/api/quote/` – offertformulärets mail. `src/app/api/rabattkod/` – lead magnet (rabattkod + lead).
- `BILDER.md` – lista över foton Lukas ska leverera (just nu platshållarbilder).

## Bygga

```bash
npm run build   # genererar även sitemap (postbuild)
npm run lint
```

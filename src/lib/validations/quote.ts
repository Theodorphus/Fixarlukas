import { z } from 'zod'

export const TJANSTER = [
  { value: 'tradgardsarbete', label: 'Trädgårdsarbete', icon: '🌿' },
  { value: 'fonsterputs', label: 'Fönsterputs', icon: '🪟' },
  { value: 'gravstensrengoring', label: 'Gravstensrengöring', icon: '🪦' },
] as const

export const UPPLAGG_OPTIONS = [
  { value: 'enstaka', label: 'Enstaka besök' },
  { value: 'abonnemang', label: 'Abonnemang' },
] as const

export const TID_OPTIONS = [
  { value: 'formiddag', label: 'Förmiddag (08–12)' },
  { value: 'eftermiddag', label: 'Eftermiddag (12–17)' },
  { value: 'flexibel', label: 'Flexibel' },
] as const

// Zod v4: use `message` instead of `errorMap` / `invalid_type_error`
export const quoteSchema = z.object({
  // Step 1
  tjanst: z.enum(['tradgardsarbete', 'fonsterputs', 'gravstensrengoring'], {
    message: 'Välj en tjänst',
  }),
  upplagg: z.enum(['enstaka', 'abonnemang'], { message: 'Välj upplägg' }),

  // Step 2
  postnummer: z.string().regex(/^\d{3}\s?\d{2}$/, 'Ange giltigt postnummer (t.ex. 840 60)'),
  ort: z.string().min(2, 'Ange ort'),
  datum: z.string().optional(),
  tid: z.enum(['formiddag', 'eftermiddag', 'flexibel'], { message: 'Välj önskad tid' }),

  // Step 3
  fornamn: z.string().min(2, 'Ange ditt förnamn'),
  efternamn: z.string().optional(),
  telefon: z
    .string()
    .min(7, 'Ange telefonnummer')
    .regex(/^[\d\s+\-()]+$/, 'Ogiltigt telefonnummer'),
  email: z.string().email('Ange en giltig e-postadress'),
  meddelande: z.string().max(1000).optional(),
  // Zod v4: z.literal(true) — use message string directly
  gdpr: z.literal(true, 'Du måste godkänna vår integritetspolicy'),
})

export type QuoteFormData = z.infer<typeof quoteSchema>

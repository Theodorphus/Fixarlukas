'use client'

import { useSearchParams } from 'next/navigation'
import { QuoteForm } from '@/components/quote/QuoteForm'

const UPPLAGG = ['enstaka', 'abonnemang'] as const
const TJANSTER = ['tradgardsarbete', 'fonsterputs', 'gravstensrengoring'] as const

type Upplagg = (typeof UPPLAGG)[number]
type Tjanst = (typeof TJANSTER)[number]

export function KontaktForm() {
  const params = useSearchParams()

  const upplaggParam = params.get('upplagg')
  const tjanstParam = params.get('tjanst')

  const defaultUpplagg = UPPLAGG.includes(upplaggParam as Upplagg)
    ? (upplaggParam as Upplagg)
    : undefined
  const defaultTjanst = TJANSTER.includes(tjanstParam as Tjanst)
    ? (tjanstParam as Tjanst)
    : undefined

  return <QuoteForm defaultUpplagg={defaultUpplagg} defaultTjanst={defaultTjanst} />
}

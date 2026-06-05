import Image from 'next/image'
import { MeshBackground } from './MeshBackground'

/**
 * TILLFÄLLIG platshållarbild så vi ser känslan med foton överallt.
 * Byt per plats mot riktiga bilder senare (se BILDER.md).
 */
export const PLACEHOLDER_PHOTO = '/images/services/tradgard-showcase.png'

type MeshVariant = 'forest' | 'cream' | 'memorial'

interface PhotoBackgroundProps {
  /** Bildsökväg. Default = den tillfälliga platshållaren. */
  src?: string
  alt?: string
  /** Mesh-variant som visas under bilden (fallback om bild saknas). */
  variant?: MeshVariant
  /**
   * Mörk overlay-styrka för läsbar text ovanpå.
   * 'strong' för hero med mycket text, 'soft' för dekor.
   */
  overlay?: 'strong' | 'soft' | 'none'
  /** Ladda direkt (above-the-fold hero). */
  priority?: boolean
  className?: string
}

const OVERLAY: Record<NonNullable<PhotoBackgroundProps['overlay']>, string> = {
  strong:
    'bg-gradient-to-b from-forest-deep/70 via-forest-deep/45 to-forest-deep/75',
  soft: 'bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent',
  none: '',
}

/**
 * Bakgrundsfoto med mörk overlay för heroes/sektioner.
 * Mesh ligger kvar under som fallback. Lägg som absolut lager bakom innehåll
 * (förälder bör vara `relative overflow-hidden`).
 */
export function PhotoBackground({
  src = PLACEHOLDER_PHOTO,
  alt = '',
  variant = 'forest',
  overlay = 'strong',
  priority = false,
  className = '',
}: PhotoBackgroundProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Fallback-mesh under bilden */}
      <MeshBackground variant={variant} />
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        priority={priority}
        className="object-cover"
      />
      {overlay !== 'none' && (
        <div className={`absolute inset-0 ${OVERLAY[overlay]}`} />
      )}
    </div>
  )
}

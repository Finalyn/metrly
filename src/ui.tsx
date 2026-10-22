import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Le vocabulaire de la page : boutons, liens, en-tête de section, apparition
 * au défilement. Tout ce qui revient d'une section à l'autre vit ici, pour que
 * la page parle une seule langue visuelle.
 */

/** Les espaces insécables de la typographie française, avant : ; ! ? » et après «. */
export function typo<T>(t: T): T {
  if (typeof t !== 'string') return t
  return t.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ') as T
}

/** L'anneau de focus : vert Metrly, décalé, visible au clavier seulement. */
export const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-vert'

const BOUTON = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors'

export function Bouton({ children, href, variante = 'plein', className }: {
  children: ReactNode
  href: string
  variante?: 'plein' | 'contour' | 'clair'
  className?: string
}) {
  return (
    <a
      href={href}
      className={cn(
        BOUTON, FOCUS,
        variante === 'plein' && 'bg-vert text-white shadow-[0_1px_2px_rgba(10,155,88,0.25),0_8px_20px_-8px_rgba(10,155,88,0.6)] hover:bg-vert-fonce',
        variante === 'contour' && 'bg-white text-[#1d1d1f] ring-1 ring-inset ring-black/[0.12] hover:bg-[#f5f5f7]',
        variante === 'clair' && 'bg-white text-encre hover:bg-white/90',
        className,
      )}
    >
      {children}
    </a>
  )
}

/** Lien texte suivi d'une flèche, pour l'action secondaire d'un bloc. */
export function LienFleche({ children, href, className }: { children: ReactNode; href: string; className?: string }) {
  return (
    <a href={href} className={cn('group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-vert hover:text-vert-fonce', FOCUS, className)}>
      {children}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  )
}

/** L'en-tête centré d'une section : un grand titre d'un trait fin, puis une ligne de sous-titre. */
export function EnTeteCentre({ titre, sousTitre, id, sombre, className }: {
  titre: ReactNode
  sousTitre?: ReactNode
  id?: string
  sombre?: boolean
  className?: string
}) {
  return (
    <Apparition className={cn('mx-auto flex max-w-3xl flex-col items-center text-center', className)}>
      <h2 id={id} className={cn('text-balance text-[clamp(2.1rem,4.6vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.04em]', sombre ? 'text-white' : 'text-encre')}>
        {typo(titre)}
      </h2>
      {sousTitre && (
        <p className={cn('mt-4 max-w-[38rem] text-pretty text-[15.5px] leading-[1.6]', sombre ? 'text-white/65' : 'text-gris-texte')}>
          {typo(sousTitre)}
        </p>
      )}
    </Apparition>
  )
}

/** La largeur commune des sections, avec la gouttière de 16 px sur téléphone. */
export function Conteneur({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8', className)}>{children}</div>
}

/** Fait apparaître un bloc quand il entre à l'écran, une seule fois. */
export function Apparition({ children, className, delai = 0, as: Balise = 'div' }: {
  children: ReactNode
  className?: string
  delai?: number
  as?: 'div' | 'li' | 'article'
}) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const o = new IntersectionObserver((entrees) => {
      if (entrees.some((e) => e.isIntersecting)) { el.classList.add('est-visible'); o.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return (
    <Balise
      ref={(el: HTMLElement | null) => { ref.current = el }}
      className={cn(typeof IntersectionObserver !== 'undefined' && 'apparition', className)}
      style={delai ? { transitionDelay: `${delai}ms` } : undefined}
    >
      {children}
    </Balise>
  )
}

/** La marque de Metrly (la maison et son tableau) : elle signale ce que fait l'IA. */
export function MarqueIA({ className, clair }: { className?: string; clair?: boolean }) {
  return <img src={clair ? '/metrly-mark-clair.svg' : '/metrly-mark.svg'} alt="" aria-hidden="true" className={cn('shrink-0', className)} />
}

/** Le logo complet : la marque et le nom. */
export function Logo({ className, clair }: { className?: string; clair?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <img src={clair ? '/metrly-mark-clair.svg' : '/metrly-mark.svg'} alt="" aria-hidden="true" width={31} height={32} className="h-8 w-auto" />
      <span className={cn('text-[23px] font-semibold leading-none tracking-[-0.045em]', clair ? 'text-white' : 'text-[#111]')}>Metrly</span>
    </span>
  )
}

/** Une liste de coches : ce que la section promet, en trois lignes. */
export function Coches({ items, sombre }: { items: string[]; sombre?: boolean }) {
  return (
    <ul className="mt-7 space-y-3">
      {items.map((c) => (
        <li key={c} className={cn('flex items-start gap-3 text-[15.5px] leading-[1.5]', sombre ? 'text-white/85' : 'text-[#1f2a25]')}>
          <span className="mt-[1px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-vert text-white">
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          {typo(c)}
        </li>
      ))}
    </ul>
  )
}

/** Le petit libellé vert au-dessus d'un titre de section, avec la marque. */
export function Surtitre({ children, sombre }: { children: ReactNode; sombre?: boolean }) {
  return (
    <p className={cn('inline-flex items-center gap-2 text-[15px] font-semibold', sombre ? 'text-[#5fd39a]' : 'text-vert')}>
      <MarqueIA clair={sombre} className="h-5 w-5" />{children}
    </p>
  )
}

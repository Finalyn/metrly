import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Apparition, Coches, Conteneur, LienFleche, Surtitre, typo } from '@/ui'

/**
 * Une section d'outil : le titre, deux lignes de texte, trois coches et le
 * lien vers la démo d'un côté, le visuel de l'autre. Les côtés et les fonds
 * alternent d'une section à l'autre.
 */
export function SectionSimple({ id, produit, titre, texte, coches, visuel, inverse, fond = 'blanc' }: {
  id: string
  produit: string
  titre: string
  texte: string
  coches: string[]
  visuel: ReactNode
  inverse?: boolean
  fond?: 'blanc' | 'gris'
}) {
  return (
    <section id={id} aria-labelledby={`titre-${id}`} className={cn('scroll-mt-24 py-20 sm:py-28', fond === 'gris' ? 'bg-[#f5f7f6]' : 'bg-white')}>
      <Conteneur>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Apparition className={cn('lg:col-span-5', inverse && 'lg:order-2')}>
            <Surtitre>{produit}</Surtitre>
            <h2 id={`titre-${id}`} className="mt-4 text-balance text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.04em] text-encre">{typo(titre)}</h2>
            <p className="mt-5 max-w-[32rem] text-pretty text-[17px] leading-[1.6] text-gris-texte">{typo(texte)}</p>
            <Coches items={coches} />
            <LienFleche href="#demo" className="mt-8">Réserver une démo</LienFleche>
          </Apparition>
          <Apparition delai={120} className={cn('lg:col-span-7', inverse && 'lg:order-1')}>
            <div className="redresse">{visuel}</div>
          </Apparition>
        </div>
      </Conteneur>
    </section>
  )
}

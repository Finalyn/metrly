import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Bouton, FOCUS, MarqueIA } from './ui'
import { Application } from './maquettes/Application'

/**
 * Le haut de la page : ce que fait Metrly en une phrase, les deux portes
 * d'entrée, puis l'application elle-même, dans l'écran d'un ordinateur dont
 * le bas se fond dans la page.
 */
export function Hero() {
  return (
    <section id="haut" aria-labelledby="titre-accueil" className="relative -mt-[72px] scroll-mt-20 overflow-hidden bg-vert-pale pt-[72px]">
      <Quadrillage />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 pt-12 text-center sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <a href="#archicad" className={cn('group inline-flex min-h-11 items-center rounded-full', FOCUS)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-vert/20 bg-white py-1 pl-1.5 pr-3.5 text-[13px] font-medium text-encre shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-colors group-hover:border-vert/40">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-vert-clair"><MarqueIA className="h-3.5 w-3.5" /></span>
            Nouveau&nbsp;: Metrly dans ArchiCAD
          </span>
        </a>

        <h1 id="titre-accueil" className="mx-auto mt-6 text-balance text-[clamp(2.1rem,9vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-encre md:text-[clamp(2.75rem,5.6vw,3.5rem)]">
          <span className="block lg:whitespace-nowrap">Le métré du bâtiment, automatisé.</span>
          <span className="block lg:whitespace-nowrap">De l’avant-projet à l’exécution.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[44rem] text-pretty text-[16px] leading-[1.6] text-[#46524d] sm:text-[17px]">
          L’IA lit vos plans, coupes et façades et en tire les surfaces SIA&nbsp;416, les volumes et chaque élément.
          Metrly tient vos quantités à jour à chaque phase SIA, jusque dans ArchiCAD.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Bouton href="#demo" className="w-[16.5rem] max-w-full px-6 sm:w-auto">
            Réserver une démo<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Bouton>
          <Bouton href="#metres" variante="contour" className="w-[16.5rem] max-w-full px-6 sm:w-auto">Voir comment ça marche</Bouton>
        </div>
      </div>

      <div className="relative mx-auto mt-12 w-full max-w-[1120px] px-4 sm:mt-16 sm:px-6">
        <figure
          className="dp-anim relative mx-auto w-full rounded-t-[22px] bg-[#111a16] px-[1.1%] pt-[1.1%] shadow-[0_50px_100px_-40px_rgba(6,48,31,0.55),0_0_0_1px_rgba(15,23,42,0.08)] sm:w-[94%]"
          role="img"
          aria-label="L’application Metrly : les feuilles du projet, l’étage type lu par l’IA avec ses pièces colorées par catégorie SIA 416, et le panneau des quantités."
        >
          <span aria-hidden="true" className="absolute left-1/2 top-[0.45%] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#374151]" />
          <div aria-hidden="true" className="overflow-hidden rounded-t-[13px]">
            <Application />
          </div>
        </figure>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-b from-transparent via-white/70 to-white" />
      </div>
    </section>
  )
}

/** Le quadrillage fin du fond, à la manière d'un papier millimétré, qui s'efface vers les bords. */
export function Quadrillage({ sombre }: { sombre?: boolean }) {
  const ligne = sombre ? 'rgba(255,255,255,0.06)' : 'rgba(10,155,88,0.09)'
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute inset-0 [background-position:center_top] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_28%,#000_35%,transparent_100%)]"
        style={{ backgroundImage: `linear-gradient(to right, ${ligne} 1px, transparent 1px), linear-gradient(to bottom, ${ligne} 1px, transparent 1px)` }}
      />
      {!sombre && <div className="absolute left-1/2 top-[-12%] h-[620px] w-[1100px] max-w-[160%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.95),rgba(255,255,255,0))]" />}
    </div>
  )
}

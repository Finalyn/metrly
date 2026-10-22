import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Apparition, Conteneur, EnTeteCentre, FOCUS, typo } from '@/ui'

/** Les questions qu'un bureau pose avant d'essayer, en accordéon. */

const QUESTIONS = [
  {
    q: 'Quels plans Metrly sait-il lire ?',
    r: 'Les plans d’étage, les coupes et les façades, en PDF (vectoriel ou scanné), en DWG ou en IFC. L’échelle est vérifiée sur une cote avant le moindre métré.',
  },
  {
    q: 'Les métrés sont-ils fiables ?',
    r: 'L’IA propose, vous validez : rien ne compte avant votre validation. Chaque quantité renvoie à la forme dessinée sur le plan, on voit d’où vient chaque chiffre.',
  },
  {
    q: 'Faut-il travailler dans ArchiCAD ?',
    r: 'Non. L’add-on ArchiCAD synchronise les zones et les éléments de la maquette, mais Metrly fonctionne aussi seul, à partir de vos plans.',
  },
  {
    q: 'Quelles normes Metrly suit-il ?',
    r: 'Les surfaces et volumes selon SIA 416, les phases selon SIA 102, et les exports par CFC, eCCC-Bât et positions CAN.',
  },
  {
    q: 'Où sont stockés nos plans ?',
    r: 'En Suisse. Vos plans et vos métrés restent ceux de votre bureau, et ne servent à rien d’autre qu’à vos projets.',
  },
  {
    q: 'Et Diagly, dans tout ça ?',
    r: 'Metrly est le cousin de Diagly : Diagly fait le diagnostic des bâtiments existants, Metrly le métré de vos projets, de l’avant-projet au chantier.',
  },
]

export function Questions() {
  return (
    <section id="questions" aria-labelledby="titre-questions" className="scroll-mt-24 bg-[#f5f7f6] py-20 sm:py-28">
      <Conteneur className="max-w-[860px]">
        <EnTeteCentre id="titre-questions" titre="Questions fréquentes" />
        <Apparition className="mt-10 sm:mt-12">
          <ul className="divide-y divide-black/[0.07] overflow-hidden rounded-[24px] border border-black/[0.06] bg-white">
            {QUESTIONS.map((x) => (
              <li key={x.q}>
                <details className="group">
                  <summary className={cn('flex min-h-14 cursor-pointer list-none items-center gap-4 px-5 py-4 text-[16.5px] font-medium text-encre sm:px-7 [&::-webkit-details-marker]:hidden', FOCUS)}>
                    <span className="flex-1">{typo(x.q)}</span>
                    <Plus className="h-5 w-5 shrink-0 text-vert transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="-mt-1 px-5 pb-5 text-pretty text-[15.5px] leading-[1.65] text-gris-texte sm:px-7">{typo(x.r)}</p>
                </details>
              </li>
            ))}
          </ul>
        </Apparition>
      </Conteneur>
    </section>
  )
}

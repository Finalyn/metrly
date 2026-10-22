import { Building2, DoorOpen, FileSpreadsheet, LayoutGrid, Ruler, Triangle } from 'lucide-react'
import { Apparition, Conteneur, EnTeteCentre, typo } from '@/ui'

/**
 * Ce que Metrly mesure, en six cartes : une par type de feuille ou de
 * résultat. Dessous, les normes que l'outil parle, pour dire tout de suite
 * qu'il est fait pour un bureau suisse.
 */

const CARTES = [
  { icone: LayoutGrid, titre: 'Plans d’étage', texte: 'Chaque pièce dessinée, avec sa surface et sa catégorie SIA 416, étage par étage.' },
  { icone: Building2, titre: 'Façades', texte: 'Surfaces brutes et nettes, ouvertures, embrasures : de quoi chiffrer l’isolation et le crépi.' },
  { icone: Ruler, titre: 'Coupes', texte: 'Hauteurs d’étage, volumes bâtis et surfaces de toiture, lus sur les coupes.' },
  { icone: DoorOpen, titre: 'Éléments', texte: 'Fenêtres, portes, sanitaires : comptés, numérotés et repérés sur le plan.' },
  { icone: Triangle, titre: 'Toitures', texte: 'Pans, surfaces développées, chéneaux et ferblanterie au mètre linéaire.' },
  { icone: FileSpreadsheet, titre: 'Exports', texte: 'Excel, CFC et eCCC-Bât, positions CAN : les quantités partent là où vous chiffrez.' },
]

const NORMES = ['SIA 416', 'SIA 102', 'CFC', 'eCCC-Bât', 'CAN', 'IFC', 'ArchiCAD']

export function Mesure() {
  return (
    <section id="mesure" aria-labelledby="titre-mesure" className="scroll-mt-24 bg-white pb-20 pt-10 sm:pb-28 sm:pt-14">
      <Conteneur>
        <EnTeteCentre
          id="titre-mesure"
          titre="Tout ce que vos plans contiennent, mesuré."
          sousTitre="Plans, coupes et façades : Metrly lit chaque feuille comme un métreur, et vous ne validez que ce qui est juste."
        />
        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {CARTES.map((c, i) => (
            <Apparition as="li" key={c.titre} delai={(i % 3) * 80} className="rounded-[24px] border border-black/[0.06] bg-[#f5f7f6] p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-vert shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
                <c.icone className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.02em] text-encre">{c.titre}</h3>
              <p className="mt-2 text-pretty text-[15px] leading-[1.6] text-gris-texte">{typo(c.texte)}</p>
            </Apparition>
          ))}
        </ul>

        <Apparition className="mt-12 flex flex-col items-center gap-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#8a938f]">Pensé pour les bureaux suisses</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {NORMES.map((n) => (
              <li key={n} className="rounded-full border border-vert/20 bg-vert-pale px-3.5 py-1.5 text-[13.5px] font-medium text-vert-nuit">{n}</li>
            ))}
          </ul>
        </Apparition>
      </Conteneur>
    </section>
  )
}

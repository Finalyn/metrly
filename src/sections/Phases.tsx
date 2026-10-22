import { useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'
import { Apparition, Coches, Conteneur, EnTeteCentre, FOCUS, MarqueIA, typo } from '@/ui'

/**
 * Les phases SIA 102, de l'avant-projet à la mise en service : une rangée
 * d'onglets groupés par étape, et pour la phase choisie ce que Metrly y
 * apporte, avec le document qu'il en tire. Les chiffres sont ceux de
 * l'immeuble d'exemple, cohérents d'une phase à l'autre.
 */

interface Phase {
  code: string
  nom: string
  aussi?: string
  texte: string
  coches: string[]
  livrable: { titre: string; precision?: string; lignes: [string, string, ('ok' | 'alerte')?][] }
}

const ETAPES: { nom: string; phases: Phase[] }[] = [
  {
    nom: 'Étude du projet',
    phases: [
      {
        code: '31',
        nom: 'Avant-projet',
        texte: 'Dès les premières esquisses, les surfaces et volumes SIA 416, et une estimation des coûts qui suit chaque variante.',
        coches: ['SP, SU et VB selon SIA 416', 'Estimation des coûts à ±15 %', 'Les variantes comparées côte à côte'],
        livrable: {
          titre: 'Estimation des coûts',
          precision: '±15 %',
          lignes: [['Surface de plancher SP', '1 030 m²'], ['Surface utile SU', '770 m²'], ['Volume bâti VB', '3 090 m³'], ['Coût du bâtiment, CFC 2', '3,24 mio CHF']],
        },
      },
      {
        code: '32',
        nom: 'Projet de l’ouvrage',
        texte: 'Les quantités détaillées du devis général, ouvrage par ouvrage, rangées par CFC et reliées à leur feuille.',
        coches: ['Devis général par CFC', 'Quantités par élément et par étage', 'Chaque chiffre relié à son plan'],
        livrable: {
          titre: 'Devis général, quantités',
          precision: '±10 %',
          lignes: [['211 Maçonnerie, murs', '1 246 m²'], ['221 Fenêtres', '54 pce'], ['226 Crépissage de façade', '836 m²'], ['281 Revêtements de sol', '805 m²']],
        },
      },
      {
        code: '33',
        nom: 'Demande d’autorisation',
        aussi: 'Mise à l’enquête',
        texte: 'Les surfaces et les indices que demande la commune, calculés sur les plans d’enquête, avec leur schéma de calcul.',
        coches: ['Surfaces de plancher déterminantes', 'Indices IUS et IOS contrôlés', 'Schémas de calcul prêts à joindre'],
        livrable: {
          titre: 'Calcul des indices',
          lignes: [['Surface de la parcelle', '1 200 m²'], ['Surfaces de plancher déterminantes', '960 m²'], ['IUS 0,80 pour 0,85 admis', 'conforme', 'ok'], ['IOS 0,18 pour 0,25 admis', 'conforme', 'ok']],
        },
      },
    ],
  },
  {
    nom: 'Appel d’offres',
    phases: [
      {
        code: '41',
        nom: 'Appel d’offres',
        texte: 'Un métré par corps de métier, prêt à reporter dans les positions CAN de vos soumissions, et les offres comparées sur les mêmes bases.',
        coches: ['Quantités par position CAN', 'Un métré par corps de métier', 'Les offres comparées sur les mêmes quantités'],
        livrable: {
          titre: 'Soumission crépissage',
          lignes: [['Crépi de fond, façades', '836 m²'], ['Embrasures de fenêtres', '304 ml'], ['Tablettes de fenêtres', '54 pce'], ['Échafaudage de façade', '1 050 m²']],
        },
      },
    ],
  },
  {
    nom: 'Réalisation',
    phases: [
      {
        code: '51',
        nom: 'Projet d’exécution',
        texte: 'À chaque nouvel indice de plan, Metrly montre ce qui a changé et met les quantités à jour, sans rien ressaisir.',
        coches: ['Les différences entre deux indices', 'Les quantités mises à jour, pas ressaisies', 'L’historique de chaque modification'],
        livrable: {
          titre: 'Indice C contre indice B',
          lignes: [['Fenêtres, façade sud', '+2 pce', 'alerte'], ['Séjour et cuisine B', '46,74 → 48,10 m²', 'alerte'], ['Cloison de la chambre A2', 'déplacée', 'alerte'], ['Quantités mises à jour', '14', 'ok']],
        },
      },
      {
        code: '52',
        nom: 'Exécution de l’ouvrage',
        texte: 'Les métrés de situation pour contrôler les factures des entreprises au fil du chantier, et le coût final toujours en vue.',
        coches: ['Métrés de situation', 'Contrôle des factures et des avenants', 'Le coût final suivi en continu'],
        livrable: {
          titre: 'Situation n° 3, maçonnerie',
          lignes: [['Murs exécutés', '812 sur 1 246 m²'], ['Avancement mesuré', '65 %'], ['Facturé par l’entreprise', '70 %'], ['Écart à vérifier', '5 %', 'alerte']],
        },
      },
      {
        code: '53',
        nom: 'Mise en service',
        texte: 'Le décompte final, les surfaces pour la gérance et un dossier de l’ouvrage où chaque quantité retrouve son plan.',
        coches: ['Le décompte final', 'Les surfaces pour la gérance', 'Le dossier de l’ouvrage complet'],
        livrable: {
          titre: 'Décompte final',
          lignes: [['Logements', '8'], ['Surface utile principale', '692 m²'], ['Écart au devis général', '−1,8 %', 'ok'], ['Dossier de l’ouvrage', 'prêt', 'ok']],
        },
      },
    ],
  },
]

const TOUTES = ETAPES.flatMap((e) => e.phases)

export function Phases() {
  const [choisie, setChoisie] = useState('31')
  const onglets = useRef<Record<string, HTMLButtonElement | null>>({})
  const phase = TOUTES.find((p) => p.code === choisie) ?? TOUTES[0]

  // Les flèches passent d'un onglet à l'autre, dans les deux sens : la liste est en ligne sur téléphone, en colonne sur ordinateur.
  const clavier = (e: KeyboardEvent) => {
    const i = TOUTES.findIndex((p) => p.code === choisie)
    const j = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? TOUTES.length - 1 : -2
    if (j === -2) return
    e.preventDefault()
    const p = TOUTES[(j + TOUTES.length) % TOUTES.length]
    setChoisie(p.code)
    onglets.current[p.code]?.focus()
  }

  return (
    <section id="phases" aria-labelledby="titre-phases" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <Conteneur>
        <EnTeteCentre
          id="titre-phases"
          titre="Un métré pour chaque phase SIA."
          sousTitre="De l’avant-projet au décompte final, Metrly garde le même projet et lui ajoute, à chaque phase, ce qu’elle demande."
        />

        {/* Sur téléphone, les phases défilent en ligne ; sur ordinateur, elles forment une colonne à gauche du détail. */}
        <Apparition className="mt-12 grid gap-6 sm:mt-14 lg:grid-cols-[250px_1fr] lg:gap-8">
          <div role="tablist" aria-label="Les phases SIA 102" onKeyDown={clavier} className="-mx-4 flex gap-6 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
            {ETAPES.map((etape) => (
              <div key={etape.nom} className="shrink-0">
                <p aria-hidden="true" className="px-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#8a938f]">{typo(etape.nom)}</p>
                <div className="mt-2 flex gap-1.5 lg:flex-col">
                  {etape.phases.map((p) => {
                    const actif = p.code === choisie
                    return (
                      <button
                        key={p.code}
                        ref={(el) => { onglets.current[p.code] = el }}
                        type="button"
                        role="tab"
                        id={`onglet-${p.code}`}
                        aria-selected={actif}
                        aria-controls="panneau-phase"
                        tabIndex={actif ? 0 : -1}
                        onClick={() => setChoisie(p.code)}
                        className={cn(
                          'flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[14px] font-medium transition-colors lg:w-full lg:rounded-xl lg:text-left',
                          actif ? 'border-vert bg-vert text-white' : 'border-black/[0.1] bg-white text-[#3f4a45] hover:border-vert/40 hover:bg-vert-pale',
                          FOCUS,
                        )}
                      >
                        <span className={cn('tabular-nums', actif ? 'text-white/75' : 'text-vert')}>{p.code}</span>{p.nom}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div
            id="panneau-phase"
            role="tabpanel"
            aria-labelledby={`onglet-${phase.code}`}
            className="grid gap-8 rounded-[28px] border border-black/[0.06] bg-[#f5f7f6] p-6 sm:p-10 xl:grid-cols-2 xl:gap-10"
          >
            <div key={phase.code} className="dp-anim">
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-vert">Phase {phase.code}{phase.aussi ? ` · ${phase.aussi}` : ''}</p>
              <h3 className="mt-2 text-balance text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.035em] text-encre">{typo(phase.nom)}</h3>
              <p className="mt-4 max-w-[30rem] text-pretty text-[16px] leading-[1.6] text-gris-texte">{typo(phase.texte)}</p>
              <Coches items={phase.coches} />
            </div>
            <Livrable key={`l${phase.code}`} phase={phase} />
          </div>
        </Apparition>
      </Conteneur>
    </section>
  )
}

/** Le document que Metrly sort pour la phase : un petit tableau, comme dans l'application. */
function Livrable({ phase }: { phase: Phase }) {
  const { titre, precision, lignes } = phase.livrable
  return (
    <div className="dp-anim dp-d2 self-center overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03),0_24px_50px_-30px_rgba(15,23,42,0.35)]">
      <div className="flex items-center gap-2 border-b border-black/[0.06] px-5 py-3.5">
        <MarqueIA className="h-4 w-4" />
        <p className="text-[14px] font-semibold text-[#111827]">{typo(titre)}</p>
        {precision && <span className="ml-auto rounded-full bg-vert-clair px-2.5 py-0.5 text-[12.5px] font-semibold text-vert-nuit">{precision}</span>}
      </div>
      <ul className="divide-y divide-black/[0.05] px-5">
        {lignes.map(([libelle, valeur, etat]) => (
          <li key={libelle} className="flex items-center justify-between gap-4 py-3 text-[14.5px]">
            <span className="text-gris-texte">{typo(libelle)}</span>
            <span
              className={cn(
                'shrink-0 font-semibold tabular-nums',
                etat === 'ok' && 'rounded-full bg-[#e8f7ee] px-2.5 py-0.5 text-[13px] text-[#15803d]',
                etat === 'alerte' && 'rounded-full bg-[#fff4e0] px-2.5 py-0.5 text-[13px] text-[#a15c00]',
                !etat && 'text-[#111827]',
              )}
            >
              {valeur}
            </span>
          </li>
        ))}
      </ul>
      <p className="border-t border-black/[0.06] bg-[#fafbfa] px-5 py-3 text-[12.5px] text-[#8a938f]">Résidence Les Tilleuls · chaque ligne renvoie à sa feuille</p>
    </div>
  )
}

import { Check, ChevronDown, Download, Layers, Plus, Search, Table2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PlanEtage } from './Plan'
import { NORD, PORTES_CLOISON, SUD, VUE, Y } from './geometrie'
import { FEUILLES, PIECES, SIA_ETAGE, nombreFr, surface, type CategorieSia, type Feuille } from './donnees'

/**
 * L'application Metrly, dessinée en code pour le héros : les feuilles du
 * projet à gauche, l'étage type lu par l'IA au centre, ses quantités SIA 416
 * à droite. Tout est mesuré en largeur de conteneur (cqw) : la fenêtre se
 * réduit comme une capture d'écran, sans que rien ne se réorganise.
 */

export const COULEUR_SIA: Record<CategorieSia, { trait: string; texte: string; nom: string }> = {
  SUP: { trait: '#0a9b58', texte: '#06603a', nom: 'Surface utile principale' },
  SUS: { trait: '#2563eb', texte: '#1e3a8a', nom: 'Surface utile secondaire' },
  SD: { trait: '#f59e0b', texte: '#92400e', nom: 'Surface de dégagement' },
}

const NB_FENETRES = SUD.length + NORD.length + 2
const NB_PORTES_INT = PORTES_CLOISON.length * 2

export function Application() {
  return (
    <div className="@container">
      <div className="flex aspect-[16/10] flex-col bg-[#f6f7f6] text-[1.05cqw] leading-[1.35] text-[#1f2a25]">
        <BarreDuHaut />
        <div className="grid min-h-0 flex-1 grid-cols-[19%_1fr_27%]">
          <Feuilles />
          <Plan />
          <Quantites />
        </div>
      </div>
    </div>
  )
}

function BarreDuHaut() {
  return (
    <div className="flex h-[4.6cqw] shrink-0 items-center gap-[1.4cqw] border-b border-black/[0.06] bg-white px-[1.6cqw]">
      <span className="flex items-center gap-[0.6cqw] font-semibold tracking-[-0.03em] text-[#111]">
        <img src="/metrly-mark.svg" alt="" className="h-[2cqw] w-auto" />Metrly
      </span>
      <span className="text-[#9aa3a0]">/</span>
      <span className="font-medium">Résidence Les Tilleuls</span>
      <span className="text-[#9aa3a0]">/</span>
      <span className="text-[#5f6b66]">Métrés</span>
      <span className="ml-[1cqw] inline-flex items-center gap-[0.5cqw] rounded-full border border-vert/25 bg-vert-clair px-[0.9cqw] py-[0.25cqw] font-medium text-vert-nuit">
        <span className="h-[0.6cqw] w-[0.6cqw] rounded-full bg-vert" />32 · Projet de l’ouvrage<ChevronDown className="h-[1cqw] w-[1cqw]" />
      </span>
      <span className="ml-auto flex items-center gap-[0.5cqw] rounded-[0.6cqw] bg-[#f3f4f3] px-[0.8cqw] py-[0.4cqw] text-[#8a938f]">
        <Search className="h-[1.1cqw] w-[1.1cqw]" />Rechercher
      </span>
      <span className="inline-flex items-center gap-[0.5cqw] rounded-[0.6cqw] border border-black/[0.08] px-[0.8cqw] py-[0.4cqw] font-medium">
        <Download className="h-[1.1cqw] w-[1.1cqw]" />Exporter
      </span>
      <span className="flex h-[2.4cqw] w-[2.4cqw] items-center justify-center rounded-full bg-vert-nuit text-[0.85cqw] font-semibold text-white">CR</span>
    </div>
  )
}

function Feuilles() {
  return (
    <div className="flex min-h-0 flex-col border-r border-black/[0.06] bg-white px-[1cqw] py-[1.2cqw]">
      <p className="flex items-center justify-between px-[0.4cqw] text-[0.9cqw] font-semibold uppercase tracking-[0.08em] text-[#8a938f]">
        Feuilles<span className="font-medium normal-case tracking-normal">6</span>
      </p>
      <ul className="mt-[0.8cqw] space-y-[0.3cqw]">
        {FEUILLES.map((f) => <LigneFeuille key={f.numero} f={f} active={f.numero === 'A-101'} />)}
      </ul>
      <span className="mt-auto flex items-center justify-center gap-[0.5cqw] rounded-[0.7cqw] border border-dashed border-black/[0.15] py-[0.7cqw] text-[#5f6b66]">
        <Plus className="h-[1.1cqw] w-[1.1cqw]" />Ajouter des plans
      </span>
    </div>
  )
}

function LigneFeuille({ f, active }: { f: Feuille; active: boolean }) {
  return (
    <li className={cn('flex items-center gap-[0.7cqw] rounded-[0.7cqw] px-[0.6cqw] py-[0.55cqw]', active && 'bg-vert-clair ring-1 ring-inset ring-vert/25')}>
      <span className="flex h-[2.6cqw] w-[2.2cqw] shrink-0 items-center justify-center rounded-[0.35cqw] border border-black/[0.08] bg-[#fafafa] text-[0.7cqw] font-semibold text-[#8a938f]">
        {f.vue === 'plan' ? 'P' : f.vue === 'facade' ? 'F' : 'C'}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-[#111]">{f.numero} · {f.titre}</span>
        <span className="block truncate text-[0.85cqw] text-[#8a938f]">{f.detail}</span>
      </span>
      {f.echelle === 'verifiee' && <Check className="h-[1.1cqw] w-[1.1cqw] shrink-0 text-vert" strokeWidth={3} />}
      {f.echelle === 'posee' && <span className="h-[0.7cqw] w-[0.7cqw] shrink-0 rounded-full bg-[#c4cac7]" />}
      {f.echelle === 'a_verifier' && <span className="h-[0.7cqw] w-[0.7cqw] shrink-0 rounded-full bg-[#f59e0b]" />}
    </li>
  )
}

function Plan() {
  return (
    <div className="flex min-h-0 flex-col px-[1.4cqw] py-[1.2cqw]">
      <div className="flex items-center gap-[0.8cqw]">
        <span className="inline-flex rounded-[0.7cqw] bg-white p-[0.25cqw] shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
          <span className="inline-flex items-center gap-[0.4cqw] rounded-[0.5cqw] bg-vert px-[0.8cqw] py-[0.3cqw] font-medium text-white"><Layers className="h-[1cqw] w-[1cqw]" />Plan</span>
          <span className="inline-flex items-center gap-[0.4cqw] px-[0.8cqw] py-[0.3cqw] text-[#5f6b66]"><Table2 className="h-[1cqw] w-[1cqw]" />Tableau</span>
        </span>
        <span className="font-semibold text-[#111]">A-101 · Étage type</span>
        <span className="ml-auto inline-flex items-center gap-[0.4cqw] rounded-full bg-[#e8f7ee] px-[0.8cqw] py-[0.25cqw] font-medium text-[#15803d]">
          <Check className="h-[1cqw] w-[1cqw]" strokeWidth={3} />Échelle 1:100 vérifiée
        </span>
      </div>

      <div className="relative mt-[1cqw] flex min-h-0 flex-1 items-center rounded-[1cqw] bg-white px-[1.2cqw] shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_1.2cqw_2.4cqw_-1.6cqw_rgba(15,23,42,0.25)]">
        <div className="relative w-full">
          <PlanEtage retrait />
          <CalquePieces />
        </div>
        <span className="absolute bottom-[0.9cqw] left-[1.2cqw] flex items-center gap-[1cqw] text-[0.85cqw] text-[#5f6b66]">
          {(Object.keys(COULEUR_SIA) as CategorieSia[]).map((c) => (
            <span key={c} className="inline-flex items-center gap-[0.35cqw]">
              <span className="h-[0.8cqw] w-[0.8cqw] rounded-[0.2cqw]" style={{ backgroundColor: COULEUR_SIA[c].trait }} />{c}
            </span>
          ))}
        </span>
        <span className="absolute bottom-[0.9cqw] right-[1.2cqw] inline-flex items-center gap-[0.4cqw] text-[0.85cqw] text-[#5f6b66]">
          <img src="/metrly-mark.svg" alt="" className="h-[1.1cqw] w-auto" />9 pièces lues par l’IA
        </span>
      </div>
    </div>
  )
}

/** Les pièces de l'étage, colorées par catégorie SIA 416, avec leur surface. */
export function CalquePieces({ numeros }: { numeros?: boolean }) {
  return (
    <svg viewBox={VUE} className="absolute inset-0 h-full w-full" aria-hidden="true" fontFamily="Inter Variable, Inter, system-ui, sans-serif">
      {PIECES.map((p) => {
        const [x1, y1, x2, y2] = p.r
        const c = COULEUR_SIA[p.sia]
        return (
          <g key={p.numero}>
            <rect x={x1} y={Y(y2)} width={x2 - x1} height={y2 - y1} fill={c.trait} fillOpacity={0.16} stroke={c.trait} strokeWidth={0.06} />
            <text
              x={(x1 + x2) / 2} y={Y((y1 + y2) / 2) + 0.14}
              fontSize={x2 - x1 < 2.2 ? 0.36 : 0.5} fontWeight={700} fill={c.texte} textAnchor="middle"
              stroke="#fff" strokeWidth={0.12} paintOrder="stroke"
            >
              {numeros ? `${p.numero} · ` : ''}{nombreFr(surface(p))} m²
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function Quantites() {
  const lignes: { code: string; nom: string; valeur: number; couleur?: string }[] = [
    { code: 'SP', nom: 'Surface de plancher', valeur: SIA_ETAGE.SP },
    { code: 'SN', nom: 'Surface nette', valeur: SIA_ETAGE.SN },
    { code: 'SUP', nom: 'Utile principale', valeur: SIA_ETAGE.SUP, couleur: COULEUR_SIA.SUP.trait },
    { code: 'SUS', nom: 'Utile secondaire', valeur: SIA_ETAGE.SUS, couleur: COULEUR_SIA.SUS.trait },
    { code: 'SD', nom: 'Dégagement', valeur: SIA_ETAGE.SD, couleur: COULEUR_SIA.SD.trait },
  ]
  const elements: [string, number][] = [['Fenêtres', NB_FENETRES], ['Portes palières', 2], ['Portes intérieures', NB_PORTES_INT]]
  return (
    <div className="flex min-h-0 flex-col border-l border-black/[0.06] bg-white px-[1.4cqw] py-[1.2cqw]">
      <p className="font-semibold text-[#111]">Quantités <span className="font-normal text-[#8a938f]">· SIA 416</span></p>
      <p className="text-[0.85cqw] text-[#8a938f]">Étage type, par étage</p>
      <ul className="mt-[1cqw] divide-y divide-black/[0.05]">
        {lignes.map((l) => (
          <li key={l.code} className="flex items-center gap-[0.6cqw] py-[0.55cqw]">
            <span className="w-[2.6cqw] shrink-0 font-semibold" style={{ color: l.couleur ?? '#111' }}>{l.code}</span>
            <span className="min-w-0 flex-1 truncate text-[#5f6b66]">{l.nom}</span>
            <span className="font-semibold tabular-nums text-[#111]">{nombreFr(l.valeur)} m²</span>
          </li>
        ))}
      </ul>
      <p className="mt-[1cqw] text-[0.9cqw] font-semibold uppercase tracking-[0.08em] text-[#8a938f]">Éléments</p>
      <ul className="mt-[0.4cqw]">
        {elements.map(([nom, n]) => (
          <li key={nom} className="flex items-center justify-between py-[0.4cqw]">
            <span className="text-[#5f6b66]">{nom}</span>
            <span className="font-semibold tabular-nums text-[#111]">{n} pce</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto rounded-[0.8cqw] bg-vert-clair px-[1cqw] py-[0.8cqw] text-vert-nuit">
        <p className="text-[0.85cqw]">× 3 étages identiques</p>
        <p className="font-semibold tabular-nums">SP {nombreFr(SIA_ETAGE.SP * 3)} m²</p>
      </div>
      <span className="mt-[0.8cqw] flex items-center justify-center gap-[0.5cqw] rounded-[0.7cqw] bg-vert py-[0.7cqw] font-medium text-white">
        Envoyer vers ArchiCAD
      </span>
    </div>
  )
}

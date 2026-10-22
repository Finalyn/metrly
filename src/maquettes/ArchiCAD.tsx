import { AppWindow, DoorOpen, Layers, MousePointer2, RefreshCw, Ruler, Square, SquareDashed } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PlanEtage } from './Plan'
import { CalquePieces, COULEUR_SIA } from './Application'
import { PIECES, nombreFr, surface } from './donnees'

/**
 * Metrly dans ArchiCAD, dessiné en code : une fenêtre de logiciel de
 * modélisation, sa boîte à outils, le plan de l'étage type avec ses zones, et
 * la palette Metrly posée par-dessus, qui liste les zones synchronisées.
 * Rien ici ne reprend le logo ni l'interface exacte de l'éditeur : c'est une
 * évocation, pas une capture.
 */
export function FenetreArchiCAD() {
  return (
    <div className="@container">
      <div className="flex aspect-[16/10.5] flex-col overflow-hidden rounded-[1.4cqw] bg-[#e7e8e8] text-[1.05cqw] leading-[1.35] text-[#1f2a25] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_4cqw_8cqw_-3cqw_rgba(0,0,0,0.6)]">
        {/* La barre de titre. */}
        <div className="flex h-[3.4cqw] shrink-0 items-center gap-[0.7cqw] border-b border-black/[0.08] bg-[#f3f3f3] px-[1.4cqw]">
          <span className="h-[1cqw] w-[1cqw] rounded-full bg-[#ff5f57]" />
          <span className="h-[1cqw] w-[1cqw] rounded-full bg-[#febc2e]" />
          <span className="h-[1cqw] w-[1cqw] rounded-full bg-[#28c840]" />
          <span className="mx-auto text-[#5f6b66]">Résidence Les Tilleuls.pln · 1. Étage type</span>
        </div>

        <div className="relative flex min-h-0 flex-1">
          {/* La boîte à outils. */}
          <div className="flex w-[4.2cqw] shrink-0 flex-col items-center gap-[1.1cqw] border-r border-black/[0.08] bg-[#efefef] py-[1.2cqw] text-[#4b5563]">
            {[MousePointer2, Square, DoorOpen, AppWindow, SquareDashed, Layers, Ruler].map((Icone, i) => (
              <span key={i} className={cn('flex h-[2.6cqw] w-[2.6cqw] items-center justify-center rounded-[0.5cqw]', i === 4 && 'bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)]')}>
                <Icone className="h-[1.4cqw] w-[1.4cqw]" />
              </span>
            ))}
          </div>

          {/* Le plan, avec ses zones. */}
          <div className="flex min-w-0 flex-1 items-center bg-white pl-[1.6cqw]">
            <div className="relative w-[60%]">
              <PlanEtage />
              <CalquePieces numeros />
            </div>
          </div>

          {/* La palette Metrly. */}
          <div className="absolute bottom-[2cqw] right-[1.6cqw] top-[1.6cqw] flex w-[33%] flex-col overflow-hidden rounded-[1cqw] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1.6cqw_3.2cqw_-1.2cqw_rgba(15,23,42,0.35)]">
            <div className="flex items-center gap-[0.6cqw] bg-vert-nuit px-[1.2cqw] py-[0.8cqw] text-white">
              <img src="/metrly-mark-clair.svg" alt="" className="h-[1.6cqw] w-auto" />
              <span className="font-semibold tracking-[-0.02em]">Metrly</span>
              <span className="ml-auto inline-flex items-center gap-[0.4cqw] text-[0.85cqw] text-white/70">
                <span className="h-[0.6cqw] w-[0.6cqw] rounded-full bg-[#5fd39a]" />À jour
              </span>
            </div>
            <div className="flex gap-[0.3cqw] border-b border-black/[0.06] px-[1cqw] pt-[0.7cqw]">
              <span className="border-b-[0.2cqw] border-vert px-[0.6cqw] pb-[0.5cqw] font-semibold text-vert-nuit">Zones · 9</span>
              <span className="px-[0.6cqw] pb-[0.5cqw] text-[#8a938f]">Éléments · 20</span>
            </div>
            <ul className="min-h-0 flex-1 divide-y divide-black/[0.05] overflow-hidden px-[1cqw]">
              {PIECES.map((p) => (
                <li key={p.numero} className="flex items-center gap-[0.6cqw] py-[0.75cqw]">
                  <span className="w-[1.4cqw] shrink-0 text-[#8a938f] tabular-nums">{p.numero}</span>
                  <span className="min-w-0 flex-1 truncate">{p.nom}</span>
                  <span className="shrink-0 rounded-[0.3cqw] px-[0.4cqw] text-[0.8cqw] font-semibold" style={{ color: COULEUR_SIA[p.sia].texte, backgroundColor: `${COULEUR_SIA[p.sia].trait}1f` }}>{p.sia}</span>
                  <span className="w-[5.6cqw] shrink-0 text-right font-medium tabular-nums">{nombreFr(surface(p))} m²</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-black/[0.06] px-[1cqw] py-[0.9cqw]">
              <p className="text-[0.85cqw] text-[#8a938f]">Synchronisé à l’enregistrement, il y a 2 min</p>
              <span className="mt-[0.6cqw] flex items-center justify-center gap-[0.5cqw] rounded-[0.6cqw] bg-vert py-[0.6cqw] font-medium text-white">
                <RefreshCw className="h-[1cqw] w-[1cqw]" />Synchroniser les quantités
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { MarqueIA } from '@/ui'
import { nombreFr } from './donnees'
import { SUD } from './geometrie'

/**
 * La façade sud de l'immeuble d'exemple, lue par l'IA : le nu de façade en
 * vert, les ouvertures en ambre une à une, puis le panneau qui en déduit la
 * surface nette et les embrasures. Les chiffres se recalculent depuis le
 * dessin : 20 m de large, un rez de 3,10 m, trois étages de 2,90 m et
 * l'acrotère.
 */

const LARGEUR = 20
const NIVEAUX = [0, 3.1, 6.0, 8.9]
const HAUTEUR = 12.4
const ALLEGE = 0.9
const FENETRE_H = 1.5
const PORTE = { x1: 9.4, x2: 10.6, h: 2.3 }
const H = (y: number) => HAUTEUR - y

// Quatre fenêtres par niveau, et celles de la cage d'escalier, à mi-étage, au-dessus de l'entrée.
const FENETRES = [
  ...NIVEAUX.flatMap((base) => SUD.map(([a, b]) => ({ x1: a, x2: b, y1: base + ALLEGE, y2: base + ALLEGE + FENETRE_H }))),
  ...NIVEAUX.slice(1).map((base) => ({ x1: 9.4, x2: 10.6, y1: base - 0.6, y2: base + 0.6 })),
]
const OUVERTURES = [...FENETRES, { x1: PORTE.x1, x2: PORTE.x2, y1: 0, y2: PORTE.h }]

const aire = (o: { x1: number; x2: number; y1: number; y2: number }) => (o.x2 - o.x1) * (o.y2 - o.y1)
const BRUTE = LARGEUR * HAUTEUR
const OUV = Math.round(OUVERTURES.reduce((s, o) => s + aire(o), 0) * 100) / 100
const NETTE = Math.round((BRUTE - OUV) * 100) / 100
// Les embrasures : le tour des fenêtres, et la porte sans son seuil.
const EMBRASURES = FENETRES.reduce((s, o) => s + 2 * ((o.x2 - o.x1) + (o.y2 - o.y1)), 0) + 2 * PORTE.h + (PORTE.x2 - PORTE.x1)

const VERT = '#0a9b58'
const AMBRE = '#f59e0b'

function mouvementReduit() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Facade() {
  const [vu, setVu] = useState(() => mouvementReduit())
  const zone = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = zone.current
    if (!el || vu || typeof IntersectionObserver === 'undefined') { setVu(true); return }
    const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); setVu(true) } }, { rootMargin: '0px 0px -25% 0px' })
    o.observe(el)
    return () => o.disconnect()
  }, [vu])

  return (
    <figure
      ref={zone}
      aria-label={`La façade sud lue par l’IA : le nu de façade, les ${OUVERTURES.length} ouvertures repérées, puis la surface nette et les embrasures.`}
      className="@container m-0 overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03),0_24px_60px_-28px_rgba(15,23,42,0.35)]"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-black/[0.06] px-4 py-3 sm:px-5">
        <p className="text-[14px] font-semibold text-[#111827]">A-200 · Façade sud <span className="font-normal text-[#6b7280]">(élévation)</span></p>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] text-[#6b7280]">
          <MarqueIA className="h-3.5 w-3.5" />{vu ? `${OUVERTURES.length} ouvertures repérées` : 'En attente'}
        </span>
      </div>

      <div aria-hidden="true" className="bg-[#fbfbfc] px-3 py-4 sm:px-6">
        <svg viewBox="-1.6 -0.8 23.2 14.6" className="block h-auto w-full" fontFamily="Inter Variable, Inter, system-ui, sans-serif">
          {/* Le sol et le nu de façade. */}
          <line x1={-1.2} y1={H(0)} x2={21.2} y2={H(0)} stroke="#9ca3af" strokeWidth={0.06} />
          <rect x={0} y={0} width={LARGEUR} height={HAUTEUR} fill={VERT} fillOpacity={vu ? 0.13 : 0} stroke="#1f2937" strokeWidth={0.08} className="transition-[fill-opacity] duration-700" />
          <rect x={-0.15} y={-0.15} width={LARGEUR + 0.3} height={0.35} fill="#8e9097" />
          {NIVEAUX.slice(1).map((n) => <line key={n} x1={0} y1={H(n)} x2={LARGEUR} y2={H(n)} stroke="#c3c5ca" strokeWidth={0.04} strokeDasharray="0.3 0.2" />)}

          {/* Les ouvertures, une à une. */}
          {OUVERTURES.map((o, i) => (
            <rect
              key={`${o.x1}-${o.y1}`}
              x={o.x1} y={H(o.y2)} width={o.x2 - o.x1} height={o.y2 - o.y1}
              fill={vu ? AMBRE : '#ffffff'} fillOpacity={vu ? 0.55 : 1} stroke={vu ? AMBRE : '#1f2937'} strokeWidth={0.06}
              style={{ transitionDelay: vu ? `${300 + i * 70}ms` : '0ms' }}
              className="transition-[fill,fill-opacity,stroke] duration-300"
            />
          ))}

          {/* Les cotes. */}
          <g stroke="#6b7280" strokeWidth={0.04}>
            <line x1={0} y1={H(-0.7)} x2={LARGEUR} y2={H(-0.7)} />
            <line x1={0} y1={H(-0.5)} x2={0} y2={H(-0.9)} />
            <line x1={LARGEUR} y1={H(-0.5)} x2={LARGEUR} y2={H(-0.9)} />
            <line x1={-0.9} y1={H(0)} x2={-0.9} y2={H(HAUTEUR)} />
            <line x1={-0.7} y1={H(0)} x2={-1.1} y2={H(0)} />
            <line x1={-0.7} y1={H(HAUTEUR)} x2={-1.1} y2={H(HAUTEUR)} />
          </g>
          <text x={LARGEUR / 2} y={H(-0.55)} fontSize={0.42} fill="#4b5563" textAnchor="middle">20,00</text>
          <text x={-1.05} y={H(HAUTEUR / 2)} fontSize={0.42} fill="#4b5563" textAnchor="middle" transform={`rotate(-90 -1.05 ${H(HAUTEUR / 2)})`}>12,40</text>
        </svg>
      </div>

      <div className="border-t border-black/[0.06] px-4 py-4 sm:px-5">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 @md:grid-cols-4">
          <Ligne couleur="#9ca3af" libelle="Surface brute" valeur={BRUTE} unite="m²" actif={vu} />
          <Ligne couleur={AMBRE} libelle={`${OUVERTURES.length} ouvertures`} valeur={OUV} unite="m²" actif={vu} />
          <Ligne couleur={VERT} libelle="Surface nette" valeur={NETTE} unite="m²" actif={vu} />
          <Ligne couleur="#2563eb" libelle="Embrasures" valeur={EMBRASURES} unite="ml" actif={vu} />
        </ul>
      </div>
    </figure>
  )
}

function Ligne({ couleur, libelle, valeur, unite, actif }: { couleur: string; libelle: string; valeur: number; unite: string; actif: boolean }) {
  const v = useCompteur(valeur, actif)
  return (
    <li className={cn('transition-opacity duration-500', actif ? 'opacity-100' : 'opacity-40')}>
      <span className="flex items-center gap-2 text-[13px] text-[#6b7280]">
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: couleur }} />{libelle}
      </span>
      <span className="mt-0.5 block whitespace-nowrap text-[18px] font-semibold tabular-nums tracking-[-0.01em] text-[#111827]">{nombreFr(v)} {unite}</span>
    </li>
  )
}

/** Un compteur qui monte en 1,2 s après l'arrivée des ouvertures. */
function useCompteur(cible: number, actif: boolean) {
  const [v, setV] = useState(0)
  const reduit = mouvementReduit()
  useEffect(() => {
    if (!actif || reduit) return
    let image = 0
    const depart = performance.now() + 900
    const pas = (t: number) => {
      const k = Math.max(0, Math.min(1, (t - depart) / 1200))
      setV(cible * (1 - Math.pow(1 - k, 3)))
      if (k < 1) image = requestAnimationFrame(pas)
    }
    image = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(image)
  }, [cible, actif, reduit])
  if (!actif) return 0
  return reduit ? cible : v
}

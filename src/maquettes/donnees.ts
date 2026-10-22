/**
 * Les données d'exemple des maquettes : l'immeuble « Les Tilleuls », ses
 * feuilles et les pièces de son étage type. Elles sont inventées et cohérentes
 * entre elles : une surface du plan se retrouve dans le panneau des quantités.
 */

export type CategorieSia = 'SUP' | 'SUS' | 'SD'

export interface Piece {
  numero: number
  nom: string
  /** x1, y1, x2, y2 en mètres, au nu intérieur. */
  r: [number, number, number, number]
  sia: CategorieSia
}

/** Les pièces de l'étage, numérotées comme au tableau de la présentation. */
export const PIECES: Piece[] = [
  { numero: 1, nom: 'Séjour et cuisine A', r: [0.3, 0.3, 8.5, 6.0], sia: 'SUP' },
  { numero: 2, nom: 'Chambre A1', r: [0.3, 6.12, 3.5, 10.7], sia: 'SUP' },
  { numero: 3, nom: 'Bain A', r: [3.62, 6.12, 5.5, 10.7], sia: 'SUS' },
  { numero: 4, nom: 'Chambre A2', r: [5.62, 6.12, 8.5, 10.7], sia: 'SUP' },
  { numero: 5, nom: 'Palier et escalier', r: [8.75, 0.3, 11.25, 10.7], sia: 'SD' },
  { numero: 6, nom: 'Séjour et cuisine B', r: [11.5, 0.3, 19.7, 6.0], sia: 'SUP' },
  { numero: 7, nom: 'Chambre B1', r: [11.5, 6.12, 14.38, 10.7], sia: 'SUP' },
  { numero: 8, nom: 'Bain B', r: [14.5, 6.12, 16.38, 10.7], sia: 'SUS' },
  { numero: 9, nom: 'Chambre B2', r: [16.5, 6.12, 19.7, 10.7], sia: 'SUP' },
]

/** La surface d'une pièce, en m², au centième. */
export const surface = (p: Piece) => Math.round((p.r[2] - p.r[0]) * (p.r[3] - p.r[1]) * 100) / 100

/** Un nombre au format suisse romand : 1 234,56. */
export const nombreFr = (v: number, decimales = 2) =>
  v.toLocaleString('fr-CH', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })

export type Vue = 'plan' | 'facade' | 'coupe'
export type Echelle = 'verifiee' | 'posee' | 'a_verifier'

export interface Feuille {
  numero: string
  titre: string
  detail: string
  vue: Vue
  echelle: Echelle
  aValider?: number
}

/** Le jeu d'exemple : six feuilles d'un petit immeuble, l'étage type au 1:100. */
export const FEUILLES: Feuille[] = [
  { numero: 'A-100', titre: 'Plan du rez', detail: 'Plan d’étage', vue: 'plan', echelle: 'verifiee' },
  { numero: 'A-101', titre: 'Étage type', detail: '1er au 3e · × 3', vue: 'plan', echelle: 'verifiee', aValider: 3 },
  { numero: 'A-102', titre: 'Attique', detail: 'Plan d’étage', vue: 'plan', echelle: 'verifiee' },
  { numero: 'A-200', titre: 'Façade sud', detail: 'Élévation', vue: 'facade', echelle: 'verifiee' },
  { numero: 'A-201', titre: 'Façade nord', detail: 'Élévation', vue: 'facade', echelle: 'posee' },
  { numero: 'A-300', titre: 'Coupe A-A', detail: 'Coupe', vue: 'coupe', echelle: 'a_verifier' },
]

/** La somme des surfaces d'une catégorie SIA 416, au centième. */
export const sommeSia = (c?: CategorieSia) =>
  Math.round(PIECES.filter((p) => !c || p.sia === c).reduce((s, p) => s + surface(p), 0) * 100) / 100

/** Les surfaces SIA 416 de l'étage type : SP au nu extérieur (20 × 11 m), SN et ses parts. */
export const SIA_ETAGE = {
  SP: 220,
  SN: sommeSia(),
  SUP: sommeSia('SUP'),
  SUS: sommeSia('SUS'),
  SD: sommeSia('SD'),
}

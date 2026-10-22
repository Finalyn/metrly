import { Entete } from './Entete'
import { Hero } from './Hero'
import { AnalysePlan } from './maquettes/AnalysePlan'
import { Facade } from './maquettes/Facade'
import { ArchiCADSection } from './sections/ArchiCADSection'
import { Demo } from './sections/Demo'
import { Fin } from './sections/Fin'
import { Mesure } from './sections/Mesure'
import { Phases } from './sections/Phases'
import { Questions } from './sections/Questions'
import { SectionSimple } from './sections/Simple'

/**
 * La page de présentation de Metrly, d'un seul tenant : ce que fait l'outil,
 * puis le plan, la façade, les phases SIA, ArchiCAD, les questions et la démo.
 * Les écrans sont dessinés en code sur un immeuble d'exemple (Résidence Les
 * Tilleuls) : aucune capture, aucune donnée de client.
 */
export function Page() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#1d1d1f]">
      <Entete />
      <main id="contenu">
        <Hero />
        <Mesure />
        <SectionSimple
          id="metres"
          produit="Métrés par l’IA"
          fond="gris"
          titre="Vos plans, mesurés pour vous."
          texte="Déposez les plans du projet : l’IA lit chaque feuille comme un métreur, vérifie l’échelle sur une cote, dessine les pièces et compte les éléments."
          coches={['L’échelle vérifiée sur une cote', 'Les surfaces classées selon SIA 416', 'Rien ne compte avant votre validation']}
          visuel={<AnalysePlan />}
        />
        <SectionSimple
          id="facades"
          produit="Façades et coupes"
          inverse
          titre="La façade, au mètre carré près."
          texte="Sur les élévations, Metrly repère chaque ouverture et en déduit la surface nette, les embrasures et l’échafaudage. Les coupes donnent les hauteurs et les volumes."
          coches={['Surfaces brutes et nettes', 'Ouvertures comptées et repérées', 'Volumes SIA 416 tirés des coupes']}
          visuel={<Facade />}
        />
        <Phases />
        <ArchiCADSection />
        <Questions />
        <Demo />
      </main>
      <Fin />
    </div>
  )
}

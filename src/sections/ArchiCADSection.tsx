import { Apparition, Coches, Conteneur, LienFleche, Surtitre, typo } from '@/ui'
import { Quadrillage } from '@/Hero'
import { FenetreArchiCAD } from '@/maquettes/ArchiCAD'

/**
 * Metrly dans ArchiCAD, sur fond vert nuit : la section qui change de ton,
 * parce que c'est là que l'outil rejoint le quotidien du bureau.
 */
export function ArchiCADSection() {
  return (
    <section id="archicad" aria-labelledby="titre-archicad" className="relative scroll-mt-24 overflow-hidden bg-vert-nuit py-20 sm:py-28">
      <Quadrillage sombre />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(10,155,88,0.35),transparent)]" />
      <Conteneur className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Apparition className="lg:col-span-5">
            <Surtitre sombre>Intégration ArchiCAD</Surtitre>
            <h2 id="titre-archicad" className="mt-4 text-balance text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.04em] text-white">
              {typo('Vos quantités, là où vous dessinez.')}
            </h2>
            <p className="mt-5 max-w-[32rem] text-pretty text-[17px] leading-[1.6] text-white/65">
              {typo('Un add-on pose la palette Metrly dans ArchiCAD : les zones et les éléments de votre maquette deviennent des quantités, mises à jour à chaque enregistrement.')}
            </p>
            <Coches sombre items={['Zones et éléments lus dans la maquette', 'Quantités à jour à chaque enregistrement', 'Export IFC et retour des quantités au devis']} />
            <p className="mt-6 max-w-[32rem] text-[14.5px] leading-[1.6] text-white/55">
              {typo('Pas sur ArchiCAD ? Metrly lit aussi vos plans en PDF, DWG ou IFC.')}
            </p>
            <LienFleche href="#demo" className="mt-6 text-[#5fd39a] hover:text-white">Voir l’add-on en démo</LienFleche>
          </Apparition>
          <Apparition delai={120} className="lg:col-span-7">
            <figure className="m-0" role="img" aria-label="Metrly dans ArchiCAD : le plan de l’étage type avec ses zones numérotées, et la palette Metrly qui liste les zones synchronisées avec leur catégorie SIA et leur surface.">
              <div aria-hidden="true"><FenetreArchiCAD /></div>
            </figure>
          </Apparition>
        </div>
      </Conteneur>
    </section>
  )
}

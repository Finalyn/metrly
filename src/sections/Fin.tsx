import { cn } from '@/lib/utils'
import { NAV } from '@/Entete'
import { Conteneur, FOCUS, Logo, typo } from '@/ui'

/** Le pied de page : le logo et sa phrase, les liens de la page, et la signature Finalyn. */
export function Fin() {
  return (
    <footer className="border-t border-black/[0.06] bg-white">
      <Conteneur className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-[22rem]">
            <Logo />
            <p className="mt-4 text-pretty text-[14.5px] leading-[1.6] text-gris-texte">
              {typo('Le métré du bâtiment, de l’avant-projet à l’exécution. Fait en Suisse, pour les bureaux d’architectes.')}
            </p>
          </div>
          <nav aria-label="Pied de page" className="grid grid-cols-2 gap-x-14 gap-y-2 text-[14.5px]">
            {[...NAV, { label: 'Réserver une démo', href: '#demo' }].map((n) => (
              <a key={n.href} href={n.href} className={cn('min-h-9 rounded text-[#3f4a45] hover:text-vert', FOCUS)}>{n.label}</a>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-black/[0.06] pt-6 text-[13px] text-[#8a938f] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Metrly. Tous droits réservés.</p>
          <span className="inline-flex items-center gap-2">
            Un produit
            <img src="/logo-finalyn.svg" alt="Finalyn" width={73} height={20} className="h-[18px] w-auto" />
          </span>
        </div>
      </Conteneur>
    </footer>
  )
}

import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Apparition, Conteneur, FOCUS, typo } from '@/ui'

/**
 * La demande de démo, dans une grande carte verte. Le site n'a pas de serveur :
 * le formulaire ouvre la messagerie du visiteur avec la demande déjà rédigée.
 */

const ATOUTS = ['Sur vos propres plans, en 30 minutes', 'L’add-on ArchiCAD en direct', 'Vos questions sur les phases SIA']
const CONTACT = 'contact@finalyn.com'

export function Demo() {
  const [envoye, setEnvoye] = useState(false)
  const envoyer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const val = (k: string) => String(d.get(k) ?? '').trim()
    const lignes = ['Bonjour,', '', 'Je souhaite une démo de Metrly.', '', `Nom : ${val('nom')}`, `E-mail : ${val('email')}`]
    if (val('bureau')) lignes.push(`Bureau : ${val('bureau')}`)
    if (val('message')) lignes.push('', 'Mon projet :', val('message'))
    const corps = lignes.join('\n')
    window.location.href = `mailto:${CONTACT}?subject=${encodeURIComponent('Demande de démo Metrly')}&body=${encodeURIComponent(corps)}`
    setEnvoye(true)
  }

  return (
    <section id="demo" aria-labelledby="titre-demo" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <Conteneur>
        <Apparition className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#0a9b58_0%,#077a45_55%,#06301f_100%)] p-6 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 id="titre-demo" className="text-balance text-[clamp(2rem,4.4vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.04em] text-white">
                {typo('Voyez Metrly sur vos plans.')}
              </h2>
              <p className="mt-4 max-w-[30rem] text-pretty text-[16.5px] leading-[1.6] text-white/75">
                {typo('Envoyez-nous un jeu de plans : nous vous montrons le métré qu’en tire Metrly, phase par phase, et comment il rejoint ArchiCAD.')}
              </p>
              <ul className="mt-7 space-y-3">
                {ATOUTS.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-[15.5px] text-white/90">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#8ff0bf]" aria-hidden="true" />{typo(a)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] sm:p-8">
              {envoye ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center" role="status">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-vert-clair text-vert"><CheckCircle2 className="h-7 w-7" aria-hidden="true" /></span>
                  <p className="mt-5 text-[22px] font-semibold tracking-[-0.02em] text-encre">Plus qu’à envoyer.</p>
                  <p className="mt-2 max-w-[22rem] text-[15px] leading-[1.6] text-gris-texte">
                    {typo('Votre messagerie s’est ouverte avec la demande prête. Si rien ne s’est ouvert, écrivez-nous à ')}
                    <a href={`mailto:${CONTACT}`} className="font-medium text-vert underline underline-offset-2">{CONTACT}</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={envoyer} className="space-y-4">
                  <Champ label="Nom" nom="nom" requis autoComplete="name" />
                  <Champ label="E-mail" nom="email" type="email" requis autoComplete="email" />
                  <Champ label="Bureau" nom="bureau" autoComplete="organization" facultatif />
                  <div>
                    <label htmlFor="message" className="text-[14px] font-medium text-encre">Votre projet <span className="font-normal text-[#8a938f]">(facultatif)</span></label>
                    <textarea id="message" name="message" rows={3} className={cn('mt-1.5 w-full resize-none rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[15px] outline-none focus:border-vert focus:ring-2 focus:ring-vert/20')} placeholder="Un immeuble de 8 logements, en phase projet…" />
                  </div>
                  <button type="submit" className={cn('inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-vert px-6 text-[15.5px] font-medium text-white transition-colors hover:bg-vert-fonce', FOCUS)}>
                    Demander une démo<ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </Apparition>
      </Conteneur>
    </section>
  )
}

function Champ({ label, nom, type = 'text', requis, facultatif, autoComplete }: { label: string; nom: string; type?: string; requis?: boolean; facultatif?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={nom} className="text-[14px] font-medium text-encre">
        {label}{facultatif && <span className="font-normal text-[#8a938f]"> (facultatif)</span>}
      </label>
      <input id={nom} name={nom} type={type} required={requis} autoComplete={autoComplete} className="mt-1.5 min-h-11 w-full rounded-xl border border-black/[0.12] px-3.5 text-[15px] outline-none focus:border-vert focus:ring-2 focus:ring-vert/20" />
    </div>
  )
}

import { Link } from 'react-router-dom'
import { Compass, Sparkles } from 'lucide-react'

// Data array again: the 3 small bullet points under the buttons.
const highlights = [
  'Catalogue Open Library',
  'Favoris & tâches sauvegardés',
  'Assistant IA intégré',
]

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-10 pt-10 text-center lg:px-12">
      <h1 className="max-w-3xl text-[32px] font-extrabold leading-10 tracking-[-0.02em] md:text-5xl md:leading-[56px] md:tracking-[-0.03em]">
        Votre plateforme centralisée de ressources et de révision
      </h1>

      <p className="mb-10 mt-4 max-w-2xl text-base leading-relaxed text-on-surface-variant">
        Accédez à vos cours académiques vérifiés, organisez vos fiches synthétiques et
        suivez votre progression sans aucune distraction superflue.
      </p>

      {/* Buttons: <Link> (not <a>) so navigation doesn't reload the page */}
      <div className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
        <Link
          to="/ressources"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-10 py-3 font-semibold text-on-primary shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 sm:w-auto"
        >
          <Compass size={20} />
          <span>Explorer les ressources</span>
        </Link>

        <Link
          to="/assistant"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-surface-lowest px-10 py-3 font-semibold text-on-surface shadow-sm transition-all hover:-translate-y-0.5 hover:bg-surface-low active:translate-y-0 sm:w-auto"
        >
          <Sparkles size={20} className="text-secondary" />
          <span>Assistant IA &amp; Méthodes</span>
        </Link>
      </div>

      <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-1 pt-4 font-mono text-[13px] leading-5 text-on-surface-variant opacity-80">
        {highlights.map((text) => (
          <li key={text} className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin, Pause, Play } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { prefersReducedMotion } from '../utils/browser'

const customers = [
  { id: 6, place: { en: 'Bagalagunte', kn: 'ಬಾಗಲಗುಂಟೆ' } },
  { id: 3, place: { en: 'Uttarahalli', kn: 'ಉತ್ತರಹಳ್ಳಿ' } },
  { id: 2, place: { en: 'Bengaluru Town Hall', kn: 'ಬೆಂಗಳೂರು ಟೌನ್ ಹಾಲ್' } },
  { id: 7, place: { en: 'Vajarahalli, Kanakapura Road', kn: 'ವಜರಹಳ್ಳಿ, ಕನಕಪುರ ರಸ್ತೆ' } },
  { id: 1 },
  { id: 5, place: { en: 'Hulikatte, Magadi', kn: 'ಹುಲಿಕಟ್ಟೆ, ಮಾಗಡಿ' } },
  { id: 4, place: { en: 'Kadabagere Cross', kn: 'ಕಡಬಗೆರೆ ಕ್ರಾಸ್' } },
  { id: 8 },
]

const intervalMs = 3500

export default function Testimonials() {
  const { t, tr } = useLanguage()
  const s = t('sections.testimonials')
  const strip = useRef(null)
  const lastInteraction = useRef(0)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())

  useEffect(() => {
    if (!playing) return undefined
    const list = strip.current
    const timer = window.setInterval(() => {
      const bounds = list.getBoundingClientRect()
      if (document.hidden || bounds.bottom <= 0 || bounds.top >= window.innerHeight ||
        list.matches(':hover, :focus-within') || Date.now() - lastInteraction.current < intervalMs) return

      const atEnd = list.scrollLeft >= list.scrollWidth - list.clientWidth - 2
      if (atEnd) list.scrollTo({ left: 0, behavior: 'instant' })
      else list.scrollBy({
        left: list.children[1].offsetLeft - list.children[0].offsetLeft,
        behavior: prefersReducedMotion() ? 'instant' : 'smooth',
      })
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [playing])

  function scroll(direction) {
    lastInteraction.current = Date.now()
    const list = strip.current
    const step = list.children[1].offsetLeft - list.children[0].offsetLeft
    list.scrollBy({ left: direction * step, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }

  return (
    <section id="testimonials" aria-labelledby="customer-photos-title" className="section bg-ink-950 text-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="customer-photos-title" className="text-3xl font-bold tracking-tight sm:text-4xl">{s.title}</h2>
            <p className="mt-2 text-sm text-aqua-300">{s.intro}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label={playing ? s.pause : s.play} aria-controls="customer-photo-strip"
              className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua-300"
              onClick={() => setPlaying((current) => !current)}>
              {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            </button>
            {[[-1, ArrowLeft, s.previous], [1, ArrowRight, s.next]].map(([direction, Icon, label]) => (
              <button key={direction} type="button" aria-label={label} aria-controls="customer-photo-strip"
                className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-ink-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua-300"
                onClick={() => scroll(direction)}>
                <Icon size={20} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <ul id="customer-photo-strip" ref={strip} aria-label={s.title} tabIndex={0}
          onPointerDown={() => { lastInteraction.current = Date.now() }}
          onWheel={() => { lastInteraction.current = Date.now() }}
          className="relative mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 [scrollbar-color:#38bfb2_#103f50]">
          {customers.map(({ id, place }) => (
            <li key={id} className="w-[78%] max-w-72 shrink-0 snap-start sm:w-60 lg:w-64">
              <figure className="m-0 h-full overflow-hidden rounded-2xl border border-white/15 bg-white/6">
                <img src={`/images/customer-${id}.jpg`} alt={place ? `${s.photo} · ${tr(place)}` : s.photo}
                  loading="lazy" decoding="async" className="aspect-[4/5] w-full bg-black object-contain" />
                <figcaption className="flex items-center gap-2 px-4 py-3 text-sm font-medium">
                  {place && <MapPin size={15} className="shrink-0 text-aqua-300" aria-hidden="true" />}
                  {place ? tr(place) : s.photo}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

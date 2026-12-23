import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { siteContent } from '../data/siteContent'
import { assetUrl } from '../lib/assets'

export function Gallery() {
  const { gallery } = siteContent
  const [active, setActive] = useState<number | null>(null)
  const titleId = useId()
  const current = active === null ? null : gallery.items[active]

  useEffect(() => {
    if (active === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') {
        setActive((index) =>
          index === null ? 0 : (index + 1) % gallery.items.length,
        )
      }
      if (event.key === 'ArrowLeft') {
        setActive((index) =>
          index === null
            ? 0
            : (index - 1 + gallery.items.length) % gallery.items.length,
        )
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active, gallery.items.length])

  return (
    <section id="galeria" className="gallery" aria-labelledby={titleId}>
      <div className="section-heading">
        <p className="kicker">{gallery.kicker}</p>
        <h2 id={titleId}>{gallery.title}</h2>
        <p>{gallery.intro}</p>
      </div>

      <div className="gallery__grid">
        {gallery.items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className={`gallery__item gallery__item--${(index % 5) + 1}`}
            onClick={() => setActive(index)}
          >
            <img
              src={assetUrl(item.src)}
              alt={item.alt}
              width={2000}
              height={1333}
              loading="lazy"
              decoding="async"
            />
            <span>{item.caption}</span>
          </button>
        ))}
      </div>

      {current && active !== null
        ? createPortal(
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={current.caption}
              onClick={() => setActive(null)}
            >
              <button
                type="button"
                className="lightbox__close"
                aria-label="Fechar foto"
                onClick={() => setActive(null)}
              >
                <X size={22} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                aria-label="Foto anterior"
                onClick={(event) => {
                  event.stopPropagation()
                  setActive((active - 1 + gallery.items.length) % gallery.items.length)
                }}
              >
                <ChevronLeft size={28} />
              </button>
              <figure
                className="lightbox__figure"
                onClick={(event) => event.stopPropagation()}
              >
                <img src={assetUrl(current.src)} alt={current.alt} />
                <figcaption>
                  {current.caption}
                  <span>
                    {active + 1} / {gallery.items.length}
                  </span>
                </figcaption>
              </figure>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                aria-label="Próxima foto"
                onClick={(event) => {
                  event.stopPropagation()
                  setActive((active + 1) % gallery.items.length)
                }}
              >
                <ChevronRight size={28} />
              </button>
            </div>,
            document.body,
          )
        : null}
    </section>
  )
}

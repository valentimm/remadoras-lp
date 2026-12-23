import { useEffect, useRef, useState } from 'react'
import { siteContent } from '../data/siteContent'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useStoryProgress } from '../hooks/useStoryProgress'
import { assetUrl } from '../lib/assets'

function photoMotion(
  index: number,
  activeIndex: number,
  localProgress: number,
  reducedMotion: boolean,
  isLastChapter: boolean,
) {
  const fadeStart = 0.62
  let opacity = 0

  if (index === activeIndex) {
    opacity =
      isLastChapter || localProgress < fadeStart
        ? 1
        : 1 - (localProgress - fadeStart) / (1 - fadeStart)
  } else if (index === activeIndex + 1) {
    opacity =
      localProgress < fadeStart ? 0 : (localProgress - fadeStart) / (1 - fadeStart)
  }

  if (reducedMotion) {
    return {
      opacity: index === activeIndex ? 1 : 0,
      transform: 'scale(1) translate3d(0, 0, 0)',
    }
  }

  const drift = index === activeIndex ? localProgress : 0
  const scale = 1.08 - drift * 0.06
  const translate = (drift - 0.5) * 18

  return {
    opacity,
    transform: `scale(${scale}) translate3d(0, ${translate}px, 0)`,
  }
}

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const chapters = siteContent.chapters
  const { progress, activeIndex, localProgress } = useStoryProgress(
    sectionRef,
    chapters.length,
  )
  const [storyInView, setStoryInView] = useState(true)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setStoryInView(entry.isIntersecting && entry.intersectionRatio > 0.18)
      },
      { threshold: [0, 0.18, 0.4, 0.7] },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const goToChapter = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      ref={sectionRef}
      className="story"
      style={{ ['--chapter-count' as string]: chapters.length }}
      aria-label="Narrativa em rolagem"
    >
      <div className="story__visual" aria-hidden="true">
        {chapters.map((chapter, index) => {
          const motion = photoMotion(
            index,
            activeIndex,
            localProgress,
            reducedMotion,
            index === chapters.length - 1,
          )
          return (
            <figure
              key={chapter.id}
              className="story__photo"
              style={{
                opacity: motion.opacity,
                transform: motion.transform,
              }}
            >
              <img
                src={assetUrl(chapter.image)}
                alt=""
                width={2400}
                height={1600}
                decoding="async"
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            </figure>
          )
        })}
        <div className="story__veil" />
      </div>

      {chapters.map((chapter, index) => (
        <article
          key={chapter.id}
          id={chapter.id}
          className={`story__chapter ${index === activeIndex ? 'is-active' : ''}`}
        >
          <div className="story__panel">
            <p className="kicker">{chapter.kicker}</p>
            {index === 0 ? <h1>{chapter.title}</h1> : <h2>{chapter.title}</h2>}
            <p className="story__body">{chapter.body}</p>
            {chapter.stats ? (
              <ul className="stats">
                {chapter.stats.map((stat) => (
                  <li key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                    {stat.placeholder ? (
                      <em className="placeholder-flag">placeholder</em>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {index === 0 ? (
              <p className="scroll-cue">
                <span>Role para conhecer</span>
                <span className="scroll-cue__line" aria-hidden="true" />
              </p>
            ) : null}
          </div>
        </article>
      ))}

      <nav
        className={`chapter-nav ${storyInView ? '' : 'is-hidden'}`}
        aria-label="Navegação dos capítulos"
        aria-hidden={storyInView ? undefined : true}
        inert={storyInView ? undefined : true}
      >
        {chapters.map((chapter, index) => (
          <button
            key={chapter.id}
            type="button"
            className={index === activeIndex ? 'is-active' : ''}
            aria-current={index === activeIndex ? 'true' : undefined}
            aria-label={chapter.navLabel}
            onClick={() => goToChapter(chapter.id)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </nav>

      <div
        className={`story__meter ${storyInView ? '' : 'is-hidden'}`}
        role="progressbar"
        aria-label="Progresso da narrativa"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </section>
  )
}

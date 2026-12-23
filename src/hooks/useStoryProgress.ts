import { useEffect, useState, type RefObject } from 'react'

export type StoryProgress = {
  progress: number
  activeIndex: number
  localProgress: number
}

export function useStoryProgress(
  sectionRef: RefObject<HTMLElement | null>,
  chapterCount: number,
): StoryProgress {
  const [state, setState] = useState<StoryProgress>({
    progress: 0,
    activeIndex: 0,
    localProgress: 0,
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section || chapterCount < 1) return

    let frame = 0

    const update = () => {
      const total = Math.max(section.offsetHeight - window.innerHeight, 1)
      const scrolled = Math.min(Math.max(-section.getBoundingClientRect().top, 0), total)
      const progress = scrolled / total
      const span = Math.max(chapterCount - 1, 1)
      const raw = progress * span
      const activeIndex = Math.min(chapterCount - 1, Math.floor(raw + 1e-6))
      const localProgress =
        activeIndex === chapterCount - 1
          ? Math.min(1, Math.max(0, raw - span))
          : Math.min(1, Math.max(0, raw - activeIndex))

      setState((current) => {
        if (
          Math.abs(current.progress - progress) < 0.001 &&
          current.activeIndex === activeIndex &&
          Math.abs(current.localProgress - localProgress) < 0.001
        ) {
          return current
        }
        return { progress, activeIndex, localProgress }
      })
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [chapterCount, sectionRef])

  return state
}

export function usePageProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const total = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      setProgress(Math.min(1, Math.max(0, window.scrollY / total)))
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}

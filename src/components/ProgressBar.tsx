import { usePageProgress } from '../hooks/useStoryProgress'

export function ProgressBar() {
  const progress = usePageProgress()

  return (
    <div
      className="page-progress"
      role="progressbar"
      aria-label="Progresso da página"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
    >
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}

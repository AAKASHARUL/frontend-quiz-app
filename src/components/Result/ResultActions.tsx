import clsx from 'clsx'

type ResultActionsProps = {
  variant: 'top' | 'bottom'
  onRestart: () => void
}

const ResultActions = ({ variant, onRestart }: ResultActionsProps) => {
  if (variant === 'top') {
    return (
      <div className="flex justify-center">
        <div className="rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-text-muted shadow-pill">
          Keep Learning!
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={onRestart}
        className={clsx(
          'rounded-lg bg-panel px-5 py-2 text-sm font-semibold text-teal-deep shadow-pill transition-all',
          'hover:-translate-y-0.5 hover:shadow-card',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep/60',
        )}
      >
        Start Again
      </button>
    </div>
  )
}

export default ResultActions


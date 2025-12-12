import clsx from 'clsx'

type NavButtonsProps = {
  onPrev: () => void
  onNext: () => void
  disablePrev?: boolean
  nextLabel?: string
  canSubmit?: boolean
}

const IconLeft = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M15 18l-6-6 6-6" />
  </svg>
)

const IconRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
)

const NavButtons = ({
  onPrev,
  onNext,
  disablePrev,
  nextLabel,
  canSubmit = true,
}: NavButtonsProps) => {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onPrev}
        disabled={disablePrev}
        className={clsx(
          'rounded-lg bg-[#E5E5E5] px-4 py-3 text-teal-deep shadow-sm transition-all',
          'hover:bg-[#D5D5D5]',
          'disabled:opacity-40 disabled:cursor-not-allowed',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep/60',
        )}
        aria-label="Previous question"
      >
        <IconLeft />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canSubmit}
        className={clsx(
          'rounded-lg bg-[#E5E5E5] px-4 py-3 text-teal-deep shadow-sm transition-all',
          'hover:bg-[#D5D5D5]',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep/60',
        )}
        aria-label={nextLabel ?? 'Next question'}
      >
        {nextLabel ? <span>{nextLabel}</span> : <IconRight />}
      </button>
    </div>
  )
}

export default NavButtons


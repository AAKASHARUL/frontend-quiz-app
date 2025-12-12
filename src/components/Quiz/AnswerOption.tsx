import clsx from 'clsx'

type AnswerOptionProps = {
  label: string
  selected?: boolean
  onSelect: () => void
  index: number
}

const AnswerOption = ({
  label,
  selected = false,
  onSelect,
  index,
}: AnswerOptionProps) => {
  // 2nd option (index 1) should match question box color (bg-panel), others transparent with border
  const isSecondOption = index === 1
  
  // Base background: 2nd option = light blue (panel), 1st & 3rd = transparent with border
  const baseBgColor = isSecondOption ? 'bg-panel' : 'bg-transparent'
  const borderClass = isSecondOption ? '' : 'border border-teal-deep/20'
  
  // When selected: all become light blue
  const selectedBgColor = 'bg-panel'
  
  return (
    <button
      type="button"
      onClick={onSelect}
      className={clsx(
        'w-full rounded-xl px-6 py-4 text-center text-[15px] font-semibold text-teal-deep transition-all duration-200',
        selected ? selectedBgColor : baseBgColor,
        !selected && borderClass,
        'hover:bg-panel/70',
        selected && 'shadow-sm scale-[1.01] border-transparent',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep/60',
      )}
    >
      {label}
    </button>
  )
}

export default AnswerOption


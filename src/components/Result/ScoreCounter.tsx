import { useCountdown } from '../../hooks/useCountdown'

type ScoreCounterProps = {
  target: number
}

const ScoreCounter = ({ target }: ScoreCounterProps) => {
  const value = useCountdown(target, 1200)

  return (
    <div className="text-[88px] leading-none font-serif text-teal-deep">
      {value}
      <span className="align-top text-[32px]">%</span>
    </div>
  )
}

export default ScoreCounter


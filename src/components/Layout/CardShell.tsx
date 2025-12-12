import { type PropsWithChildren } from 'react'
import clsx from 'clsx'

type CardShellProps = PropsWithChildren<{
  className?: string
}>

const CardShell = ({ children, className }: CardShellProps) => {
  return (
    <div
      className={clsx(
        'relative w-full max-w-9xl rounded-[28px] bg-white px-20 py-14 shadow-card',
        'flex flex-col items-center',
        className,
      )}
    >
      {children}
    </div>
  )
}

export default CardShell


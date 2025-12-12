import { type PropsWithChildren } from 'react'
import clsx from 'clsx'

type GradientFrameProps = PropsWithChildren<{
  className?: string
}>

const GradientFrame = ({ children, className }: GradientFrameProps) => {
  return (
    <div
      className={clsx(
        'relative w-full max-w-[1280px] rounded-[32px] p-[18px] shadow-frame overflow-hidden',
        className,
      )}
      style={{
        backgroundImage:
          'linear-gradient(107.96deg, #BECFEE 0%, #71C6E2 50%, #D9F4FA 75%, #BECFEE 100%)',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-10 left-10 h-32 w-72 rotate-[-12deg] bg-white/35 blur-2xl" />
        <div className="absolute top-8 right-16 h-10 w-40 rotate-[18deg] bg-white/30 blur-xl" />
      </div>
      {children}
    </div>
  )
}

export default GradientFrame


import { type PropsWithChildren } from 'react'
import clsx from 'clsx'

type SubtextProps = PropsWithChildren<{
  className?: string
}>

const Subtext = ({ children, className }: SubtextProps) => (
  <div
    className={clsx(
      'text-sm font-medium text-text-muted mt-8 bg-white shadow-sm',
      className,
    )}
    style={{
      width: '422px',
      height: '45px',
      borderRadius: '8px',
      paddingTop: '10px',
      paddingRight: '31px',
      paddingBottom: '10px',
      paddingLeft: '31px',
      gap: '10px',
      opacity: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {children}
  </div>
)

export default Subtext


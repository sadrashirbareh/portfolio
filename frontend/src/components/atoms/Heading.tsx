import type { ReactNode } from 'react'

type HeadingProps = {
  children: ReactNode
}

function Heading({ children }: HeadingProps) {
  return (
    <h1
        className='font-bold text-3xl text-slate-100'>
        {children}
    </h1>
  )
}

export default Heading
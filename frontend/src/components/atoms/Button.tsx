import type { ComponentProps } from 'react'
import { Link } from 'react-router'

const base = 'rounded px-5 py-2 text-center'

const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-500',
  outline: 'border border-slate-600 hover:bg-slate-800',
}

type Variant = keyof typeof variants

export function Button({ variant = 'primary', className = '', ...props }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}

export function ButtonLink({ variant = 'primary', className = '', ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />
}
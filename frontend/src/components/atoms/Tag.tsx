import type { ReactNode } from "react"

type TagProps = {
    children:ReactNode
}
function Tag({ children }: TagProps){
  return(
    <li className="rounded-full bg-blue-950 text-blue-200 px-3 py-1 text-sm">
      {children}
    </li>
  )
}
export default Tag
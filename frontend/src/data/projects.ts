export type Project = {
    title:string
    description:string
    tech:string[]
    githubUrl?:string
}

export const projects: Project[] =[
  {
    title:'Portfolio',
    description:'A website showcasing my projects, skills and experience',
    tech:['Vite', 'React Router','TypeScript','tailwindcss'],
    githubUrl:'https://github.com/sadrashirbareh/portfolio' 
  }
]
import type { Project } from "../../data/projects";
import Heading from "../atoms/Heading";

type ProjectCardProps = {
    project:Project
}
function ProjectCard({ project }: ProjectCardProps){
  
  return (
    <article className='flex flex-col gap-3 border rounded-lg p-6 max-w-md bg-slate-800 border-slate-700 '>
        <Heading>{project.title}</Heading>
        <p className="text-slate-300">
            {project.description}
        </p>
        <ul className="flex gap-2">
            {project.tech.map((tech) =>(
                <li key={tech} className="rounded-full bg-blue-950 text-blue-200 px-3 py-1 text-sm" >
                    {tech}
                </li>
            ))}
        </ul>
        {project.githubUrl && <a 
            href={project.githubUrl}
            className="text-slate-400 hover:underline hover:text-blue-400">
                Code
            </a>}
    </article>
  )
}
export default ProjectCard
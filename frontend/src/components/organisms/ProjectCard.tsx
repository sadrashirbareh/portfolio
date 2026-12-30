import type { Project } from "../../data/projects";
import Heading from "../atoms/Heading";
import Tag from "../atoms/Tag";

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
        <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) =>(
                <Tag key={tech}>{tech}</Tag>
            ))}
        </ul>
        {project.githubUrl && <a 
            href={project.githubUrl}
            className="text-slate-400 underline  hover:text-blue-400">
                Code here
            </a>}
    </article>
  )
}
export default ProjectCard
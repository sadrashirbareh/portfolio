import { projects } from "../data/projects";
import ProjectCard from "../components/organisms/ProjectCard";
import Heading from "../components/atoms/Heading";
export default function ProjectPage(){
    return(
      <div className="flex-1 p-6 ">
        <title>ProjectPage | Sadra Shirbareh</title>  
        <Heading>Projects</Heading>
        <ul className="mt-6 grid items-start gap-4 sm:grid-cols-2  ">
          {projects.map((project) =>(
            <li key={project.title}>
              <ProjectCard project={project}/>
            </li>
          ))}
        </ul>
      </div>
    )
}
import Heading from "../components/atoms/Heading"
import Tag from "../components/atoms/Tag"
import { skills } from "../data/skills"

function AboutPage(){
  return(
    <div className=" w-full max-w-5xl mx-auto p-6 grid grid-cols-1 content-center gap-8 md:grid-cols-[2fr_1fr] md:items-center">
       <title>About | Sadra Shirbareh</title>
      <section className="flex flex-col gap-4">
        <Heading>About me</Heading>
        <p>
          Hi, I'm Sadra Shirbareh, a computer engineering student.
        </p>
        <p>
          I'm currently learning web development with React, and this
          portfolio is my first project. Next, I plan to learn Next.js.
        </p>
      </section>
      <section className="flex flex-col gap-4 rounded-lg border border-slate-700 bg-slate-800 p-6 pt-2">
      <h2 className="text-xl font-bold text-slate-100 mt-4">Skills</h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) =>
          <Tag key={skill}>{skill}</Tag>
        )}
      </ul>
      </section>
    </div>
  )
}
export default AboutPage
 
  
import { ButtonLink } from '../components/atoms/Button'
function HomePage(){
    return (
        <div className=" flex flex-col flex-1 items-center justify-center gap-3">
            <title>Home | Sadra Shirbareh</title>
            <p className="text-blue-400 motion-safe:animate-fade-up ">Hi, I'm</p>
            <h1 className="text-blue-400 text-5xl sm:text-7xl font-bold motion-safe:animate-fade-up motion-safe:[animation-delay:150ms]">Sadra</h1>
            <p className=" motion-safe:animate-fade-up motion-safe:[animation-delay:300ms]">I'm an aspiring React developer</p>
            <div className="flex flex-wrap justify-center gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:450ms] ">
                <ButtonLink to="/projects" variant='outline'>View my projects</ButtonLink>
                <ButtonLink to="/contact">Contact me</ButtonLink>
            </div>
        </div>
    )
}
export default HomePage
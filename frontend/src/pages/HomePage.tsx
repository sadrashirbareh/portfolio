import { Button, ButtonLink } from '../components/atoms/Button'
function HomePage(){
    return (
        <div className="flex flex-col flex-1 items-center justify-center gap-3">
            <p className="text-blue-400">Hi, I'm<h1 className="text-5xl sm:text-7xl font-bold">Sadra</h1></p>
            <p>I'm react developer</p>
            <section className="flex-row">
                <ButtonLink to="/projects">View my projects</ButtonLink>
                <ButtonLink to="/contact">Contact me</ButtonLink>
            </section>
        </div>
    )
}
export default HomePage
import Heading from "../components/atoms/Heading"

function HomePage(){
    return (
        <main className="flex flex-col min-h-screen items-center justify-center text-white bg-blue-950">
            <Heading>Sadra</Heading>
            <p
                className="pt-2 text-gray-300">
                Aspiring web developer
            </p>
        </main>
    )
}
export default HomePage
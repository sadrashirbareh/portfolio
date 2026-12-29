import Heading from "../components/atoms/Heading"

function HomePage(){
    return (
        <div className="flex flex-col flex-1 items-center justify-center text-white bg-blue-950">
            <Heading>Sadra</Heading>
            <p
                className="pt-2 text-gray-300">
                Aspiring web developer
            </p>
        </div>
    )
}
export default HomePage
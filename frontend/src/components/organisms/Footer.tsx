

function Footer(){
    const date=new Date().getFullYear()
    return(
      <footer className="flex flex-col  p-4 text-gray-500 bg-gray-950 ">
        <p className="pb-1.5 justify-start">-Sadra Shirbareh</p>
        {date}
        <a href="https://github.com/sadrashirbareh" className="hover:text-white">github</a>
      </footer>
    )
}
export default Footer
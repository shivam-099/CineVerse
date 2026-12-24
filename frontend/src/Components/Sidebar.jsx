import NavBar from "./NavBar"
import { RiMovieAiLine } from "react-icons/ri"
import User from "./User"

const Sidebar = () => {
  return (
    <div className="w-full h-screen bg-[#1a1a1a] flex flex-col justify-between">
      <div className="w-full">
        <header className="flex text-white py-10 items-center justify-center space-x-2 text-3xl font-bold font-serif">
          <RiMovieAiLine className="text-rose-500"  />
          <span>Cine<span className="text-rose-500">Verse</span></span>
        </header>
        <NavBar />
      </div>
      <div className="">
        <User />
      </div>
    </div>
  )
}

export default Sidebar
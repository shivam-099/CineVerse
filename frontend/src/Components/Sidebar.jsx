import NavBar from "./NavBar"
import { RiMovieAiLine } from "react-icons/ri"
import User from "./User"

const Sidebar = () => {
  return (
    <div className="w-full h-screen bg-[#1a1a1a] flex flex-col justify-between">
      <div className="">
        <header className="text-white py-10 flex items-center justify-center space-x-2 text-2xl font-bold font-serif">
          <RiMovieAiLine className=""  />
          <span>CineVerse</span>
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
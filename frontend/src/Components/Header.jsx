import { FiSearch } from "react-icons/fi"
import { RiMovieAiLine } from "react-icons/ri"

const Header = () => {
  return (
    <div className="w-full h-24 md:h-20 flex md:items-center items-start flex-col md:flex-row md:justify-between px-[4%]">
        <header className="text-white md:hidden flex items-center justify-center mt-3 space-x-2 md:text-3xl text-2xl font-bold font-serif">
          <RiMovieAiLine className="text-rose-500"  />
          <span>Cine<span className="text-rose-500">Verse</span></span>
        </header>
        <div className="flex items-center border border-rose-500 rounded px-2 mt-3">
            <FiSearch className="text-gray-500 text-rose-500"/>
            <input type="text" className="outline-none px-2 py-2.5 text-sm md:w-[450px] w-full " placeholder=" Search Movies & TV Shows here" />
        </div>
        <div className="border border-rose-500 px-5 rounded hidden md:flex">
            <select className="w-fit md:py-2 outline-none text-gray-400 bg-[#101010]" name="" id="">
                <option value="">All</option>
                <option value="">Movies</option>
                <option value="">TV Shows</option>
            </select>
        </div>
    </div>
  )
}

export default Header
import { FiSearch } from "react-icons/fi"
import { RiMovieAiLine } from "react-icons/ri"

const Header = () => {
  return (
    <div className="w-full h-32 md:h-20 flex flex-col justify-center px-[4%]">
        <header className="text-white md:hidden flex items-center mt-8 space-x-2 text-4xl font-bold font-serif">
          <RiMovieAiLine className="text-rose-500"  />
          <span>Cine<span className="text-rose-500">Verse</span></span>
        </header>
        <div className="flex items-center justify-between mt-4">
            <div className="flex md:min-w-[550px] min-w-[250px] items-center border border-rose-500/40 rounded px-2">
                <FiSearch className="text-gray-500 text-rose-500"/>
                <input type="text" className="outline-none md:min-w-[545px] px-2 py-2.5 text-sm" placeholder="Search Movies & TV Shows here" />
            </div>
            <div className="w-fit border border-rose-500/40 px-5 rounded">
                <select className="outline-none max-w-[50px] md:max-w-[100px] text-gray-400 bg-[#101010] py-2" name="" id="">
                    <option value="">All</option>
                    <option value="">Movies</option>
                    <option value="">TV Shows</option>
                </select>
            </div>
        </div>
    </div>
  )
}

export default Header
import { RiCompass3Line, RiFilmLine, RiHome5Line, RiLogoutBoxLine, RiPlayListLine, RiSettings4Line, RiTvLine } from "react-icons/ri"
import Nav from "./UI/Nav"
import { MdOutlineAddCircleOutline } from "react-icons/md"

const NavBar = () => {
  return (
    <div className="px-5 flex flex-col space-y-16 text-md">
      <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Menu</p>
      <div className="flex flex-col gap-5">
        <Nav name="Dashboard" link="/" icon={<RiHome5Line />}  />
        <Nav name="Play List" link="play" icon={<RiPlayListLine />}  />
        <Nav name="Movies" icon={<RiFilmLine />}  />
        <Nav name="TV Shows" icon={<RiTvLine />}  />
        <Nav name="Explore" icon={<RiCompass3Line />}  />
      </div>
      <div className="flex flex-col gap-5">
        <Nav name="Settings" icon={<RiSettings4Line />}  />
        <Nav name="Add New" link="new" icon={<MdOutlineAddCircleOutline />}  />
      </div>
    </div>
  )
}

export default NavBar
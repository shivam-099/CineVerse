import { Link } from "react-router"

const Nav = (props) => {
  
    let name = props.name ;
    let link = props.link ;
    let icon = props.icon ;

  return (
    <Link className="px-3 py-2.5 flex items-center space-x-2 hover:-mx-1 rounded hover:bg-[#2a2a2a] hover:border-l-4 border-rose-500 hover:bg-rose-500/40 text-white/60 hover:text-white hover:text-gray-200" to={link} ><span>{icon}</span><h3>{name}</h3></Link>
  )
}

export default Nav
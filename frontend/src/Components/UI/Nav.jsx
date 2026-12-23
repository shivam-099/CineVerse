import { Link } from "react-router"

const Nav = (props) => {
    let name = props.name ;
    let link = props.link ;
  return (
    <Link className="px-3 py-1.5 rounded bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white" to={link} >{name}</Link>
  )
}

export default Nav
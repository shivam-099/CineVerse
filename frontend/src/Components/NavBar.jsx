import Nav from "./UI/Nav"

const NavBar = () => {
  return (
    <div className="px-5 flex flex-col space-y-16 py-2 text-md">
      <div className="flex flex-col gap-5">
        <Nav name="Dashboard" link="/" />
        <Nav name="Play List" link="play" />
        <Nav name="Movies" />
        <Nav name="TV Shows" />
        <Nav name="Channel" />
        <Nav name="Recommanded" />
      </div>
      <div className="flex flex-col gap-5">
        <Nav name="Settings" />
        <Nav name="Logout" link="login" />
      </div>
    </div>
  )
}

export default NavBar
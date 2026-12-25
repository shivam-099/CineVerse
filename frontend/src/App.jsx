import { Route, Routes } from "react-router"
import Login from "./Components/Login"
import Home from "./Components/Home"
import ToPlay from "./Components/ToPlay"
import AddNew from "./Components/AddNew"

const App = () => {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<AddNew />} />
        <Route path="/play" element={<ToPlay />} />

      </Routes>
    </div>
  )
}

export default App
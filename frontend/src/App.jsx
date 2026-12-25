import { Route, Routes } from "react-router"
import Login from "./Components/Login"
import Home from "./Components/Home"
import ToPlay from "./Components/ToPlay"
import AddNew from "./Components/AddNew"
import { useState } from "react"
import Details from "./Components/Details"

const App = () => {

  const[refresh, setRefresh] = useState(false)
  const saveMovie = (title, director, duration, genre, release_year, language, studio,  rating, description, cast, poster) => {

    const formData = new FormData();
    formData.append("title",title);
    formData.append("director",director);
    formData.append("duration",duration);
    formData.append("genre",genre);
    formData.append("release_year",release_year);
    formData.append("language",language);
    formData.append("studio",studio);
    // formData.append("type",type);
    formData.append("rating",rating);
    formData.append("description",description);
    formData.append("cast",cast);
    formData.append("poster",poster);

    fetch("http://127.0.0.1:8000/api/movies/", {
      method : "POST",
      body : formData
    }).then(resp => resp.json()).then(resp => setRefresh(!refresh))
  }


  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<AddNew onSave={saveMovie} />} />
        <Route path="/play" element={<ToPlay />} />
        <Route path="/detail" element={<Details />} />
      </Routes>
    </div>
  )
}

export default App
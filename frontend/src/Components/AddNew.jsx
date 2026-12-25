import { useState } from "react"
import { IoIosArrowBack } from "react-icons/io"
import { Link } from "react-router"

const AddNew = ({onSave}) => {

    const [title, setTitle] = useState("");
    const [director, setDirector] = useState("");
    const [duration, setDuration] = useState("");
    const [genre, setGenre] = useState("");
    const [release_year, setRelease_year] = useState("");
    const [language, setLanguage] = useState("");
    const [studio, setStudio] = useState("");
    // const [type, setType] = useState("");
    const [rating, setRating] = useState("");
    const [description, setDescription] = useState("");
    const [cast, setCast] = useState("");
    const [poster, setPoster] = useState(null);

    const clearForm = () => {
        setTitle("");
        setDirector("");
        setDuration("");
        setGenre("");
        setGenre("");
        setRelease_year("");
        setLanguage("");
        setStudio("");
        // setType("");
        setRating("");
        setDescription("");
        setCast("");
        setPoster(null);
    }

    const saveMovie = () => {
        try {
            onSave(title, director, duration, genre, release_year, language, studio,  rating, description, cast, poster);
            alert("save done.");
            clearForm();
        }
        catch(err) {
            alert("something went wrong !");
        }
    }

  return (
    <div className="h-screen bg-black text-white">
        <div className="flex items-center justify-between px-[4%]">
            <div className="pt-7 space-y-2">
                <h1 className="text-3xl tracking-widest font-bold">Add Movie</h1>
                <p className="text-sm tracking-widest">Add New Movies to Cine<span className="text-rose-500">Verse</span></p>
            </div>
            <Link className="text-rose-700 hover:text-rose-500 flex items-center space-x-3" to="/"><IoIosArrowBack /><span>Back to Home</span></Link>
        </div>
        <div className="flex mx-10 mt-8 p-10 border border-[#3a3a3a] rounded-xl gap-24">
            <div className="flex-1 flex flex-col gap-8">
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="title">Title :</label>
                    <input onChange={(e) => setTitle(e.target.value)} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" value={title} type="text" name="title" id="title" />
                </div>

                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Director :</label>
                    <input onChange={(e) => setDirector(e.target.value)} value={director} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="director" id="director" />
                </div>

                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Genre :</label>
                    <input onChange={(e) => setGenre(e.target.value)} value={genre} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="genre" id="genre" />
                </div>

                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Duration :</label>
                    <input onChange={(e) => setDuration(e.target.value)} value={duration} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="duration" id="duration" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Poster :</label>
                    <input id="poster" className="cursor-pointer border w-[70%] px-4 py-2.5 rounded border border-gray-700/50 " onChange={(e) => setPoster(e.target.files[0])} type="file" accept="image/*" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Language :</label>
                    <input onChange={(e) => setLanguage(e.target.value)} value={language} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="language" id="language" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Type :</label>
                    {/* <input onChange={(e) => setType(e.target.value)} value={type} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="type" id="type" /> */}
                </div>
            </div>
            <div className="flex-1 flex flex-col gap-7">
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Rating :</label>
                    <input onChange={(e) => setRating(e.target.value)} value={rating} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="number" name="rating" id="rating" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Release Year :</label>
                    <input onChange={(e) => setRelease_year(e.target.value)} value={release_year} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="release_year" id="release_year" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Description :</label>
                    <textarea onChange={(e) => setDescription(e.target.value)} value={description} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" rows={2} name="description" id="description" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Studio :</label>
                    <input onChange={(e) => setStudio(e.target.value)} value={studio} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="studio" id="studio" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Cast :</label>
                    <input onChange={(e) => setCast(e.target.value)} value={cast} className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="cast" id="cast" />
                </div>
                
                <div className="flex justify-between item-center">
                    <button onClick={saveMovie} className="bg-rose-500 hover:bg-rose-600 rounded w-full py-3">Add Movie</button>
                </div>
            </div>

        </div>
      
    </div>
  )
}

export default AddNew

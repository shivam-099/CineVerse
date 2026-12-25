import { IoIosArrowBack } from "react-icons/io"
import { Link } from "react-router"

const AddNew = () => {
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
                    <label className="text-xl " htmlFor="">Title :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>

                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Director :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>

                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Gnere :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>

                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Duration :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Poster :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Language :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Type :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
            </div>
            <div className="flex-1 flex flex-col gap-7">
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Rating :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Release Year :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Description :</label>
                    <textarea className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" rows={2} name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Studio :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Cast :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <label className="text-xl " htmlFor="">Language :</label>
                    <input className="border w-[70%] px-4 py-2.5 rounded border border-gray-700/50" type="text" name="" id="" />
                </div>
                <div className="flex justify-between item-center">
                    <button className="bg-rose-500 hover:bg-rose-600 rounded w-full py-3">Add Movie</button>
                </div>
            </div>

        </div>
      
    </div>
  )
}

export default AddNew

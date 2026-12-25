import Sidebar from './Sidebar'
import Header from './Header'
import MovieSwiper from './UI/MovieSwiper'
import MovieCarousel from './UI/MovieCarousel'
import Footer from './Footer'
import { useEffect, useState } from 'react'

const Home = () => {

  const[movieList, setMovieList] = useState([]);
  const[refresh, setRefresh] = useState(false)

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/movies/")
    .then((resp) => resp.json())
    .then((resp) => setMovieList(resp));
  },[refresh])


  return (
    <div className='flex'>
        <div className="hidden md:fixed md:top-0 md:left-0 md:flex md:w-2/12">
            <Sidebar />
        </div>
        <div className="w-full md:w-10/12 bg-[#101010] text-white md:ml-64">
        <Header />
        <MovieCarousel data={movieList}  />
        <MovieSwiper data={movieList} />
        <MovieSwiper data={movieList} />
        <MovieSwiper data={movieList} />
        <MovieSwiper data={movieList} />


        <Footer />
        </div>
    </div>
  )
}

export default Home
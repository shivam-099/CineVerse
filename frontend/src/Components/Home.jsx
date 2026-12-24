import Sidebar from './Sidebar'
import Header from './Header'
import MovieSwiper from './UI/MovieSwiper'
import MovieCarousel from './UI/MovieCarousel'
import Footer from './Footer'

const Home = () => {
  return (
    <div className='flex'>
        <div className="hidden md:fixed md:top-0 md:left-0 md:flex md:w-2/12">
            <Sidebar />
        </div>
        <div className="w-full md:w-10/12 bg-[#101010] text-white md:ml-64">
        <Header />
        <MovieCarousel />
        <MovieSwiper />
        <MovieSwiper />
        <MovieSwiper />
        <MovieSwiper />


        <Footer />
        </div>
    </div>
  )
}

export default Home
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

// const movies = [
//     {
//         title: "Inception",
//         image: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"
//     },
//     {
//         title: "Ramayana",
//         image: "https://i.redd.it/g2m9e7k2r3uh1.jpeg"
//     },
//     {
//         title: "Interstellar",
//         image: "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg"
//     },
//     {
//         title: "Doomsday",
//         image: "https://4kwallpapers.com/images/wallpapers/avengers-doomsday-2560x1080-26919.jpg"
//     }
// ];

const MovieCarousel = ({data = []}) => {
    return (
        <div className="px-5 md:px-10 py-6">
            <Swiper
                modules={[Autoplay, Navigation]}
                navigation
                loop={true}
                spaceBetween={20}
                slidesPerView={1}
                speed={700}
                autoplay={{
                    delay: 1000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}>
                { data.map((movie, index) => (
                    <SwiperSlide key={index}>
                        <div className="group relative h-72 w-full overflow-hidden rounded-xl bg-cover bg-center cursor-pointer" style={{ backgroundImage: `url(${movie.poster})` }}>
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                            <div className="absolute bottom-0 w-full p-5 text-center">
                                <p className="text-rose-400 text-xs uppercase tracking-[3px] mb-2">Featured</p>
                                <h2 className="text-white text-3xl md:text-5xl font-serif font-bold drop-shadow-lg">{movie.title}</h2>
                                <button className="mt-3 px-5 py-1.5 rounded-full border border-white/50 text-white text-sm hover:bg-rose-500 hover:border-rose-500 transition">Explore Now</button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
};

export default MovieCarousel;
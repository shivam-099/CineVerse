import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const movies = [
    {
        title: "Inception",
        image: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"
    },
    {
        title: "Ramayana",
        image: "https://i.redd.it/g2m9e7k2r3uh1.jpeg"
    },
    {
        title: "Interstellar",
        image: "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg"
    },
    {
        title: "Doomsday",
        image: "https://4kwallpapers.com/images/wallpapers/avengers-doomsday-2560x1080-26919.jpg"
    }
];

const MovieCarousel = () => {
    return (
        <div className="px-5 md:px-10 py-6">
            <Swiper
                modules={[Autoplay, Navigation]}
                navigation
                loop={true}
                spaceBetween={20}
                slidesPerView={1}
                autoplay={{
                    delay: 3000
                }}>
                { movies.map((movie, index) => (
                    <SwiperSlide key={index}>
                        <div className="h-72 w-full bg-cover bg-center rounded-lg flex items-end justify-center py-5" 
                        style={{ backgroundImage: `url(${movie.image})` }}>
                            <h2 className="text-4xl font-serif font-bold">{movie.title}</h2>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
};

export default MovieCarousel;
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const MovieSwiper = ({data = []}) => {
    return (
        <div className="px-5 md:px-10 py-6">

            <h2 className="text-white text-2xl font-bold mb-5">Trending Movies</h2>
            <Swiper
                modules={[Autoplay, Navigation]}
                navigation
                loop={true}
                spaceBetween={20}
                slidesPerView={2}
                speed={400}
                breakpoints={{
                    768: {
                        slidesPerView: 5
                    }
                }}
                autoplay={{
                    delay: 1000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}>

                { data.map((movie, index) => (
                    <SwiperSlide key={index}>
                        <div className="">
                            <img src={movie.poster} alt="" className="w-full h-64 object-cover rounded-xl transition-transform duration-300 hover:scale-105"/>
                            <h3 className="text-white mt-3 font-semibold">{movie.title}</h3>
                            <span className="text-white/50">{movie.release_year} &nbsp; &bull; &nbsp; {movie.type}</span>
                        </div>
                        
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
};

export default MovieSwiper;


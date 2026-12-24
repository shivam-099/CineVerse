import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

const movies = [
    {
        title: "Dune: Part Two",
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
    },
    {
        title: "Oppenheimer",
        image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
    },
    {
        title: "Doomsday",
        image: "https://4kwallpapers.com/images/wallpapers/avengers-doomsday-2560x1080-26919.jpg"
    },
    {
        title: "Interstellar",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        title: "Joker",
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
    },
    {
        title: "Inception",
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    },
    {
        title: "The Batman",
        image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
    },
    {
        title: "Oppenheimer",
        image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
    },
    {
        title: "Kalki",
        image: "https://preview.redd.it/a-to-z-everything-is-perfect-but-the-main-poster-of-indias-v0-kd16g2fvcywh1.jpeg?width=474&format=pjpg&auto=webp&s=0304d14ca61be9f079db4c61031959c6b89fd3b1"
    },
    {
        title: "Lord of the Rings",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZXkEnbOv5t3_lGm-VHDnza6L0n4oMCRIy_4UpA4SBpZWT1Z8hgZqgUlc&s=10"
    }
];

const MovieSwiper = () => {
    return (
        <div className="px-5 md:px-10 py-6">

            <h2 className="text-white text-2xl font-bold mb-5">Trending Movies</h2>
            <Swiper
                modules={[Autoplay, Navigation]}
                navigation
                loop={true}
                spaceBetween={20}
                slidesPerView={2}
                breakpoints={{
                    768: {
                        slidesPerView: 5
                    }
                }}
                autoplay={{
                    delay: 1000
                }}>
                { movies.map((movie, index) => (
                    <SwiperSlide key={index}>
                        <div className="">
                            <img src={movie.image} alt="" className="w-full h-64 object-cover rounded-xl transition-transform duration-300 hover:scale-105"/>
                            <h3 className="text-white mt-3 font-semibold">{movie.title}</h3>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
};

export default MovieSwiper;

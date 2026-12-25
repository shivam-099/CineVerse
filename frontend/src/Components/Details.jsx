import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { IoIosArrowBack } from "react-icons/io";
import {
  FiAlertCircle,
  FiBookmark,
  FiCheck,
  FiHeart,
  FiRefreshCw,
  FiShare2,
} from "react-icons/fi";
import {
  RiBuildingLine,
  RiCalendarLine,
  RiFilmLine,
  RiGlobalLine,
  RiMovie2Line,
  RiMovieAiLine,
  RiPlayFill,
  RiPriceTag3Line,
  RiStarFill,
  RiStarHalfFill,
  RiStarLine,
  RiTimeLine,
  RiUserStarLine,
} from "react-icons/ri";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const API_BASE = "http://127.0.0.1:8000/api/movies/";

const PREVIEW_MOVIE = {
  id: null,
  title: "Interstellar",
  director: "Christopher Nolan",
  duration: "2h 49m",
  genre: "Sci-Fi, Adventure, Drama",
  release_year: "2014",
  language: "English",
  studio: "Paramount Pictures",
  type: "Movie",
  rating: 8.7,
  description:
    "When Earth becomes uninhabitable in the future, a team of explorers undertakes the most important mission in human history: traveling through a newly discovered wormhole in space in an attempt to ensure humanity's survival.",
  cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain, Michael Caine, Matt Damon, Mackenzie Foy",
  poster:
    "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
};

const parseList = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const getInitials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "?";

const StarRating = ({ rating }) => {
  const numeric = Number(rating);
  if (!Number.isFinite(numeric) || numeric <= 0) return null;

  // Normalize 10-point ratings to a 5-star display
  const outOfFive = Math.min(5, Math.max(0, numeric / 2));
  const fullStars = Math.floor(outOfFive);
  const hasHalf = outOfFive - fullStars >= 0.35 && outOfFive - fullStars < 0.85;
  const adjustedFull = outOfFive - fullStars >= 0.85 ? fullStars + 1 : fullStars;
  const emptyStars = Math.max(0, 5 - adjustedFull - (hasHalf ? 1 : 0));

  return (
    <div
      className="flex items-center gap-1 text-rose-400"
      aria-label={`Rated ${numeric} out of 10`}
    >
      {Array.from({ length: adjustedFull }).map((_, i) => (
        <RiStarFill key={`f-${i}`} className="text-lg" />
      ))}
      {hasHalf && <RiStarHalfFill className="text-lg" />}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <RiStarLine key={`e-${i}`} className="text-lg text-white/25" />
      ))}
    </div>
  );
};

const DetailsSkeleton = () => (
  <div className="animate-pulse">
    <div className="relative h-56 w-full bg-white/5" />
    <div className="px-5 md:px-10 -mt-32 relative z-10 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 md:gap-10">
        <div className="w-56 sm:w-64 md:w-72 shrink-0 mx-auto md:mx-0 aspect-[2/3] rounded-2xl bg-[#1a1a1a] border border-white/10" />
        <div className="flex-1 space-y-5 pt-4 md:pt-12">
          <div className="h-5 w-40 rounded-full bg-white/10" />
          <div className="h-12 w-3/4 rounded-lg bg-white/10" />
          <div className="h-6 w-48 rounded bg-white/10" />
          <div className="flex gap-2">
            <div className="h-7 w-20 rounded-full bg-white/10" />
            <div className="h-7 w-24 rounded-full bg-white/10" />
            <div className="h-7 w-16 rounded-full bg-white/10" />
          </div>
          <div className="space-y-2.5 pt-2">
            <div className="h-4 w-full rounded bg-white/10" />
            <div className="h-4 w-11/12 rounded bg-white/10" />
            <div className="h-4 w-4/5 rounded bg-white/10" />
          </div>
          <div className="flex gap-3 pt-4">
            <div className="h-12 w-40 rounded-xl bg-rose-500/30" />
            <div className="h-12 w-44 rounded-xl bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Details = ({ movie: propMovie }) => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const stateMovie = location.state?.movie;
  const matchedStateMovie =
    stateMovie && (!id || String(stateMovie.id) === String(id))
      ? stateMovie
      : null;
  const directMovie = propMovie || matchedStateMovie || (!id ? PREVIEW_MOVIE : null);
  const isPreview = !propMovie && !matchedStateMovie && !id;
  const shouldFetch = Boolean(id && !propMovie && !matchedStateMovie);

  const [fetched, setFetched] = useState({ key: null, movie: null, error: "" });
  const [reloadTick, setReloadTick] = useState(0);
  const [relatedMovies, setRelatedMovies] = useState([]);
  const [failedPosterUrl, setFailedPosterUrl] = useState(null);

  const [inWatchlist, setInWatchlist] = useState(false);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchKey = shouldFetch ? `${id}:${reloadTick}` : null;

  useEffect(() => {
    if (!fetchKey || !id) return;
    const controller = new AbortController();

    fetch(`${API_BASE}${id}/`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "This title could not be found."
              : "Unable to load movie details right now."
          );
        }
        return response.json();
      })
      .then((data) => {
        setFetched({ key: fetchKey, movie: data, error: "" });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setFetched({
          key: fetchKey,
          movie: null,
          error: err.message || "Unable to connect to the server.",
        });
      });

    return () => controller.abort();
  }, [fetchKey, id]);

  const loading = shouldFetch && fetched.key !== fetchKey;
  const error = shouldFetch && fetched.key === fetchKey ? fetched.error : "";
  const movie = shouldFetch
    ? fetched.key === fetchKey
      ? fetched.movie
      : null
    : directMovie;
  const posterError = Boolean(movie?.poster && failedPosterUrl === movie.poster);

  const handleRetry = () => {
    setReloadTick((tick) => tick + 1);
  };

  useEffect(() => {
    if (!movie || isPreview) return;
    let active = true;
    fetch(API_BASE)
      .then((res) => (res.ok ? res.json() : []))
      .then((list) => {
        if (!active || !Array.isArray(list)) return;
        const filtered = list
          .filter((item) => String(item.id) !== String(movie.id))
          .slice(0, 5);
        setRelatedMovies(filtered);
      })
      .catch(() => {
        if (active) setRelatedMovies([]);
      });
    return () => {
      active = false;
    };
  }, [movie, isPreview]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const genres = useMemo(() => parseList(movie?.genre), [movie?.genre]);
  const castList = useMemo(() => parseList(movie?.cast), [movie?.cast]);

  const ratingValue = useMemo(() => {
    const num = Number(movie?.rating);
    return Number.isFinite(num) && num > 0 ? num.toFixed(1) : null;
  }, [movie?.rating]);

  const metadataItems = useMemo(() => {
    if (!movie) return [];
    return [
      { label: "Director", value: movie.director, icon: RiMovie2Line },
      { label: "Studio", value: movie.studio, icon: RiBuildingLine },
      { label: "Release Year", value: movie.release_year, icon: RiCalendarLine },
      { label: "Duration", value: movie.duration, icon: RiTimeLine },
      { label: "Language", value: movie.language, icon: RiGlobalLine },
      { label: "Format", value: movie.type || "Movie", icon: RiFilmLine },
      {
        label: "Genre",
        value: genres.length ? genres.join(", ") : null,
        icon: RiPriceTag3Line,
      },
      {
        label: "Rating",
        value: ratingValue ? `${ratingValue} / 10` : null,
        icon: RiStarFill,
      },
    ].filter((item) => item.value !== null && item.value !== undefined && item.value !== "");
  }, [movie, genres, ratingValue]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#101010] text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:fixed md:inset-y-0 md:left-0 md:w-64 z-30">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main className="w-full md:pl-64 min-h-screen bg-[#101010] text-white overflow-x-hidden">
        {loading && <DetailsSkeleton />}

        {!loading && error && (
          <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center mb-5">
              <FiAlertCircle className="text-rose-500 text-3xl" />
            </div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold mb-2">
              Unable to Load Title
            </h1>
            <p className="text-white/60 max-w-md mb-8">{error}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 transition font-medium cursor-pointer"
              >
                <FiRefreshCw />
                <span>Try Again</span>
              </button>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 transition text-white/80 hover:text-white"
              >
                <IoIosArrowBack />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && movie && (
          <>
            {/* Cinematic Backdrop Hero */}
            <div className="relative w-full">
              <div className="absolute inset-x-0 top-0 h-[440px] md:h-[520px] overflow-hidden pointer-events-none">
                {movie.poster && !posterError ? (
                  <img
                    src={movie.poster}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center scale-110 blur-xl opacity-35"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-rose-950/40 via-[#1a1a1a] to-[#101010]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-[#101010]/40" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#101010]/90 via-transparent to-[#101010]/50" />
              </div>

              {/* Top Action Bar */}
              <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10 pt-6 pb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleBack}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1a1a1a]/75 backdrop-blur border border-white/10 text-sm text-white/80 hover:text-white hover:border-rose-500/40 transition cursor-pointer"
                    aria-label="Go back"
                  >
                    <IoIosArrowBack className="text-base text-rose-500" />
                    <span>Back</span>
                  </button>

                  <Link
                    to="/"
                    className="md:hidden flex items-center gap-1.5 text-xl font-bold font-serif"
                  >
                    <RiMovieAiLine className="text-rose-500" />
                    <span>
                      Cine<span className="text-rose-500">Verse</span>
                    </span>
                  </Link>
                </div>

                <div className="flex items-center gap-2">
                  {isPreview && (
                    <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs tracking-wider uppercase bg-rose-500/15 border border-rose-500/40 text-rose-300">
                      Preview Data
                    </span>
                  )}
                  <button
                    onClick={() => setLiked((prev) => !prev)}
                    aria-label={liked ? "Remove from favorites" : "Add to favorites"}
                    aria-pressed={liked}
                    className={`w-10 h-10 rounded-xl backdrop-blur border flex items-center justify-center transition cursor-pointer ${liked
                        ? "bg-rose-500 border-rose-500 text-white"
                        : "bg-[#1a1a1a]/75 border-white/10 text-white/75 hover:text-white hover:border-rose-500/40"
                      }`}
                  >
                    <FiHeart className={liked ? "fill-current" : ""} />
                  </button>
                  <button
                    onClick={handleShare}
                    aria-label="Copy link to share"
                    className="inline-flex items-center gap-2 h-10 px-3.5 rounded-xl bg-[#1a1a1a]/75 backdrop-blur border border-white/10 text-sm text-white/75 hover:text-white hover:border-rose-500/40 transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <FiCheck className="text-emerald-400" />
                        <span className="hidden sm:inline text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <FiShare2 />
                        <span className="hidden sm:inline">Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hero Content */}
              <section className="relative z-10 max-w-6xl mx-auto px-5 md:px-10 pt-6 md:pt-10 pb-10">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                  {/* Poster Card */}
                  <div className="relative w-56 sm:w-64 md:w-72 lg:w-80 shrink-0 mx-auto md:mx-0 group">
                    <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-rose-600/30 via-transparent to-rose-400/20 blur-xl opacity-70 group-hover:opacity-100 transition duration-500" />
                    <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#1a1a1a] shadow-2xl">
                      {movie.poster && !posterError ? (
                        <img
                          src={movie.poster}
                          alt={`${movie.title} poster`}
                          onError={() => setFailedPosterUrl(movie.poster)}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#202020] to-[#121212]">
                          <RiMovieAiLine className="text-5xl text-rose-500/70 mb-3" />
                          <p className="font-serif text-lg text-white/70">
                            {movie.title}
                          </p>
                        </div>
                      )}
                      {movie.type && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest bg-black/65 backdrop-blur border border-white/15 text-rose-300">
                          {movie.type}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Primary Movie Details */}
                  <div className="flex-1 text-center md:text-left">
                    {/* Quick Meta Strip */}
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm text-white/65 mb-4">
                      {movie.release_year && (
                        <span className="inline-flex items-center gap-1.5">
                          <RiCalendarLine className="text-rose-400" />
                          {movie.release_year}
                        </span>
                      )}
                      {movie.duration && (
                        <span className="inline-flex items-center gap-1.5">
                          <RiTimeLine className="text-rose-400" />
                          {movie.duration}
                        </span>
                      )}
                      {movie.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <RiGlobalLine className="text-rose-400" />
                          {movie.language}
                        </span>
                      )}
                      {movie.studio && (
                        <span className="hidden sm:inline-flex items-center gap-1.5">
                          <RiBuildingLine className="text-rose-400" />
                          {movie.studio}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white drop-shadow-lg leading-tight">
                      {movie.title}
                    </h1>

                    {movie.director && (
                      <p className="mt-2.5 text-sm sm:text-base text-white/60">
                        Directed by{" "}
                        <span className="text-white font-medium">
                          {movie.director}
                        </span>
                      </p>
                    )}

                    {/* Rating Row */}
                    {ratingValue && (
                      <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-3">
                        <div className="inline-flex items-baseline gap-1 px-3.5 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/40">
                          <span className="text-2xl font-bold text-white leading-none">
                            {ratingValue}
                          </span>
                          <span className="text-xs text-rose-300/80">/ 10</span>
                        </div>
                        <StarRating rating={movie.rating} />
                        <span className="text-xs uppercase tracking-widest text-white/40">
                          CineVerse Score
                        </span>
                      </div>
                    )}

                    {/* Genre Pills */}
                    {genres.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-2">
                        {genres.map((genre) => (
                          <span
                            key={genre}
                            className="px-3.5 py-1 rounded-full text-xs font-medium bg-[#1a1a1a]/90 border border-white/10 text-white/80 hover:border-rose-500/40 hover:text-rose-300 transition"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Synopsis */}
                    {movie.description && (
                      <p className="mt-6 max-w-2xl mx-auto md:mx-0 text-white/75 text-base leading-relaxed">
                        {movie.description}
                      </p>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3.5">
                      <Link
                        to="/play"
                        state={{ movie }}
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold shadow-lg shadow-rose-500/25 transition active:scale-[0.98]"
                      >
                        <RiPlayFill className="text-xl" />
                        <span>Watch Now</span>
                      </Link>

                      <button
                        onClick={() => setInWatchlist((prev) => !prev)}
                        aria-pressed={inWatchlist}
                        className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border font-medium transition cursor-pointer active:scale-[0.98] ${inWatchlist
                            ? "bg-rose-500/15 border-rose-500/50 text-rose-300"
                            : "bg-[#1a1a1a]/90 border-white/15 text-white/85 hover:bg-white/10 hover:border-white/30"
                          }`}
                      >
                        {inWatchlist ? (
                          <>
                            <FiCheck className="text-lg" />
                            <span>In Watchlist</span>
                          </>
                        ) : (
                          <>
                            <FiBookmark className="text-lg" />
                            <span>Add to Watchlist</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Cast & Movie Info Section */}
            <section className="max-w-6xl mx-auto px-5 md:px-10 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cast List */}
              <div className="lg:col-span-2 bg-[#1a1a1a]/70 border border-white/10 rounded-2xl p-6 md:p-7">
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="w-1 h-6 rounded-full bg-rose-500" />
                  <RiUserStarLine className="text-rose-400 text-xl" />
                  <h2 className="text-xl font-bold tracking-wide">Top Cast</h2>
                </div>

                {castList.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {castList.map((actor) => (
                      <div
                        key={actor}
                        className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#101010]/70 border border-white/5 hover:border-rose-500/35 transition group"
                      >
                        <div className="w-11 h-11 shrink-0 rounded-full bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-400 font-semibold text-sm group-hover:bg-rose-500/25 transition">
                          {getInitials(actor)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-white font-medium truncate">
                            {actor}
                          </p>
                          <p className="text-xs text-white/40">Cast Member</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/45 text-sm">
                    Cast information is not available for this title yet.
                  </p>
                )}
              </div>

              {/* Specifications Panel */}
              <aside className="bg-[#1a1a1a]/70 border border-white/10 rounded-2xl p-6 md:p-7">
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="w-1 h-6 rounded-full bg-rose-500" />
                  <h2 className="text-xl font-bold tracking-wide">Details</h2>
                </div>

                <dl className="divide-y divide-white/5">
                  {metadataItems.map(({ label, value, icon: Icon }) => (
                    <div
                      key={label}
                      className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                    >
                      <dt className="inline-flex items-center gap-2 text-sm text-white/50 shrink-0">
                        <Icon className="text-rose-400/80" />
                        <span>{label}</span>
                      </dt>
                      <dd className="text-sm text-white/90 text-right font-medium">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </section>

            {/* Related Titles */}
            {relatedMovies.length > 0 && (
              <section className="max-w-6xl mx-auto px-5 md:px-10 py-8">
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="w-1 h-6 rounded-full bg-rose-500" />
                  <h2 className="text-xl md:text-2xl font-bold">
                    More on Cine<span className="text-rose-500">Verse</span>
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                  {relatedMovies.map((item, index) => (
                    <Link
                      key={item.id ?? index}
                      to={`/details/${item.id}`}
                      state={{ movie: item }}
                      className="group block"
                    >
                      <div className="aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a]">
                        <img
                          src={item.poster}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="text-white mt-3 font-semibold text-sm truncate group-hover:text-rose-400 transition">
                        {item.title}
                      </h3>
                      <p className="text-white/50 text-xs mt-0.5">
                        {item.release_year}
                        {item.type ? ` • ${item.type}` : ""}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <Footer />
          </>
        )}
      </main>
    </div>
  );
};

export default Details;

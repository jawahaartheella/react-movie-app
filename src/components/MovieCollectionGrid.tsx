import Link from "next/link";

export interface SavedMovieItem {
    id: number | string;
    movie_id: number;
    title?: string | null;
    poster_path?: string | null;
}

interface MovieCollectionGridProps {
    movies: SavedMovieItem[];
    accent?: "purple" | "pink";
}

export default function MovieCollectionGrid({
    movies,
    accent = "purple",
}: MovieCollectionGridProps) {
    const hoverBorder =
        accent === "pink"
            ? "hover:border-pink-500/50"
            : "hover:border-[#AB8BFF]/50";

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {movies.map((movie) => {
                const posterUrl = movie.poster_path
                    ? movie.poster_path.startsWith("http")
                        ? movie.poster_path
                        : `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
                    : "/no-movie.png";

                return (
                    <Link
                        key={movie.id ?? movie.movie_id}
                        href={`/movie/${movie.movie_id}`}
                        className={`group bg-dark-100/90 border border-light-100/10 ${hoverBorder} p-3 rounded-2xl shadow-inner shadow-light-100/5 transition-all flex flex-col`}
                    >
                        <div className="relative overflow-hidden rounded-xl bg-dark-100 aspect-2/3">
                            <img
                                src={posterUrl}
                                alt={movie.title || "Movie poster"}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <h3
                            title={movie.title || "Untitled Movie"}
                            className="mt-3 text-sm font-bold text-white line-clamp-1 group-hover:text-light-100 transition-colors"
                        >
                            {movie.title || "Untitled Movie"}
                        </h3>
                    </Link>
                );
            })}
        </div>
    );
}

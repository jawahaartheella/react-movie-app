'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import { useDebounce } from "react-use";

import { Movie } from "../types";

import { getTrendingMovies, updateSearchCount } from "../lib/actions";
import { loadMovies } from "../lib/tmdb";

import Search from "../components/Search";
import Spinner from "../components/Spinner";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [moviesList, setMoviesList] = useState<Movie[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [debounceSearchTerm, setDebounceSearchTerm] = useState('');

  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const data = await loadMovies(query);

      if (data.Response === 'False') {
        setErrorMessage(data.Error || 'Failed to fetch movies');
        setMoviesList([]);
        return;
      }

      setMoviesList(data.results || []);

      if (query && query.trim().length >= 3 && data.results && data.results.length > 0) {
        await updateSearchCount(query, data.results[0]);
      }
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();
      if (movies) {
        setTrendingMovies(movies);
      }
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
    }
  };

  useDebounce(() => {
    const trimmed = searchTerm.trim();
    if (trimmed.length === 0) {
      setDebounceSearchTerm('')
    } else if (trimmed.length >= 3) {
      setDebounceSearchTerm(searchTerm)
    }
  }, 800, [searchTerm]);

  useEffect(() => {
    fetchMovies(debounceSearchTerm);
  }, [debounceSearchTerm]);

  useEffect(() => {
    fetchTrendingMovies();
  }, []);

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <Navbar></Navbar>
        <header>
          <img src="/hero.png" alt="Hero banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You&apos;ll Enjoy Without the Hassle
          </h1>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.movie_id || index}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_path} alt={movie.title || 'Trending movie'} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="all-movies">
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {moviesList.map((movie, index) => (
                <Link href={`/movie/${movie.id}`} key={movie.id || index}>
                  <MovieCard movie={movie} />
                </Link>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

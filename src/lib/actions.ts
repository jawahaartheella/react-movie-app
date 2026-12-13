"use server";

import { Movie, TrendingMovie } from "../types";
import { sql } from "./db";

export async function updateSearchCount(searchTerm: string, movie: Movie) {
    try {
        const formattedTerm = searchTerm.toLowerCase().trim();

        await sql`
            INSERT INTO trending_searches(search_term, title, count, movie_id, poster_path) 
            VALUES (
                ${formattedTerm},
                ${movie.title},
                1,
                ${movie.id},
                ${`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            )
            ON CONFLICT(search_term)
            DO UPDATE SET count = trending_searches.count + 1
        `;
    } catch (error) {
        console.error("Error updating the search count in PostgreSQL: ", error);
    }
}

export async function getTrendingMovies(): Promise<TrendingMovie[]> {
    try {
        const movies = await sql`
            SELECT title, movie_id, poster_path, SUM(count)::int AS count
            FROM trending_searches
            GROUP BY title, movie_id, poster_path
            ORDER BY count DESC
            LIMIT 5
        `;
        return movies as unknown as TrendingMovie[];
    } catch (error) {
        console.error("Error fetching trending movies: ", error);
        return [];
    }
}

export async function findIfLiked(movieId: number, userId: string): Promise<boolean> {
    try {
        if (!userId) return false;

        const res = await sql`
            SELECT EXISTS (
                SELECT 1
                FROM liked_movies
                WHERE user_id = ${userId} AND movie_id = ${movieId}
            ) AS is_liked
        `;

        return res[0].is_liked ?? false;
    } catch (error) {
        console.error("Error checking if movie is liked: ", error);
        return false;
    }
}

export async function addLike(movie: Movie, userId: string): Promise<any> {
    try {
        if (!userId) return false;
        await sql`
            INSERT INTO liked_movies(movie_id, user_id, title, poster_path)
            VALUES(
                ${movie.id},
                ${userId},
                ${movie.title},
                ${movie.poster_path}
            )
            ON CONFLICT (user_id, movie_id) DO NOTHING
        `
    } catch (error) {
        console.error("Error liking the movie: ", error);
    }
}

export async function removeLike(movieId: number, userId: string): Promise<any> {
    try {
        if (!userId) return false;

        await sql`
            DELETE FROM liked_movies
            WHERE movie_id=${movieId} AND user_id=${userId}
        `
    } catch (error) {
        console.error("Error disliking the movie: ", error);
    }
}

export async function findIfSaved(movieId: number, userId: string): Promise<boolean> {
    try {
        if (!userId) return false;

        const res = await sql`
            SELECT EXISTS (
                SELECT 1
                FROM saved_movies
                WHERE user_id = ${userId} AND movie_id = ${movieId}
            ) AS is_saved
        `;

        return res[0].is_saved ?? false;
    } catch (error) {
        console.error("Error checking if movie is in watchlist: ", error);
        return false;
    }
}

export async function addToWatchlist(movie: Movie, userId: string): Promise<any> {
    try {
        if (!userId) return false;
        await sql`
            INSERT INTO saved_movies(movie_id, user_id, title, poster_path)
            VALUES(
                ${movie.id},
                ${userId},
                ${movie.title},
                ${movie.poster_path}
            )
            ON CONFLICT (user_id, movie_id) DO NOTHING
        `
    } catch (error) {
        console.error("Error adding movie to watchlist: ", error);
    }
}

export async function removeFromWatchlist(movieId: number, userId: string): Promise<any> {
    try {
        if (!userId) return false;

        await sql`
            DELETE FROM saved_movies
            WHERE movie_id=${movieId} AND user_id=${userId}
        `
    } catch (error) {
        console.error("Error removing movie from watchlist: ", error);
    }
}

export async function getLikedMovies(userId: string) {
    try {
        if (!userId) return [];

        const res = await sql`
            SELECT * FROM liked_movies
            WHERE user_id=${userId}
            ORDER BY created_at DESC
        `

        return res
    } catch (error) {
        console.error("Error fetching liked movies: ", error);
        return [];
    }
}

export async function getWatchlist(userId: string) {
    try {
        if (!userId) return [];

        const res = await sql`
            SELECT * FROM saved_movies
            WHERE user_id=${userId}
            ORDER BY created_at DESC
        `;

        return res;
    } catch (error) {
        console.error("Error fetching watchlist: ", error);
        return [];
    }
}



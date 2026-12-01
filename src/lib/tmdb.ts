"use server"

import dns from "node:dns";

// Prioritize IPv4 to prevent ECONNRESET on networks with unstable IPv6 routing
// Forces Node.js to resolve IPv4 addresses first, eliminating ECONNRESET
dns.setDefaultResultOrder("ipv4first");

const API_BASE_URL = "https://api.tmdb.org/3";

const API_KEY = process.env.TMDB_API_KEY;

const API_OPTIONS = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${API_KEY}`,
    },
};

export async function loadMovies(query = '') {
    const endPoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const response = await fetch(endPoint, API_OPTIONS);

    if (!response.ok) {
        throw new Error('Error fetching the movies');
    }

    const data = await response.json();

    return data;
}

export async function getMovieDetails(id: number | string): Promise<unknown> {
    const url = `${API_BASE_URL}/movie/${id}?language=en-US&append_to_response=credits`;

    const res = await fetch(url, API_OPTIONS);

    if (!res.ok) {
        throw new Error("Failed to fetch movie details");
    }

    return res.json();
}
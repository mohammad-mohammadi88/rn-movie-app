import type { Movie, MovieDetails } from "@/interfaces/interfaces";
import TMDB_CONFIG from "./client";

const getMovies = async ({ query }: { query: string }): Promise<Movie[]> => {
    const endpoint = query
        ? "search/movie?query=" + encodeURIComponent(query)
        : "discover/movie?sort_by=popularity.desc";

    const response = await fetch(TMDB_CONFIG.BASE_URI + endpoint, {
        method: "GET",
        headers: TMDB_CONFIG.headers,
    });
    if (!response.ok)
        throw new Error("failed to load movies: " + response.statusText);

    return ((await response.json()) as { results: Movie[] }).results;
};

const getMovieDetail = async (
    movieId: number | string
): Promise<MovieDetails> => {
    const endpoint = `movie/${movieId}`;
    const response = await fetch(TMDB_CONFIG.BASE_URI + endpoint, {
        method: "GET",
        headers: TMDB_CONFIG.headers,
    });
    if (!response.ok)
        throw new Error("failed to load movie detail: " + response.statusText);

    return await response.json();
};

export default {
    getMovieDetail,
    getMovies,
};

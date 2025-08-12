import AsyncStorage from "@react-native-async-storage/async-storage";

import type { Movie } from "@/interfaces/interfaces";

const key = "savedMovies";
const getSavedMovies = async (): Promise<Movie[]> => {
    try {
        const movies = await AsyncStorage.getItem(key);
        return movies ? JSON.parse(movies) : [];
    } catch (e) {
        console.log(e);
        throw new Error(
            e instanceof Error
                ? e.message
                : "unexpected error happend while getting saved movies"
        );
    }
};

const storeSavedMovie = async (movie: Movie): Promise<true | void> => {
    try {
        const prevMovies = (await getSavedMovies()) ?? [];
        if (prevMovies.find((prev) => prev.id === movie.id)) return;
        prevMovies.push(movie);
        await AsyncStorage.setItem(key, JSON.stringify(prevMovies));
        return true;
    } catch (e) {
        console.log(e);
        throw new Error(
            e instanceof Error
                ? e.message
                : "unexpected error happend while saving movies"
        );
    }
};

export default {
    getSavedMovies,
    storeSavedMovie,
};

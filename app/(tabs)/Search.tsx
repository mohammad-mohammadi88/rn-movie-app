import { useEffect, useState, type FC } from "react";
import { Text } from "react-native";

import { appwriteApi, movieApi } from "@/api";
import {
    HandleMovies,
    MoviesWrapper,
    SearchBar,
    ShowMovies,
} from "@/Components";
import useFetch from "@/hooks/useFetch";
import { type Movie } from "@/interfaces/interfaces";

const search: FC = () => {
    const [query, setQuery] = useState<string>("");
    const {
        data: movies,
        error,
        loading,
        refetch: loadMovies,
        reset,
    } = useFetch<Movie[]>(() => movieApi.getMovies({ query }), false);

    useEffect(() => {
        const timer = setTimeout(async () => {
            if (!query.trim()) return reset();
            await loadMovies();
        }, 500);
        return () => clearTimeout(timer);
    }, [query]);

    useEffect(() => {
        const uplate = async () => {
            if (movies?.length && movies?.[0])
                await appwriteApi.updateSearchCount(query.trim(), movies?.[0]);
        };
        uplate();
    }, [movies]);

    return (
        <MoviesWrapper>
            <SearchBar
                value={query}
                onChangeText={setQuery}
                placeholder="Search movies..."
                autoFocus
            />
            <HandleMovies error={error} loading={loading}>
                {query.trim() && (
                    <>
                        <Text className="text-white mt-5 text-lg flex-row">
                            Search Results for{" "}
                            <Text className="text-darkAccent">
                                {query.trim()}
                            </Text>
                        </Text>
                        <ShowMovies movies={movies ?? []} />
                    </>
                )}
            </HandleMovies>
        </MoviesWrapper>
    );
};

export default search;

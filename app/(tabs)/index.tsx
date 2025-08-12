import { useRouter } from "expo-router";
import type { FC } from "react";
import { FlatList, Text, View } from "react-native";

import { appwriteApi, movieApi } from "@/api";
import {
    HandleMovies,
    MoviesWrapper,
    SearchBar,
    ShowMovies,
    TrendingMovieCard,
} from "@/Components";
import useFetch from "@/hooks/useFetch";
import type { Movie, TrendingMovie } from "@/interfaces/interfaces";

const Index: FC = () => {
    const router = useRouter();
    const {
        data: movies,
        error,
        loading,
    } = useFetch<Movie[]>(() => movieApi.getMovies({ query: "" }));
    const { data: trendingMovies } = useFetch<TrendingMovie[]>(
        appwriteApi.getTrendingMovies
    );

    return (
        <MoviesWrapper>
            <SearchBar
                placeholder="Search for a movie"
                onPress={() => router.navigate("/Search")}
            />
            {trendingMovies?.length && (
                <>
                    <Text className="text-lg font-bold mt-5 mb-3 text-white">
                        Trending Movies
                    </Text>
                    <FlatList
                        className="pr-2 pl-2"
                        ItemSeparatorComponent={() => <View className="w-2" />}
                        horizontal
                        data={trendingMovies ?? []}
                        renderItem={({ item, index }) => (
                            <TrendingMovieCard movie={item} index={index} />
                        )}
                    />
                </>
            )}
            <HandleMovies error={error} loading={loading}>
                <Text className="text-lg font-bold mt-10 mb-3 text-white">
                    Latest Movies
                </Text>
                <ShowMovies movies={movies ?? []} />
            </HandleMovies>
        </MoviesWrapper>
    );
};

export default Index;

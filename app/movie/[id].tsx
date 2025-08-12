import { useLocalSearchParams } from "expo-router";
import { type FC } from "react";
import { View } from "react-native";

import { movieApi } from "@/api";
import { HandleMovies, MovieDetail } from "@/Components";
import useFetch from "@/hooks/useFetch";
import type { MovieDetails } from "@/interfaces/interfaces";

const movieDetailPage: FC = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const {
        data: movie,
        loading,
        error,
    } = useFetch<MovieDetails>(() => movieApi.getMovieDetail(id));
    return (
        <View className="bg-primary flex-1">
            <View>
                <HandleMovies error={error} loading={loading}>
                    {movie && <MovieDetail {...movie} />}
                </HandleMovies>
            </View>
        </View>
    );
};

export default movieDetailPage;

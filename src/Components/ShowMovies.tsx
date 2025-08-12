import type { FC } from "react";
import { FlatList, Text, View } from "react-native";

import type { Movie } from "@/interfaces/interfaces";
import MovieCard from "./MovieCard";

interface Props {
    movies: Movie[];
}

const ShowMovies: FC<Props> = ({ movies }) => (
    <FlatList
        data={movies}
        className="pb-20"
        renderItem={({ item }) => <MovieCard {...item} />}
        numColumns={3}
        scrollEnabled={false}
        ListEmptyComponent={
            <View>
                <Text className="text-text text-center mt-5">
                    no movies found
                </Text>
            </View>
        }
    />
);

export default ShowMovies;

import { useEffect, useState, type FC } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { MoviesWrapper, ShowMovies } from "@/Components";
import { Movie } from "@/interfaces/interfaces";
import storage from "@/utils/storage";

const saved: FC = () => {
    const [savedMovies, setSavedMovies] = useState<Movie[] | undefined>(
        undefined
    );
    const [isReady, setIsReady] = useState<boolean>(false);
    useEffect(() => {
        const getSavedMovies = async () => {
            setSavedMovies(await storage.getSavedMovies());
            setIsReady(true);
        };

        getSavedMovies();
    }, []);
    return (
        <MoviesWrapper>
            {isReady ? (
                <>
                    {!savedMovies?.length ? (
                        <View className="flex-1 justify-center items-center">
                            <Text className="text-white text-xl text-center font-bold mt-5">
                                You have not saved any movies yet
                            </Text>
                        </View>
                    ) : (
                        <>
                            <Text className="text-lg font-bold mt-10 mb-3 text-white">
                                Saved Movies
                            </Text>
                            <ShowMovies movies={savedMovies} />
                        </>
                    )}
                </>
            ) : (
                <ActivityIndicator
                    size={50}
                    className="self-center mt-10"
                    color="#00f"
                />
            )}
        </MoviesWrapper>
    );
};

export default saved;

import { useEffect, useState, type FC } from "react";
import {
    Image,
    ImageSourcePropType,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { icons, images } from "@/constants";
import type { MovieDetails } from "@/interfaces/interfaces";
import imageUriGenerator from "@/utils/imageUriGenerator";
import clsx from "clsx";
import { useRouter } from "expo-router";

interface Props {
    label: string;
    value: string | number | null;
    className?: string;
}
const MovieInfo: FC<Props> = ({ className, label, value }) =>
    value ? (
        <View className={clsx("mt-3", className)}>
            <Text className="text-text font-medium">{label}</Text>
            <Text className="text-white font-bold">{value}</Text>
        </View>
    ) : null;

const MovieDetail: FC<MovieDetails> = ({
    poster_path: uri,
    title,
    genres,
    vote_average,
    vote_count,
    revenue,
    budget,
    runtime,
    release_date,
    overview,
    production_companies,
}) => {
    const [image, setImage] = useState<ImageSourcePropType>();
    useEffect(() => {
        setImage(uri ? { uri: imageUriGenerator(uri) } : images.sampleMovie);
    }, []);
    const router = useRouter();

    const year = release_date.split("-")[0];
    const vote = Math.round(vote_average * 10) / 10;
    return (
        <View className="h-full">
            <ScrollView contentContainerClassName="pb-20">
                <Image
                    source={image}
                    onError={() => setImage(images.sampleMovie)}
                    className="w-screen h-[550px] z-1"
                    resizeMode="stretch"
                />
                <View className="p-4 items-start">
                    <Text className="text-white text-xl font-bold">
                        {title}
                    </Text>
                    <View className="flex-row items-center mb-2 gap-x-2">
                        <Text className="text-text">{year}</Text>
                        <Text className="text-text">{runtime}m</Text>
                    </View>
                    <View className="flex-row items-center rounded bg-ratingBox gap-x-2 p-1">
                        <Image source={icons.star} className="size-4" />
                        <Text className="text-white font-bold">
                            {vote} | 10
                        </Text>
                        <Text className="text-accentText text-sm font-medium">
                            ({vote_count} votes)
                        </Text>
                    </View>
                    <MovieInfo label="Overview" value={overview} />
                    <MovieInfo
                        label="Genres"
                        value={genres.map((c) => c.name).join(" - ") || "N/A"}
                    />
                    <View className="flex-row">
                        <MovieInfo
                            label="Budget"
                            value={
                                budget &&
                                `$${Math.round(budget / 1_000_000)} millon`
                            }
                            className="w-1/2"
                        />
                        <MovieInfo
                            label="Revenue"
                            value={
                                revenue &&
                                `$${Math.round(revenue / 1_000_000)} millon`
                            }
                            className="w-1/2"
                        />
                    </View>
                    <MovieInfo
                        label="Product Componies"
                        value={
                            production_companies
                                .map((p) => p.name)
                                .join(" - ") || "N/A"
                        }
                    />
                </View>
            </ScrollView>
            <TouchableOpacity
                onPress={() => router.push("/")}
                className="bg-darkAccent left-0 right-0 flex-row justify-center items-center absolute bottom-5 rounded-lg w-full p-5"
            >
                <Image
                    className="rotate-180 mt-0.5 mr-1"
                    tintColor={"#ffffff"}
                    source={icons.arrow}
                />
                <Text className=" font-semibold text-white">Go back</Text>
            </TouchableOpacity>
        </View>
    );
};

export default MovieDetail;

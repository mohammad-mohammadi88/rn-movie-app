import { Link } from "expo-router";
import { useState, type FC } from "react";
import {
    Image,
    ImageSourcePropType,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { icons, images } from "@/constants";
import type { Movie } from "@/interfaces/interfaces";
import imageUriGenerator from "@/utils/imageUriGenerator";
import storage from "@/utils/storage";

const MovieCard: FC<Movie> = (movie) => {
    const {
        poster_path,
        title,
        id,
        vote_average,
        original_language,
        release_date,
    } = movie;
    const [image, setImage] = useState<ImageSourcePropType>({
        uri: imageUriGenerator(poster_path),
    });

    const vote = Math.round(vote_average * 5) / 10;
    const year = release_date?.split("-")[0];

    return (
        <Link
            href={{
                pathname: "/movie/[id]",
                params: { id },
            }}
            asChild
        >
            <TouchableOpacity
                className="w-1/3 p-3"
                onPress={async () => await storage.storeSavedMovie(movie)}
            >
                <Image
                    source={image}
                    className="w-full h-52 rounded-lg z-10"
                    resizeMode="cover"
                    onError={() => setImage(images.sampleMovie)}
                />
                <Text className="text-white mt-2" numberOfLines={1}>
                    {title}
                </Text>
                <View className="flex-row my-1 justify-start space-x-2 items-center">
                    <Image source={icons.star} className="size-4" />
                    <Text className="text-white pl-1 text-sm">{vote}</Text>
                </View>
                <View className="flex-row justify-between">
                    <Text className="text-xs text-text">{year}</Text>
                    <Text className="text-xs text-text">
                        {original_language}
                    </Text>
                </View>
            </TouchableOpacity>
        </Link>
    );
};

export default MovieCard;

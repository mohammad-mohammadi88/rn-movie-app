import MaskedView from "@react-native-masked-view/masked-view";
import { Link } from "expo-router";
import { useState, type FC } from "react";
import {
    Image,
    ImageSourcePropType,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { images } from "@/constants";
import type { TrendingCardProps } from "@/interfaces/interfaces";
import imageUriGenerator from "@/utils/imageUriGenerator";

const TrendingMovieCard: FC<TrendingCardProps> = ({
    index,
    movie: { movie_id: id, poster_url: uri, title },
}) => {
    const [image, setImage] = useState<ImageSourcePropType>({
        uri: imageUriGenerator(uri),
    });
    return (
        <Link
            href={{
                pathname: "/movie/[id]",
                params: { id },
            }}
            asChild
        >
            <TouchableOpacity className="w-40 relative pr-6">
                <Image
                    source={image}
                    className="w-full relative h-56 rounded-lg overflow-hidden"
                    resizeMode="cover"
                    onError={() => setImage(images.sampleMovie)}
                />
                <View className="absolute bottom-7 -left-4">
                    <MaskedView
                        maskElement={
                            <Text className="text-white text-6xl font-black">
                                {index + 1}
                            </Text>
                        }
                    >
                        <Image
                            className="size-14"
                            resizeMode="cover"
                            source={images.rankingGradient}
                        />
                    </MaskedView>
                </View>
                <Text
                    className="text-base mt-2 text-secondaryText"
                    numberOfLines={1}
                >
                    {title}
                </Text>
            </TouchableOpacity>
        </Link>
    );
};

export default TrendingMovieCard;

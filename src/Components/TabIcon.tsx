import clsx from "clsx";
import type { FC } from "react";
import { Image, ImageBackground, Text, View } from "react-native";

import { icons, images } from "@/constants";
import type { IconsType } from "@/constants/icons";

interface Props {
    icon: IconsType;
    name?: string;
    focused: boolean;
}

const TabIcon: FC<Props> = ({ icon, name, focused }) =>
    focused ? (
        <ImageBackground
            className={clsx(
                "justify-center items-center flex-row w-full rounded-full overflow-hidden",
                "min-h-16 mt-4 min-w-36"
            )}
            source={images.highlight}
        >
            <Image
                source={icons[icon]}
                tintColor="#151312"
                className="size-5"
            />
            <Text className="text-secondary text-base capitalize font-semibold ml-2">
                {name ?? icon}
            </Text>
        </ImageBackground>
    ) : (
        <View className="size-full mt-4 justify-center items-center">
            <Image
                source={icons[icon]}
                tintColor="#A8B5DB"
                className="size-5"
            />
        </View>
    );

export default TabIcon;

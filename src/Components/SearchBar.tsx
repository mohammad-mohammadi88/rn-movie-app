import { memo, type FC } from "react";
import { Image, TextInput, TextInputProps, View } from "react-native";

import { icons } from "@/constants";

interface Props extends TextInputProps {
    placeholder: string;
}

const SearchBar: FC<Props> = (props) => (
    <View className="w-full flex-row items-center rounded-full px-5 py-4">
        <Image
            source={icons.search}
            className="size-5"
            resizeMode="contain"
            tintColor={"#ab8bff"}
        />
        <TextInput
            className="flex-1 ml-2 text-text"
            clearButtonMode="always"
            placeholderTextColor={"#a8b5db"}
            {...props}
        />
    </View>
);

export default memo(SearchBar);

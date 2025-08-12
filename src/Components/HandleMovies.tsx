import type { FC, ReactNode } from "react";
import { ActivityIndicator, Text } from "react-native";

interface Props {
    loading: boolean;
    error: Error | null;
    children: ReactNode;
}

const HandleMovies: FC<Props> = ({ children, error, loading }) => (
    <>
        {loading ? (
            <ActivityIndicator
                size={50}
                className="self-center mt-10"
                color="#00f"
            />
        ) : error ? (
            <Text className="mt-10 text-white text-center text-xl">
                Error: {error?.message}
            </Text>
        ) : (
            children
        )}
    </>
);

export default HandleMovies;

import { Stack } from "expo-router";
import type { FC } from "react";
import { StatusBar } from "react-native";
import "../globals.css";

const RootLayout: FC = () => (
    <>
        <StatusBar hidden />
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
                name="movie/[id]"
                options={{
                    presentation: "formSheet",
                }}
            />
        </Stack>
    </>
);

export default RootLayout;

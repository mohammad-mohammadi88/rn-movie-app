import { TabIcon } from "@/Components";
import { Tabs } from "expo-router";
import type { FC } from "react";

const Layout: FC = () => {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    backgroundColor: "#0f0D23",
                    height: 52,
                    borderRadius: 50,
                    position: "absolute",
                    borderColor: "#0f0D23",
                    overflow: "hidden",
                    marginBottom: 26,
                    marginHorizontal: 20,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon="home" />
                    ),
                }}
            />
            <Tabs.Screen
                name="Search"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon="search" />
                    ),
                }}
            />
            <Tabs.Screen
                name="Saved"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon="saved" />
                    ),
                }}
            />
        </Tabs>
    );
};

export default Layout;

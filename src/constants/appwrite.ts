type Config = Record<
    "projectId" | "endpoint" | "databaseId" | "collectionId",
    string
>;
export const appwriteConfig: Config = {
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
    collectionId: process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!,
    databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!,
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
};

export interface CollectonAttrs {
    searchTerm: string;
    count: number;
    poster_url: string;
    title: string;
    movie_id: number;
}

export const collectionAttrs = {
    count: "count",
    movie_id: "movie_id",
    poster_url: "poster_url",
    searchTerm: "searchTerm",
    title: "title",
} as const;

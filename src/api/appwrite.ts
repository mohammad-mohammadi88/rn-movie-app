import { ID, Query } from "react-native-appwrite";

import {
    appwriteConfig,
    collectionAttrs,
    CollectonAttrs,
} from "@/constants/appwrite";
import type { Movie, TrendingMovie } from "@/interfaces/interfaces";
import appwrite from "@/utils/appwrite";
import imageUriGenerator from "@/utils/imageUriGenerator";

const databaseId = appwriteConfig.databaseId;
const collectionId = appwriteConfig.collectionId;

const updateSearchCount = async (query: string, movie: Movie) => {
    try {
        const result = await appwrite.database.listDocuments(
            databaseId,
            collectionId,
            [Query.equal(collectionAttrs.searchTerm, query)]
        );
        if (result.documents.length > 0) {
            const existingMovie = result.documents[0];
            await appwrite.database.updateDocument(
                databaseId,
                collectionId,
                existingMovie.$id,
                {
                    count: existingMovie.count + 1,
                }
            );
        } else {
            const newData: CollectonAttrs = {
                count: 1,
                movie_id: movie.id,
                poster_url: imageUriGenerator(movie.poster_path),
                searchTerm: query,
                title: movie.title,
            };
            await appwrite.database.createDocument(
                databaseId,
                collectionId,
                ID.unique(),
                newData
            );
        }
    } catch (err) {
        console.log(err);
        throw err;
    }
};

const getTrendingMovies = async (): Promise<TrendingMovie[]> => {
    try {
        const result = await appwrite.database.listDocuments(
            databaseId,
            collectionId,
            [Query.limit(5), Query.orderDesc("count")]
        );
        return result.documents as unknown as TrendingMovie[];
    } catch (error) {
        console.log(error);
        throw new Error(
            error instanceof Error ? error.message : "unexpected error"
        );
    }
};

const appwriteApi = {
    getTrendingMovies,
    updateSearchCount,
};
export default appwriteApi;

import { Client, Databases } from "react-native-appwrite";

import { appwriteConfig } from "@/constants/appwrite";

const client = new Client()
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId);

const database = new Databases(client);

export default {
    client,
    database,
};

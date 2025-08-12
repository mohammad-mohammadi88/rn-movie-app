const token = process.env.EXPO_PUBLIC_API_KEY;
const TMDB_CONFIG = {
    BASE_URI: "https://api.themoviedb.org/3/",
    API_KEY: token,
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`,
    },
};
export default TMDB_CONFIG;

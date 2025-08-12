const imageUriGenerator = (uri?: string) =>
    uri
        ? `https://image.tmdb.org/t/p/w500${uri}`
        : "https://static.vecteezy.com/system/resources/previews/000/251/600/non_2x/movie-night-poster-mockup-vector.jpg";
export default imageUriGenerator;

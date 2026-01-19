const API_KEY = "29e76068";
const BASE_URL = "http://www.omdbapi.com/"

// Search queries for popular movie genres to fetch variety
const POPULAR_SEARCHES = ["Inception", "Avatar", "Interstellar", "The Matrix", "Titanic"];

export const getPopularMovies = async () => {
    try {
        const moviesPromises = POPULAR_SEARCHES.map(query => 
            fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`).then(res => res.json())
        );
        const results = await Promise.all(moviesPromises);
        
        // Extract first result from each search and filter out errors
        const movies = results
            .filter(result => result.Search && result.Search.length > 0)
            .map(result => result.Search[0])
            .filter(movie => movie.Poster !== "N/A");
        
        return movies;
    } catch (err) {
        console.error("Error fetching popular movies:", err);
        return [];
    }
};

export const searchMovies = async (query) => {
    try {
        const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
        const data = await response.json();
        return data.Search || [];
    } catch (err) {
        console.error("Error searching movies:", err);
        return [];
    }
};


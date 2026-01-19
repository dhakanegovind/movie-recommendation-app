import "../css/MovieCard.css"
import { useState, useEffect } from "react";

function MovieCard({movie}) {
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const savedFavorites = localStorage.getItem('favorites');
        if (savedFavorites) {
            const favorites = JSON.parse(savedFavorites);
            setIsFavorite(favorites.some(fav => fav.imdbID === movie.imdbID));
        }
    }, [movie.imdbID]);

    function onFavoriteClick() {
        const savedFavorites = localStorage.getItem('favorites');
        let favorites = savedFavorites ? JSON.parse(savedFavorites) : [];
        
        if (isFavorite) {
            favorites = favorites.filter(fav => fav.imdbID !== movie.imdbID);
        } else {
            favorites.push(movie);
        }
        
        localStorage.setItem('favorites', JSON.stringify(favorites));
        setIsFavorite(!isFavorite);
    }

    return <div className = "movie-card">
        <div className="movie-poster">
            <img src = {movie.Poster} alt={movie.Title}></img>
            <div className="movie-overlay">
                     <button className="favorite-btn" onClick={onFavoriteClick} style={{color: isFavorite ? 'red' : 'white'}}>
                         ♡
                     </button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
        </div>
    </div>

}

export default MovieCard 
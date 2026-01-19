import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import "../css/Favorites.css"

function Favorite(){
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const savedFavorites = localStorage.getItem('favorites');
        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        }
    }, []);

    if (favorites.length === 0) {
        return <div className="favorites-empty">
            <h2>No Favorite Movie Yet</h2>
            <p>Start adding your favorite movie </p>
            <Link to="/">Back to Home</Link>
        </div>
    }

    return <div className="favorites-container">
        <h2>Your Favorite Movies</h2>
        <Link to="/">Back to Home</Link>
        <div className="movies-grid">
            {favorites.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
            ))}
        </div>
    </div>
}

export default Favorite
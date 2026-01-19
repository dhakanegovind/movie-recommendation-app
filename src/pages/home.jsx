import MovieCard from "../components/MovieCard";
import {useState,useEffect} from "react";
import { Link } from "react-router-dom";
import "../css/Home.css"
import { searchMovies,getPopularMovies } from "../services/api";

function Home() {
    const [searchQuery, setSearchQuery] = useState("")

    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            } catch (err) {
                console.log(err)
                setError("Failed to load ...")
            }
            finally {
                setLoading(false)
            }
        }

        loadPopularMovies()
    }, [])


    const handleSearch = async (e) =>{
        e.preventDefault()
        if (!searchQuery.trim()) return;
        
        setLoading(true);
        setError(null);
        try {
            const results = await searchMovies(searchQuery);
            setMovies(results);
        } catch (err) {
            console.error(err);
            setError("Failed to search movies");
        } finally {
            setLoading(false);
        }
        setSearchQuery("");
    };

    return (
        <div className="Home">
            <nav>
                <Link to="/favorite">Favorites</Link>
            </nav>
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search for movies ..." className="search-input"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>
            <div className="movies-grid">
                {movies.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
        </div>
    )
}

export default Home
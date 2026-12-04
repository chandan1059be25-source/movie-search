import './App.css';
import {useState} from "react";

const App = () => {
 const [result,setResult]=useState(null);
 const [error, setError]=useState(null);
 const [loading, setLoading]=useState(false);
  const [search, setSearch] = useState("");
 async function searchMovie(e){
    e.preventDefault();
    // Perform movie search logic here
    let apiKey="aa2b6d25";
    let url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(search)}`
    
    
    try{
      setLoading(true);
      const res=await fetch(url);
      if(!res.ok) throw new Error("MOvie not found");
      const data=await res.json();
      setResult(data);
      setLoading(false);

    }
    catch(err){
      setError(err.message);
      setLoading(false);
    }
    finally{
      setLoading(false);
    }
  
  }
  return (<>
  <div className="container">
    <h1>Movie Search</h1>
    <form onSubmit={searchMovie}>
      <input type="search" placeholder="Search for movies..." value={search} onChange={(e) => setSearch(e.target.value)}></input>
      <button type="submit">Search</button>
    </form>
    <div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {result && (
        <div>
          <h2>Search Results</h2>
          <ul>
            {result.Search.map((movie) => (
              <li key={movie.ID}>
                <h3>{movie.Title}</h3>
                <img src={movie.Poster} alt={movie.Title} />
                <p>Year: {movie.Year}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </div>

  
  
  </>  );
}
 
export default App;
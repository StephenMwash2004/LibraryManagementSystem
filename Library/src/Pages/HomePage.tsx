import { useEffect, useState } from "react";
import SearchBar from "../Components/SearchBar";
import BookGrid from "../Components/BookGrid";
import type { Genre } from "../types/book";

const API_URL = import.meta.env.VITE_API_URL;

function HomePage() {
  const [search, setSearch] = useState("");
  const [genreId, setGenreId] = useState("");
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loadingGenres, setLoadingGenres] = useState(true);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch(`${API_URL}/genres`);

        if (!response.ok) {
          throw new Error("Failed to fetch genres");
        }

        const data: Genre[] = await response.json();
        setGenres(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingGenres(false);
      }
    };

    fetchGenres();
  }, []);

  return (
    <div className="container">
      <h1>Library Management System</h1>

      <SearchBar onSearch={setSearch} />

      <br />
      <br />

      <select
        value={genreId}
        onChange={(e) => setGenreId(e.target.value)}
      >
        <option value="">All Genres</option>

        {!loadingGenres &&
          genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
      </select>

      <br />
      <br />

      <BookGrid
        search={search}
        genreId={genreId}
      />
    </div>
  );
}

export default HomePage;
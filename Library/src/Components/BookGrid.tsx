import { useEffect, useState } from "react";
import BookCard from "./BookCard";
import type { Book } from "../types/book";

const API_URL = import.meta.env.VITE_API_URL;

interface Props {
  search: string;
  genreId: string;
}

function BookGrid({ search, genreId }: Props) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        if (search) {
          params.append("search", search);
        }

        if (genreId) {
          params.append("genreId", genreId);
        }

        const response = await fetch(
          `${API_URL}/books?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data: Book[] = await response.json();

        setBooks(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Unknown error");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [search, genreId]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (books.length === 0) {
    return <h2>No books found.</h2>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
        />
      ))}
    </div>
  );
}

export default BookGrid;
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Book } from "../types/book";

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams<{ id: string }>();

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await fetch(`${API_URL}/books/${id}`);

        if (!response.ok) {
          throw new Error("Book not found");
        }

        const data: Book = await response.json();
        setBook(data);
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

    fetchBook();
  }, [id]);

  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  if (!book) {
    return <h2 className="error">Book not found.</h2>;
  }

  return (
    <div className="container">
      <div className="book-detail">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <h1>{book.title}</h1>

        <p>
          <strong>Author:</strong> {book.author}
        </p>

        <p>
          <strong>ISBN:</strong> {book.isbn}
        </p>

        <p>
          <strong>Total Copies:</strong> {book.totalCopies}
        </p>

        <p>
          <strong>Genre:</strong> {book.genre?.name ?? "N/A"}
        </p>

        <p>
          <strong>Book ID:</strong> {book.id}
        </p>

        <p>
          <strong>Genre ID:</strong> {book.genreId}
        </p>
      </div>
    </div>
  );
}

export default BookDetail;
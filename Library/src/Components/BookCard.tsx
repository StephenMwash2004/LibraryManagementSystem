import { Link } from "react-router-dom";
import type { Book } from "../types/book";

interface BookCardProps {
  book: Book;
}

function BookCard({ book }: BookCardProps) {
  return (
    <div className="book-card">
      <h2>{book.title}</h2>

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

      <Link to={`/books/${book.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default BookCard;
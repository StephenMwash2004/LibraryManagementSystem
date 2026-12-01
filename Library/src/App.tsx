import { Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import BookDetail from "./Pages/BookDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/books/:id" element={<BookDetail />} />
    </Routes>
  );
}

export default App;
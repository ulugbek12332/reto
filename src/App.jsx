// App.jsx
import React, { useState } from "react";
import Modal from "./components/Modal";
import Header from "./components/Header";

const App = () => {
  const [books, setBooks] = useState([]);

  return (
    <div className="p-6">
      <Modal setBooks={setBooks} />
      <div className="mt-6 flex flex-col gap-4">
        {books.map((book) => (
          <Header key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default App;

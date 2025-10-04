import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from "react-router-dom";
import booksData from "./Utils/books";

// Komponen untuk menampilkan daftar buku
function BookList({ data }) {
  return (
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {data.map(book => (
        <div className="col" key={book.id}>
          <div className="card h-100">
            <img src={book.image} className="card-img-top" alt={book.title} />
            <div className="card-body">
              <h5 className="card-title">{book.title}</h5>
              <p className="card-text">{book.description}</p>
              <p className="card-text"><small className="text-muted">{book.author} - {book.year}</small></p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Halaman Home dengan form tambah buku
function Home() {
  const [bookList, setBookList] = useState(booksData);
  const [form, setForm] = useState({
    title: "",
    author: "",
    year: "",
    description: "",
    image: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddBook = e => {
    e.preventDefault();
    if (!form.title || !form.author || !form.year) return; // Validasi sederhana
    const newBook = {
      id: bookList.length + 1,
      ...form
    };
    setBookList([...bookList, newBook]);
    setForm({ title: "", author: "", year: "", description: "", image: "" });
  };

  return (
    <div className="mt-4">
      <h2>Home</h2>
      <form className="mb-3" onSubmit={handleAddBook}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Judul" className="form-control mb-2" />
        <input name="author" value={form.author} onChange={handleChange} placeholder="Penulis" className="form-control mb-2" />
        <input name="year" value={form.year} onChange={handleChange} placeholder="Tahun" className="form-control mb-2" />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Deskripsi" className="form-control mb-2" />
        <input name="image" value={form.image} onChange={handleChange} placeholder="URL Gambar" className="form-control mb-2" />
        <button className="btn btn-success" type="submit">Tambah Buku</button>
      </form>
      <BookList data={bookList} />
    </div>
  );
}

// Halaman Book
function Book() {
  return (
    <div className="mt-4">
      <h2>Book</h2>
      <BookList data={booksData} />
    </div>
  );
}

function Team() {
  return <div className="mt-4"><h2>Team</h2><p>Ini halaman Team.</p></div>;
}
function Contact() {
  return <div className="mt-4"><h2>Contact</h2><p>Ini halaman Contact.</p></div>;
}

function App() {
  return (
    <Router>
      <div className="container">
        {/* Header */}
        {/* ...existing header code... */}

        {/* Routing */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Book />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer */}
        {/* ...existing footer code... */}
      </div>
    </Router>
  );
}

export default App;
// ...existing code...
import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_BOOKS, ADD_BOOK, UPDATE_BOOK, DELETE_BOOK } from '../graphql/queries';
import './BookManager.css';

function BookManager() {
  const [newBook, setNewBook] = useState({ title: '', author: '', year: '' });
  const [editingBook, setEditingBook] = useState(null);

  // Query to fetch all books (GET)
  const { loading, error, data, refetch } = useQuery(GET_BOOKS);

  // Mutation to add a book (POST)
  const [addBook] = useMutation(ADD_BOOK, {
    onCompleted: () => {
      setNewBook({ title: '', author: '', year: '' });
      refetch();
    }
  });

  // Mutation to update a book (PUT)
  const [updateBook] = useMutation(UPDATE_BOOK, {
    onCompleted: () => {
      setEditingBook(null);
      refetch();
    }
  });

  // Mutation to delete a book (DELETE)
  const [deleteBook] = useMutation(DELETE_BOOK, {
    onCompleted: () => {
      refetch();
    }
  });

  const handleAddBook = (e) => {
    e.preventDefault();
    if (newBook.title && newBook.author && newBook.year) {
      addBook({
        variables: {
          title: newBook.title,
          author: newBook.author,
          year: parseInt(newBook.year)
        }
      });
    }
  };

  const handleUpdateBook = (e) => {
    e.preventDefault();
    if (editingBook) {
      updateBook({
        variables: {
          id: editingBook.id,
          title: editingBook.title,
          author: editingBook.author,
          year: parseInt(editingBook.year)
        }
      });
    }
  };

  const handleDeleteBook = (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBook({ variables: { id } });
    }
  };

  const startEditing = (book) => {
    setEditingBook({ ...book });
  };

  if (loading) return <div className="loading">Loading books...</div>;
  if (error) return <div className="error">Error: {error.message}</div>;

  return (
    <div className="book-manager">
      <h1>📚 GraphQL Book Manager</h1>
      <p className="subtitle">Demonstrating CRUD operations with GraphQL + React</p>

      {/* Add Book Form (POST) */}
      <div className="section">
        <h2>➕ Add New Book (POST/Mutation)</h2>
        <form onSubmit={handleAddBook} className="book-form">
          <input
            type="text"
            placeholder="Title"
            value={newBook.title}
            onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Author"
            value={newBook.author}
            onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Year"
            value={newBook.year}
            onChange={(e) => setNewBook({ ...newBook, year: e.target.value })}
            required
          />
          <button type="submit">Add Book</button>
        </form>
      </div>

      {/* Edit Book Form (PUT) */}
      {editingBook && (
        <div className="section edit-section">
          <h2>✏️ Edit Book (PUT/Mutation)</h2>
          <form onSubmit={handleUpdateBook} className="book-form">
            <input
              type="text"
              placeholder="Title"
              value={editingBook.title}
              onChange={(e) => setEditingBook({ ...editingBook, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Author"
              value={editingBook.author}
              onChange={(e) => setEditingBook({ ...editingBook, author: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Year"
              value={editingBook.year}
              onChange={(e) => setEditingBook({ ...editingBook, year: e.target.value })}
              required
            />
            <button type="submit">Update Book</button>
            <button type="button" onClick={() => setEditingBook(null)}>Cancel</button>
          </form>
        </div>
      )}

      {/* Books List (GET) */}
      <div className="section">
        <h2>📖 Books List (GET/Query)</h2>
        <div className="books-grid">
          {data.books.map((book) => (
            <div key={book.id} className="book-card">
              <h3>{book.title}</h3>
              <p className="author">by {book.author}</p>
              <p className="year">{book.year}</p>
              <div className="actions">
                <button className="edit-btn" onClick={() => startEditing(book)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDeleteBook(book.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookManager;

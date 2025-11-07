const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const cors = require('cors');

// Sample in-memory data store
let books = [
  { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
  { id: '2', title: '1984', author: 'George Orwell', year: 1949 },
  { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 }
];

let nextId = 4;

// GraphQL Schema
const schema = buildSchema(`
  type Book {
    id: ID!
    title: String!
    author: String!
    year: Int!
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
  }

  type Mutation {
    addBook(title: String!, author: String!, year: Int!): Book!
    updateBook(id: ID!, title: String, author: String, year: Int): Book
    deleteBook(id: ID!): String!
  }
`);

// Resolvers
const root = {
  // GET - Fetch all books
  books: () => {
    return books;
  },
  
  // GET - Fetch single book by ID
  book: ({ id }) => {
    return books.find(book => book.id === id);
  },
  
  // POST - Add a new book
  addBook: ({ title, author, year }) => {
    const newBook = {
      id: String(nextId++),
      title,
      author,
      year
    };
    books.push(newBook);
    return newBook;
  },
  
  // PUT - Update an existing book
  updateBook: ({ id, title, author, year }) => {
    const bookIndex = books.findIndex(book => book.id === id);
    if (bookIndex === -1) {
      throw new Error('Book not found');
    }
    
    const book = books[bookIndex];
    if (title !== undefined) book.title = title;
    if (author !== undefined) book.author = author;
    if (year !== undefined) book.year = year;
    
    books[bookIndex] = book;
    return book;
  },
  
  // DELETE - Remove a book
  deleteBook: ({ id }) => {
    const bookIndex = books.findIndex(book => book.id === id);
    if (bookIndex === -1) {
      throw new Error('Book not found');
    }
    
    books.splice(bookIndex, 1);
    return `Book with ID ${id} deleted successfully`;
  }
};

// Create Express app
const app = express();
app.use(cors());

app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: {
    headerEditorEnabled: true, // Enable header editor in GraphiQL
  },
}));

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 GraphQL server running at http://localhost:${PORT}/graphql`);
  console.log(`📊 GraphiQL interface available at http://localhost:${PORT}/graphql`);
});

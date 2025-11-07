import { gql } from '@apollo/client';

// Query to fetch all books (GET)
export const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
      year
    }
  }
`;

// Query to fetch a single book (GET by ID)
export const GET_BOOK = gql`
  query GetBook($id: ID!) {
    book(id: $id) {
      id
      title
      author
      year
    }
  }
`;

// Mutation to add a new book (POST)
export const ADD_BOOK = gql`
  mutation AddBook($title: String!, $author: String!, $year: Int!) {
    addBook(title: $title, author: $author, year: $year) {
      id
      title
      author
      year
    }
  }
`;

// Mutation to update a book (PUT)
export const UPDATE_BOOK = gql`
  mutation UpdateBook($id: ID!, $title: String, $author: String, $year: Int) {
    updateBook(id: $id, title: $title, author: $author, year: $year) {
      id
      title
      author
      year
    }
  }
`;

// Mutation to delete a book (DELETE)
export const DELETE_BOOK = gql`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id)
  }
`;

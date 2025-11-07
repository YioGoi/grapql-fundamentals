# GraphQL Fundamentals with React

A simple example demonstrating CRUD operations using GraphQL with React and Apollo Client.

## 🎯 What This Example Demonstrates

This project shows how to use GraphQL's key features for data operations:

- **Query (GET)**: Fetching data from the server
- **Mutation (POST)**: Creating new data
- **Mutation (PUT)**: Updating existing data
- **Mutation (DELETE)**: Deleting data

## 📂 Project Structure

```
graphql-fundamentals/
├── server/
│   └── server.js          # GraphQL server with Express
├── src/
│   ├── components/
│   │   ├── BookManager.jsx    # Main React component
│   │   └── BookManager.css    # Styles
│   ├── graphql/
│   │   └── queries.js         # GraphQL queries and mutations
│   ├── App.jsx
│   ├── main.jsx              # Apollo Client setup
│   └── index.css
├── package.json
├── vite.config.js
└── index.html
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Application

You can run both the server and client simultaneously:

```bash
npm run dev
```

Or run them separately:

**Terminal 1 - GraphQL Server:**
```bash
npm run server
```

**Terminal 2 - React Client:**
```bash
npm run client
```

### Accessing the Application

- **React App**: http://localhost:3000
- **GraphQL API**: http://localhost:4000/graphql

You can test GraphQL queries using:
- The React application's UI
- Tools like [Apollo Studio](https://studio.apollographql.com/sandbox/explorer) or [Postman](https://www.postman.com/)
- Browser extensions like GraphQL Playground

## 🎓 GraphQL Operations Explained

### 1. Query (GET) - Fetching Data

**GraphQL Query:**
```graphql
query GetBooks {
  books {
    id
    title
    author
    year
  }
}
```

**React Implementation:**
```javascript
const { loading, error, data } = useQuery(GET_BOOKS);
```

### 2. Mutation (POST) - Creating Data

**GraphQL Mutation:**
```graphql
mutation AddBook($title: String!, $author: String!, $year: Int!) {
  addBook(title: $title, author: $author, year: $year) {
    id
    title
    author
    year
  }
}
```

**React Implementation:**
```javascript
const [addBook] = useMutation(ADD_BOOK);
addBook({
  variables: { title: "New Book", author: "Author Name", year: 2024 }
});
```

### 3. Mutation (PUT) - Updating Data

**GraphQL Mutation:**
```graphql
mutation UpdateBook($id: ID!, $title: String, $author: String, $year: Int) {
  updateBook(id: $id, title: $title, author: $author, year: $year) {
    id
    title
    author
    year
  }
}
```

**React Implementation:**
```javascript
const [updateBook] = useMutation(UPDATE_BOOK);
updateBook({
  variables: { id: "1", title: "Updated Title", author: "New Author", year: 2024 }
});
```

### 4. Mutation (DELETE) - Deleting Data

**GraphQL Mutation:**
```graphql
mutation DeleteBook($id: ID!) {
  deleteBook(id: $id)
}
```

**React Implementation:**
```javascript
const [deleteBook] = useMutation(DELETE_BOOK);
deleteBook({ variables: { id: "1" } });
```

## 🔑 Key GraphQL Features Demonstrated

1. **Type System**: Strongly typed schema with `Book` type
2. **Queries**: Read operations for fetching data
3. **Mutations**: Write operations for creating, updating, and deleting
4. **Arguments**: Passing parameters to queries and mutations
5. **Apollo Client**: React integration with hooks (`useQuery`, `useMutation`)
6. **Automatic Caching**: Apollo's InMemoryCache for performance

## 🛠️ Technologies Used

- **Backend**: Express.js + graphql-http
- **Frontend**: React + Vite
- **GraphQL Client**: Apollo Client
- **Data Store**: In-memory (for demo purposes)

## 📝 Testing GraphQL Queries

You can test queries using the React UI or external tools like:
- [Apollo Studio Sandbox](https://studio.apollographql.com/sandbox/explorer)
- [Postman](https://www.postman.com/)
- Browser extensions (GraphQL Playground, Altair)

**Example - Fetch all books:**
```graphql
{
  books {
    id
    title
    author
    year
  }
}
```

**Example - Add a book:**
```graphql
mutation {
  addBook(title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937) {
    id
    title
  }
}
```

## 📚 Learning Resources

- [GraphQL Official Documentation](https://graphql.org/learn/)
- [Apollo Client Documentation](https://www.apollographql.com/docs/react/)
- [GraphQL vs REST](https://www.apollographql.com/blog/graphql-vs-rest)

---

**Note**: This is a simplified example for learning purposes. In production, you would use a real database and add authentication, validation, and error handling.

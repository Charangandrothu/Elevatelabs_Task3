# Books REST API

A simple Express.js REST API for managing books with full CRUD operations.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

The server will run on `http://localhost:3000`

## API Endpoints

### GET /books
Returns all books in the system.

**Response:**
```json
[
  {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald"
  },
  {
    "id": 2,
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee"
  }
]
```

### GET /books/:id
Returns a specific book by ID.

**Response:**
```json
{
  "id": 1,
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald"
}
```

### POST /books
Adds a new book to the system.

**Request Body:**
```json
{
  "title": "New Book Title",
  "author": "Author Name"
}
```

**Response:**
```json
{
  "id": 4,
  "title": "New Book Title",
  "author": "Author Name"
}
```

### PUT /books/:id
Updates an existing book by ID.

**Request Body:**
```json
{
  "title": "Updated Book Title",
  "author": "Updated Author Name"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Updated Book Title",
  "author": "Updated Author Name"
}
```

### DELETE /books/:id
Deletes a book by ID.

**Response:**
```json
{
  "message": "Book deleted successfully",
  "deletedBook": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald"
  }
}
```

## Testing with Postman

### 1. Get All Books
- **Method:** GET
- **URL:** `http://localhost:3000/books`

### 2. Add a New Book
- **Method:** POST
- **URL:** `http://localhost:3000/books`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "title": "Pride and Prejudice",
  "author": "Jane Austen"
}
```

### 3. Update a Book
- **Method:** PUT
- **URL:** `http://localhost:3000/books/1`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "title": "Updated Title",
  "author": "Updated Author"
}
```

### 4. Delete a Book
- **Method:** DELETE
- **URL:** `http://localhost:3000/books/1`

### 5. Get a Specific Book
- **Method:** GET
- **URL:** `http://localhost:3000/books/1`

## Error Handling

The API includes proper error handling for:
- Missing required fields (400 Bad Request)
- Book not found (404 Not Found)
- Invalid request formats

## Sample Data

The API starts with 3 sample books:
1. "The Great Gatsby" by F. Scott Fitzgerald
2. "To Kill a Mockingbird" by Harper Lee
3. "1984" by George Orwell

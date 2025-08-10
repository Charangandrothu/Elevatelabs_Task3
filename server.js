const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory array to store books
let books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" }
];

// GET /books - Return all books
app.get('/books', (req, res) => {
    res.json(books);
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
    const { title, author } = req.body;
    
    // Validate required fields
    if (!title || !author) {
        return res.status(400).json({ 
            error: 'Title and author are required' 
        });
    }
    
    // Generate new ID (simple increment)
    const newId = books.length > 0 ? Math.max(...books.map(book => book.id)) + 1 : 1;
    
    // Create new book object
    const newBook = {
        id: newId,
        title: title,
        author: author
    };
    
    // Add to books array
    books.push(newBook);
    
    res.status(201).json(newBook);
});

// PUT /books/:id - Update a book by ID
app.put('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const { title, author } = req.body;
    
    // Find the book
    const bookIndex = books.findIndex(book => book.id === bookId);
    
    if (bookIndex === -1) {
        return res.status(404).json({ 
            error: 'Book not found' 
        });
    }
    
    // Validate required fields
    if (!title || !author) {
        return res.status(400).json({ 
            error: 'Title and author are required' 
        });
    }
    
    // Update the book
    books[bookIndex] = {
        id: bookId,
        title: title,
        author: author
    };
    
    res.json(books[bookIndex]);
});

// DELETE /books/:id - Remove a book by ID
app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    
    // Find the book
    const bookIndex = books.findIndex(book => book.id === bookId);
    
    if (bookIndex === -1) {
        return res.status(404).json({ 
            error: 'Book not found' 
        });
    }
    
    // Remove the book
    const deletedBook = books.splice(bookIndex, 1)[0];
    
    res.json({ 
        message: 'Book deleted successfully',
        deletedBook: deletedBook
    });
});

// GET /books/:id - Get a specific book by ID (bonus endpoint)
app.get('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    
    const book = books.find(book => book.id === bookId);
    
    if (!book) {
        return res.status(404).json({ 
            error: 'Book not found' 
        });
    }
    
    res.json(book);
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Books API is running!',
        endpoints: {
            'GET /books': 'Get all books',
            'GET /books/:id': 'Get a specific book',
            'POST /books': 'Add a new book',
            'PUT /books/:id': 'Update a book',
            'DELETE /books/:id': 'Delete a book'
        }
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Available endpoints:');
    console.log('GET    /books     - Get all books');
    console.log('GET    /books/:id - Get a specific book');
    console.log('POST   /books     - Add a new book');
    console.log('PUT    /books/:id - Update a book');
    console.log('DELETE /books/:id - Delete a book');
});

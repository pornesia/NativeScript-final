const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Datos de ejemplo
const books = [
  { id: 1, title: 'El Quijote', author: 'Miguel de Cervantes', genre: 'Novela' },
  { id: 2, title: 'Cien años de soledad', author: 'Gabriel García Márquez', genre: 'Realismo mágico' },
  { id: 3, title: '1984', author: 'George Orwell', genre: 'Ciencia ficción' },
  { id: 4, title: 'Orgullo y prejuicio', author: 'Jane Austen', genre: 'Romance' },
  { id: 5, title: 'El señor de los anillos', author: 'J.R.R. Tolkien', genre: 'Fantasía' }
];

// Endpoint con filtrado por query string
app.get('/api/books', (req, res) => {
  const { title, author, genre } = req.query;
  
  let filteredBooks = books;
  
  if (title) {
    filteredBooks = filteredBooks.filter(book => 
      book.title.toLowerCase().includes(title.toLowerCase())
    );
  }
  
  if (author) {
    filteredBooks = filteredBooks.filter(book => 
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  }
  
  if (genre) {
    filteredBooks = filteredBooks.filter(book => 
      book.genre.toLowerCase().includes(genre.toLowerCase())
    );
  }
  
  res.json({
    success: true,
    data: filteredBooks,
    total: filteredBooks.length
  });
});

app.get('/api/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);
  
  if (!book) {
    return res.status(404).json({
      success: false,
      message: 'Libro no encontrado'
    });
  }
  
  res.json({
    success: true,
    data: book
  });
});

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en puerto ${PORT}`);
});
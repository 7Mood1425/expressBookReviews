
const express = require('express');
const axios = require('axios');
const { isValid, users } = require('./auth_users.js');

const public_users = express.Router();

// Axios data source
const BOOKS_API_URL =
    process.env.BOOKS_API_URL || 'http://127.0.0.1:5000/data/books';

// Retrieve books using Axios and async/await
async function getBooks() {
    const response = await axios.get(BOOKS_API_URL);
    return response.data;
}

// Register a new user
public_users.post('/register', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: 'Username and password are required'
        });
    }

    if (isValid(username)) {
        return res.status(409).json({
            message: 'User already exists'
        });
    }

    users.push({ username, password });

    return res.status(201).json({
        message: 'User successfully registered. Now you can login.'
    });
});

// Get all books
public_users.get('/', async (req, res) => {
    try {
        const books = await getBooks();
        return res.status(200).json(books);
    } catch (error) {
        return res.status(500).json({
            message: 'Error retrieving books'
        });
    }
});

// Get book by ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
    try {
        const books = await getBooks();
        const book = books[req.params.isbn];

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        return res.status(200).json(book);
    } catch (error) {
        return res.status(500).json({
            message: 'Error retrieving book'
        });
    }
});

// Get books by author
public_users.get('/author/:author', async (req, res) => {
    try {
        const books = await getBooks();
        const author = req.params.author.toLowerCase();

        const result = Object.values(books).filter(book =>
            book.author.toLowerCase().includes(author)
        );

        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({
            message: 'Error retrieving books'
        });
    }
});

// Get books by title
public_users.get('/title/:title', async (req, res) => {
    try {
        const books = await getBooks();
        const title = req.params.title.toLowerCase();

        const result = Object.values(books).filter(book =>
            book.title.toLowerCase().includes(title)
        );

        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({
            message: 'Error retrieving books'
        });
    }
});

// Get book reviews
public_users.get('/review/:isbn', async (req, res) => {
    try {
        const books = await getBooks();
        const book = books[req.params.isbn];

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        return res.status(200).json(book.reviews);
    } catch (error) {
        return res.status(500).json({
            message: 'Error retrieving reviews'
        });
    }
});

module.exports.general = public_users;

const Book = require("../models/Book");

const addBook = async (req, res, next) => {
  try {
    const createdBook = await Book.create(req.body);
    return res.status(201).json(createdBook);
  } catch (error) {
    return next(error);
  }
};

const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    return res.status(200).json(books);
  } catch (error) {
    return next(error);
  }
};

const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json(book);
  } catch (error) {
    return next(error);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json(updatedBook);
  } catch (error) {
    return next(error);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    return next(error);
  }
};

const searchBooks = async (req, res, next) => {
  try {
    const { term } = req.params;

    if (!term || !String(term).trim()) {
      return res.status(400).json({
        message: "Please provide a search term",
      });
    }

    const query = {
      $or: [
        { Title: { $regex: term, $options: "i" } },
        { Author: { $regex: term, $options: "i" } },
      ],
    };

    const books = await Book.find(query).sort({ createdAt: -1 });

    return res.status(200).json(books);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks,
};

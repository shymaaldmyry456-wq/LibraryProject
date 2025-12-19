
import  Book  from "../models/book.js";

 export const getAllBooks=async(req,res)=>{//get all books
    try {
       const books=await Book.find();
       res.json(books) ;
    } catch (err) {
        res.status(500).json({message:err.message});
    }
 };

 // جلب كتاب عن طريق title
export const getBookByTitle = async (req, res) => {
  try {
    const title = req.params.title;
    const book = await Book.find({ title: title });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// إضافة كتاب جديد
export const createBook = async (req, res) => {
  const { title, author, genre, copies } = req.body;
  const newBook = new Book({ title, author, genre, copies });

  try {
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// تحديث كتاب عن طريق title
export const updateBookByTitle = async (req, res) => {
  try {
    const updatedBook = await Book.findOneAndUpdate(
      { title: req.params.title }, // البحث عن الكتاب بالـ title
      req.body,
      { new: true } // يرجع الكتاب بعد التحديث
    );
    if (!updatedBook) return res.status(404).json({ message: "Book not found" });
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// حذف كتاب عن طريق title
export const deleteBookByTitle = async (req, res) => {
  try {
    const deletedBook = await Book.findOneAndDelete({ title: req.params.title });
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
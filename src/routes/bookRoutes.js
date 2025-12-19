
import express from "express";
import {
  getAllBooks,
  getBookByTitle,
  createBook,
  updateBookByTitle,
  deleteBookByTitle
} from "../controllers/bookControllers.js";

const router = express.Router();

// CRUD routes
router.get("/", getAllBooks);                  // جلب كل الكتب
router.get("/title/:title", getBookByTitle);  // جلب كتاب بالـ title
router.post("/", createBook);                 // إضافة كتاب جديد
router.put("/title/:title", updateBookByTitle); // تحديث كتاب بالـ title
router.delete("/title/:title", deleteBookByTitle); // حذف كتاب بالـ title

export default router;


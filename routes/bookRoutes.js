
import express from "express";

import bookController from "../controllers/bookController.js";

const router = express.Router();

router.get("/", bookController.getAllBooks);
// Express'e verir. Express, HTTP isteği geldiğinde
// fonksiyonu çalıştırır ve req, res parametrelerini göndeerir
router.get("/:id", bookController.getBookById);
//callback mantığında 
router.post("/", bookController.createBook);
// post geldiğinde controller --> create
router.put("/:id", bookController.updateBook);

export default router;
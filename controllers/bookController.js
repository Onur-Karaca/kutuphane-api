    import bookService from "../services/bookService.js";

class BookController {

    getAllBooks(req, res) {

        const books = bookService.getAllBooks();

        return res.status(200).json(books);
    }

    getBookById(req, res) {

        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {

            return res.status(400).json({
                error: "Gecersiz ID"
            });
        }

        const book = bookService.getBookById(id);

        if (!book) {

            return res.status(404).json({
                error: "kitap bulunamadi"
            });
        }

        return res.status(200).json(book);
    }
}

const bookController = new BookController();

export default bookController;
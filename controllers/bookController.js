    import bookService from "../services/bookService.js";

class BookController {

    getAllBooks(req, res) {

        const author = req.query.author; // Url yazar bilgisi
        const tür = req.query.tür; // Url tür bilgisi
        // yazar ve tür parametrelerini url den aldık 

        const books = bookService.getAllBooks(author, tür);
        //bilgileri Service e gönderir
        

        return res.status(200).json(books);
        //oluşturuldu 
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
    createBook(req, res) {

        const result = bookService.createBook(req.body);

        if (result.error) {
            return res.status(400).json(result);
        }
        return res.status(201).json(result.book);
    }
    updateBook(req, res) {

    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({error: "Gecersiz ID"});
    }

    const result = bookService.updateBook(id, req.body);

    if (result.error) {
        return res.status(400).json(result);
    }
    if (!result.book) {
        return res.status(404).json({error: "Kitap bulunamadi"});
    }
    return res.status(200).json(result.book);

}
    deleteBook(req, res) {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({error: "Gecersiz ID"});
        }
        const result = bookService.deleteBook(id);

        if (!result) {
            return res.status(404).json({error: "kitap bulunamadi"});
        }
        return res.status(204).send();
    }

}

const bookController = new BookController();

export default bookController;
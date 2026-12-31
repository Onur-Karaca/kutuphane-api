import bookRepository from "../repositories/bookRepository.js";

class BookService {

    //constructor kullanmıyotuz çünkü dizi ve ıd yok

    getAllBooks() {
        //Bütün kitaplar - repo

        return bookRepository.getAllBooks();
    }

    getBookById(id) {

        //kitap id leri - repo  
        return bookRepository.getBookById(id);
    }

    createBook(book) {

        if (!book || typeof book.title !== "string" || typeof book.yazar !== "string") {
            return {error: "kitap başliği ve yazar yaziniz"};
        }

        if (!book.title.trim() || !book.yazar.trim()) {
            return {error: "Kitap başliği ve yazar bos"};
        }

        const newBook = {
            title: book.title,
            yazar: book.yazar,
            tür: book.tür,
            isAvailable: true
        };

        const result = bookRepository.createBook(newBook);

        return {book: result};
        //Controller'a döndürmek için
    }

    updateBook(id, changes) {

        if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
            return {error: "Gecersiz kitap verisi"};
        }

        const allowedFields = ["title", "yazar", "tür", "isAvailable"];
        const fields = Object.keys(changes);

        if (fields.length === 0) {
            return {error: "Guncellenecek bilgi yok"};
        }

        for (let i = 0; i < fields.length; i++) {

            const field = fields[i];
            const value = changes[field];

            let valid;

            if (field === "isAvailable") {
                valid = typeof value === "boolean";
            } else {
                valid = typeof value === "string" && value.trim() !== "";
            }

            if (allowedFields.indexOf(field) === -1 || !valid) {
                // valid - gecerli !valid - gecerli değilse 
                return {error: "Gecersiz kitap bilgisi"};
            }
        }

        const result = bookRepository.updateBook(id, changes);

        return {book: result};
    }
    deleteBook(id) {
        return bookRepository.deleteBook(id)
        //bir kitap verilerini silmemiz için id'sini bilmemiz yeterli
    }
}

const bookService = new BookService();

//BookService - class
//bookService ise nesne 

export default bookService;
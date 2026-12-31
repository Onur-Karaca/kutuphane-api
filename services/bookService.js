import bookRepository from "../repositories/bookRepository.js";

class BookService {

    //constructor kullanmıyotuz çünkü dizi ve ıd yok

    
        //Bütün kitaplar - repo
// getAllBooks() {
//         return bookRepository.getAllBooks();
//     }
    //filtreme
    getAllBooks(author, tür) {

        let books = bookRepository.getAllBooks();
        //constla olmuyor çünkü filtreleme books değişkenine yeni dizi atamamız lazım 

        if (typeof author === "string" && author.trim()) {

            books = books.filter((book) =>
                book.author.toLowerCase().includes(author.toLowerCase())
            );
        }
        if(typeof tür === "string" && tür.trim()) {

            books = books.filter((book) =>
                typeof book.tür === "string" && book.tür.toLowerCase().includes(tür.toLowerCase()));
        }
        return books;
    }

    getBookById(id) {

        //kitap id leri - repo  
        return bookRepository.getBookById(id);
    }

    createBook(book) {

        if (!book || typeof book.title !== "string" || typeof book.author !== "string") {
            return {error: "kitap başliği ve yazar yaziniz"};
        }

        if (!book.title.trim() || !book.author.trim()) {
            return {error: "Kitap başliği ve yazar bos"};
        }

        const newBook = {
            title: book.title,
            author: book.author,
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

        const allowedFields = ["title", "author", "tür", "isAvailable"];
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
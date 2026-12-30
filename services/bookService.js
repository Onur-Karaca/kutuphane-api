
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
}

    const bookService = new BookService();

    //BookService - class
    //bookService ise nesne 

    export default bookService;
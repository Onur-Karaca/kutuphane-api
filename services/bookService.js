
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

    createBook (book) {
        if(!book || typeof book.title !==  "string" || typeof book.yazar !== "string"){
            return {error:"kitap başliği ve yazar yaziniz"};
        }
        if(!book.title.trim() || !book.yazar.trim()){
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

}

    const bookService = new BookService();

    //BookService - class
    //bookService ise nesne 

    export default bookService;
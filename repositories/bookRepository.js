import fs from "fs";

const filePath = new URL("../data/books.json", import.meta.url);


class BookRepository {

    constructor() {
        
    const data = fs.readFileSync(filePath, "utf8");
    const result = JSON.parse(data);

    this.books = result.books;  //ai
    this.nextId = result.nextId;
    }
    saveBooks() {

    const data = {
        books: this.books,
        nextId: this.nextId
    };

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    }   //ai bunlara daha sonra bakılıcak 

    getAllBooks() {


        return this.books;
    }

    createBook(book) {

        const newBook = Object.assign({}, book, {id: this.nextId});
            this.nextId++;
            this.books.push(newBook);

            this.saveBooks();
            //repo --> this.book
                return newBook;
    }

    updateBook(id, changes) {

        const book = this.getBookById(id);
        // kaydedilmiş kitabı bulmak için

        if(!book) {
        return undefined;
        //Olmayan bir kitabı güncelleyemeyeceğimiz için işlemi durduruyoruz.
        //Controller daha sonra bu sonuca göre 404 Not Found gönderecek.
        }
        Object.assign(book, changes);
        // booktan değiştirilicek nesne -- changes kullanıcıdan gelen yeni bilgi
        this.saveBooks();
        
        return book;
    }

    deleteBook(id) {
        const index = this.books.findIndex((book) => book.id === id);
        if(index === -1) {
            return false;
        }
        this.books.splice(index, 1);

        this.saveBooks();
        
            return true;
    }



    getBookById(id) {

    return this.books.find((book) => book.id === id);
    }
}

const bookRepository = new BookRepository();

export default bookRepository;

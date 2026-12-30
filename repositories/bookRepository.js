class BookRepository {

    constructor() {
        
        this.books = [];
        this.nextId = 1;
    }

    getAllBooks() {


        return this.books;
    }

    createBook(book) {

        const newBook = Object.assign({}, book, {id: this.nextId});
            this.nextId++;
            this.books.push(newBook);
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
        return book;
    }



    getBookById(id) {

    return this.books.find((book) => book.id === id);
    }
}

const bookRepository = new BookRepository();

export default bookRepository;

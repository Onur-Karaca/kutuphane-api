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

    getBookById(id) {

    return this.books.find((book) => book.id === id);
    }
}

const bookRepository = new BookRepository();

export default bookRepository;

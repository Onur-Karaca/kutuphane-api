class BookRepository {

    constructor() {
        
        this.books = [];
        this.nextId = 1;
    }

    getAllBooks() {

        return this.books;
    }

    getBookById(id) {

    return this.books.find((book) => book.id === id);
    }
}

const bookRepository = new BookRepository();

export default bookRepository;

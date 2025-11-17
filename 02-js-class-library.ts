class Book {
    title: string;
    author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }
}

class Library {
    name : string;
    location : string;
    books : Book [];

constructor(name: string, location: string){
    this.name = name;
    this.location = location;
    this.books = [];
}

addBook(book: Book){
        this.books.push(book);
    }

findBook(title: string): Book | undefined {
        return this.books.find(book => 
            book.title.trim().toLowerCase() === title.trim().toLowerCase()
        );
    }
}

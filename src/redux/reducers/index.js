const initialState = {
  books: [],
  readers: [],
  lastUpdated: null,
};

const bookReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'BOOK_ADD':
      return {
        ...state,
        books: [...state.books, action.payload],
        lastUpdated: new Date().toISOString(),
      };
    case 'BOOK_REMOVE':
      return {
        ...state,
        books: state.books.filter((book) => book.id !== action.payload),
      };
    case 'BOOK_UPDATE_INFO':
      return {
        ...state,
        books: state.books.map((book) => {
          if (book.id === action.payload.id) {
            book.title = action.payload.title;
            book.author = action.payload.author;
            book.year = action.payload.year;
          }
          return book;
        }),
        lastUpdated: new Date().toISOString(),
      };
    case 'BOOK_TOGGLE_AVAILABILITY':
      return {
        ...state,
        books: state.books.map((book) => {
          if (book.id === action.payload.id) {
            book.isAvailable = !action.payload.isAvailable;
          }
          return book;
        }),
        lastUpdated: new Date().toISOString(),
      };
    case 'READER_ADD':
      return {
        ...state,
        readers: [...state.readers, action.payload],
      };
    case 'READER_REMOVE':
      return {
        ...state,
        readers: state.readers.filter((reader) => reader.id !== action.payload),
      };
    case 'BOOK_LEND_TO_READER':
      return {
        ...state,
        readers: state.readers.map((reader) => {
          if (reader.id === action.payload.readerId) {
            reader.borrowedBooks.push(action.payload.bookId);
          }
          return reader;
        }),
        books: state.books.map((book) => {
          if (book.id === action.payload.bookId) {
            book.isAvailable = false;
          }
          return book;
        }),
      };
    case 'BOOK_RETURN_FROM_READER':
      return {
        ...state,
        readers: state.readers.map((reader) => {
          if (reader.id === action.payload.readerId) {
            reader.borrowedBooks = reader.borrowedBooks.filter(
              (borr_book) => borr_book !== action.payload.bookId,
            );
          }
          return reader;
        }),
        books: state.books.map((book) => {
          if (book.id === action.payload.bookId) {
            book.isAvailable = true;
          }
          return book;
        }),
      };
    default:
      return state;
  }
};
export default bookReducer;

//   Принимает bookId и readerId
// Условия:
// Книга должна быть у этого читателя
// При успехе:
// У книги isAvailable становится true
// bookId удаляется из borrowedBooks читателя

const initialState = {
  books: [],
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
    default:
      return state;
  }
};
export default bookReducer;

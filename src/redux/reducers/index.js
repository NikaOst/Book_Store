const initialState = {
  books: [],
  readers: [],
  lastUpdated: null,
  statistics: {
    totalBooks: 0, // всего книг
    availableBooks: 0, // доступно сейчас
    borrowedBooks: 0, // выдано всего
    booksByDecade: {
      // книги по десятилетиям
      1950: 0,
      1960: 0,
      1970: 0,
      1980: 0,
    },
    activeReadersCount: 0, // читатели с книгами на руках
    mostPopularAuthor: {
      // самый популярный автор
      name: '',
      booksCount: 0,
    },
  },
};

// Модифицируйте ВСЕ существующие редьюсеры так, чтобы после каждого изменения книг или читателей статистика пересчитывалась заново
// 1.Статистика должна быть всегда актуальной
// 2.mostPopularAuthor нужно вычислять на основе количества книг автора в библиотеке (не учитываем, выданы они или нет)
// 4.booksByDecade должно автоматически создавать новые десятилетия при добавлении книг

const bookReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'BOOK_ADD': {
      const nextBooks = [...state.books, action.payload];

      const authorCounts = nextBooks.reduce((acc, book) => {
        acc[book.author] = (acc[book.author] || 0) + 1;
        return acc;
      }, {});

      const entries = Object.entries(authorCounts).sort((a, b) => b[1] - a[1]);
      const mostPopularAuthor = entries.length
        ? { name: entries[0][0], booksCount: entries[0][1] }
        : { name: '', booksCount: 0 };

      const addedDecade = Math.floor(action.payload.year / 10) * 10;
      const booksByDecadeAdd = {
        ...state.statistics.booksByDecade,
        [addedDecade]: (state.statistics.booksByDecade[addedDecade] || 0) + 1,
      };

      return {
        ...state,
        books: nextBooks,
        lastUpdated: new Date().toISOString(),
        statistics: {
          ...state.statistics,
          availableBooks: state.statistics.availableBooks + 1,
          totalBooks: state.statistics.totalBooks + 1,
          mostPopularAuthor,
          booksByDecade: booksByDecadeAdd,
        },
      };
    }
    case 'BOOK_REMOVE': {
      const nextBooks = state.books.filter((book) => book.id !== action.payload);

      const authorCounts = nextBooks.reduce((acc, book) => {
        acc[book.author] = (acc[book.author] || 0) + 1;
        return acc;
      }, {});

      const entries = Object.entries(authorCounts).sort((a, b) => b[1] - a[1]);
      const mostPopularAuthor = entries.length
        ? { name: entries[0][0], booksCount: entries[0][1] }
        : { name: '', booksCount: 0 };

      const removedBook = state.books.find((book) => book.id === action.payload);
      const removedDecade = removedBook ? Math.floor(removedBook.year / 10) * 10 : null;
      const booksByDecadeRemove = removedDecade
        ? {
            ...state.statistics.booksByDecade,
            [removedDecade]: Math.max(0, (state.statistics.booksByDecade[removedDecade] || 0) - 1),
          }
        : state.statistics.booksByDecade;

      return {
        ...state,
        books: nextBooks,
        statistics: {
          ...state.statistics,
          totalBooks: state.statistics.totalBooks - 1,
          availableBooks: state.statistics.availableBooks - 1,
          mostPopularAuthor,
          booksByDecade: booksByDecadeRemove,
        },
      };
    }
    case 'BOOK_UPDATE_INFO':
      return {
        ...state,
        books: state.books.map((book) => {
          if (book.id === action.payload.id) {
            return {
              ...book,
              title: action.payload.title,
              author: action.payload.author,
              year: action.payload.year,
            };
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
            return {
              ...book,
              isAvailable: !book.isAvailable,
            };
          }
          return book;
        }),
        readers: action.payload.isAvailable
          ? state.readers
          : state.readers.map((reader) => ({
              ...reader,
              borrowedBooks: reader.borrowedBooks.filter(
                (borrowedBookId) => borrowedBookId !== action.payload.id,
              ),
            })),
        lastUpdated: new Date().toISOString(),
        statistics: {
          ...state.statistics,
          availableBooks: action.payload.isAvailable
            ? state.statistics.availableBooks - 1
            : state.statistics.availableBooks + 1,
        },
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
            return {
              ...reader,
              borrowedBooks: [...reader.borrowedBooks, action.payload.bookId],
            };
          }
          return reader;
        }),
        books: state.books.map((book) => {
          if (book.id === action.payload.bookId) {
            return {
              ...book,
              isAvailable: false,
            };
          }
          return book;
        }),
        statistics: {
          ...state.statistics,
          borrowedBooks: state.statistics.borrowedBooks + 1,
          availableBooks: state.statistics.availableBooks - 1,
          activeReadersCount: state.readers.filter((reader) => {
            if (reader.id === action.payload.readerId) {
              return true;
            }
            return reader.borrowedBooks.length > 0;
          }).length,
        },
      };
    case 'BOOK_RETURN_FROM_READER':
      return {
        ...state,
        readers: state.readers.map((reader) => {
          if (reader.id === action.payload.readerId) {
            return {
              ...reader,
              borrowedBooks: reader.borrowedBooks.filter(
                (borr_book) => borr_book !== action.payload.bookId,
              ),
            };
          }
          return reader;
        }),
        books: state.books.map((book) => {
          if (book.id === action.payload.bookId) {
            return {
              ...book,
              isAvailable: true,
            };
          }
          return book;
        }),
        statistics: {
          ...state.statistics,
          borrowedBooks: state.statistics.borrowedBooks - 1,
          availableBooks: state.statistics.availableBooks + 1,
          activeReadersCount: state.readers.filter((reader) => {
            if (reader.id === action.payload.readerId) {
              return reader.borrowedBooks.length > 1;
            }
            return reader.borrowedBooks.length > 0;
          }).length,
        },
      };
    default:
      return state;
  }
};
export default bookReducer;

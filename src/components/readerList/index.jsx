import { connect } from 'react-redux';
import { useState } from 'react';
import styles from './styles.module.css';
import { removeReader, returnBook } from '../../redux/actions';

function ReaderList({ readers = [], books = [], dispatch }) {
  const [errorBookId, setErrorBookId] = useState(null);

  const handelDelete = (id, length) => {
    if (length === 0) {
      dispatch(removeReader(id));
    } else setErrorBookId(id);
  };

  const getTitleById = (bookId) => {
    {
      return books.map((book) => {
        if (bookId === book.id) return book.title;
      });
    }
  };

  const handelReturn = (readerId, bookId) => {
    const data = {
      readerId: readerId,
      bookId: bookId,
    };
    dispatch(returnBook(data));
  };

  return (
    <div>
      {readers.map((reader) => {
        return (
          <div className={styles.userContainer} key={reader.id}>
            <h2>{reader.name}</h2>
            <span>{reader.email}</span>
            <ul>
              {reader.borrowedBooks.map((borr_book, indx) => (
                <div key={indx}>
                  <li key={`${indx}68687`}>{getTitleById(borr_book)}</li>
                  <button onClick={() => handelReturn(reader.id, borr_book)}>Вернуть книгу</button>
                </div>
              ))}
            </ul>
            <div>
              <button onClick={() => handelDelete(reader.id, reader.borrowedBooks.length)}>
                Delete user
              </button>
              <span className={styles.errorMessage}>
                {errorBookId === reader.id
                  ? 'Нельзя удалить пользователя у которого есть книги'
                  : ''}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const mapStateToProps = (state) => {
  return {
    books: state.books,
    readers: state.readers,
  };
};
export default connect(mapStateToProps)(ReaderList);

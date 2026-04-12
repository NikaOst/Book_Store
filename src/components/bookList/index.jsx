import { connect } from 'react-redux';
import React, { useState } from 'react';
import BookItem from '../bookItem';
import { removeBook, toggleAvailability } from '../../redux/actions';
import styles from './styles.module.css';

function BookList({ books = [], dispatch }) {
  const [errorBookId, setErrorBookId] = useState(null);
  const [editBookId, setEditBookId] = useState(null);
  const handelRemove = (id, isAvailable) => {
    if (isAvailable) {
      setErrorBookId(null);
      dispatch(removeBook(id));
    } else setErrorBookId(id);
  };

  const handelAvailability = (id, isAvailable) => {
    const bookData = {
      id: id,
      isAvailable: isAvailable,
    };
    dispatch(toggleAvailability(bookData));
    if (!isAvailable && errorBookId === id) setErrorBookId(null);
  };

  return (
    <div>
      {books.map((book) => {
        return (
          <div className={styles.bookContainer} key={book.id}>
            <BookItem
              book={book}
              editMode={editBookId === book.id}
              setEditMode={setEditBookId}
            />
            <div>
              {editBookId !== book.id && (
                <div>
                  <div className={styles.btnContainer}>
                    <button onClick={() => setEditBookId(book.id)}>Edit</button>
                    <button onClick={() => handelRemove(book.id, book.isAvailable)}>Remove</button>
                    <button onClick={() => handelAvailability(book.id, book.isAvailable)}>
                      {book.isAvailable ? 'Set Not Available' : 'Set Available'}
                    </button>
                  </div>
                  <span className={styles.errorMessage}>
                    {errorBookId === book.id ? 'Нельзя удалить недоступный товар' : ''}
                  </span>
                </div>
              )}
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
  };
};
export default connect(mapStateToProps)(BookList);

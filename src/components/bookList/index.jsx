import { connect } from 'react-redux';
import React, { useEffect, useState } from 'react';
import BookItem from '../bookItem';
import { removeBook, toggleAvailability } from '../../redux/actions';

function BookList({ books = [], dispatch }) {
  const [errorMessage, setErrorMessage] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const handelRemove = (id, isAvailable) => {
    if (isAvailable) {
      dispatch(removeBook(id));
    } else setErrorMessage(true);
  };

  const handelAvailability = (id, isAvailable) => {
    const bookData = {
      id: id,
      isAvailable: isAvailable,
    };
    dispatch(toggleAvailability(bookData));
    if (!isAvailable) setErrorMessage(false);
  };

  return (
    <div>
      {books.map((book) => {
        return (
          <div key={book.id}>
            <BookItem book={book} editMode={editMode} setEditMode={() => setEditMode()} />
            <div>
              {!editMode && (
                <div>
                  <button onClick={() => setEditMode(true)}>Edit</button>
                  <button onClick={() => handelRemove(book.id, book.isAvailable)}>Remove</button>
                  {errorMessage ? 'Нельзя удалить недоступный товар' : ''}
                  <button onClick={() => handelAvailability(book.id, book.isAvailable)}>
                    {book.isAvailable ? 'Set Not Available' : 'Set Available'}
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
      {editMode && <button onClick={() => setEditMode(false)}>Back</button>}
    </div>
  );
}

const mapStateToProps = (state) => {
  return {
    books: state.books,
  };
};
export default connect(mapStateToProps)(BookList);

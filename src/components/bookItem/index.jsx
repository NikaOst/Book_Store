import React, { useState } from 'react';
import { updateBook, lendBook } from '../../redux/actions';
import { connect } from 'react-redux';
import { useForm } from 'react-hook-form';

function BookItem({ readers = [], book, editMode, setEditMode, dispatch }) {
  const { register, handleSubmit } = useForm({ mode: 'onSubmit' });
  const [user, setUser] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handelEdit = (data) => {
    const editedBook = {
      id: book.id,
      title: data.title || book.title,
      author: data.author || book.author,
      year: data.year || book.year,
    };
    dispatch(updateBook(editedBook));
    setEditMode(false);
  };

  const handelLend = () => {
    const userByEmail = readers.filter((reader) => {
      return reader.email === user;
    });
    if (!userByEmail.length) {
      setErrorMessage('Такой пользователь не найден');
    } else if (book.isAvailable) {
      setErrorMessage('');
      const data = {
        bookId: book.id,
        readerId: userByEmail[0].id,
      };
      dispatch(lendBook(data));
      setUser('');
    } else {
      setErrorMessage('Книга должна быть доступной');
    }
  };

  return (
    <div>
      {editMode ? (
        <form onSubmit={handleSubmit(handelEdit)}>
          <input {...register('title')} type="text" defaultValue={book.title} />
          <input {...register('author')} type="text" defaultValue={book.author} />
          <input {...register('year')} type="number" defaultValue={book.year} />
          <input type="submit" value={'Edit'} />
        </form>
      ) : (
        <div>
          <h1>{book.title}</h1>
          <p>By {book.author}</p>
          <span>Year: {book.year}</span>
          <div>
            <span>Lend to: </span>
            <input
              value={user}
              onChange={(e) => setUser(e.target.value)}
              type="text"
              placeholder="Users email..."
            />

            <div>
              <button onClick={() => handelLend()}>Lend</button>
              <span>{errorMessage}</span>
            </div>
          </div>
        </div>
      )}

      <span> {book.isAvailable ? 'Available' : 'Not Available'}</span>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    readers: state.readers,
  };
};

export default connect(mapStateToProps)(BookItem);

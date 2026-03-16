import React from 'react';
import { updateBook } from '../../redux/actions';
import { connect } from 'react-redux';
import { useForm } from 'react-hook-form';

function BookItem({ book, editMode, setEditMode, dispatch }) {
  const { register, handleSubmit } = useForm({ mode: 'onSubmit' });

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
        </div>
      )}

      <span> {book.isAvailable ? 'Available' : 'Not Available'}</span>
    </div>
  );
}

export default connect()(BookItem);

import { connect } from 'react-redux';
import React from 'react';
import { useForm } from 'react-hook-form';
import { addBook } from '../../redux/actions';

function BookForm({ dispatch }) {
  const { register, handleSubmit, reset } = useForm({ mode: 'onChange' });
  const formSubmit = (data) => {
    const newBook = {
      id: `${new Date().toISOString()}_data.title`,
      title: data.title,
      author: data.author,
      year: data.year,
      isAvailable: true,
    };
    dispatch(addBook(newBook));
    reset();
  };
  return (
    <form onSubmit={handleSubmit(formSubmit)}>
      <input
        {...register('title', { required: 'Все поля обазательны' })}
        type="text"
        placeholder="Title..."
      />
      <input
        {...register('author', { required: 'Все поля обазательны' })}
        type="text"
        placeholder="Author..."
      />
      <input
        {...register('year', { required: 'Все поля обазательны' })}
        type="number"
        placeholder="Year..."
      />
      <input type="submit" value={'Add new book'} />
    </form>
  );
}

export default connect()(BookForm);

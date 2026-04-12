import { connect } from 'react-redux';
import React from 'react';
import { useForm } from 'react-hook-form';
import { addBook } from '../../redux/actions';
import styles from './styles.module.css';

function BookForm({ dispatch }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onChange' });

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
    <form className={styles.bookForm} onSubmit={handleSubmit(formSubmit)}>
      <input
        {...register('title', { required: 'Все поля обазательны' })}
        type="text"
        placeholder="Title..."
      />
      {errors.title && <span>{errors.title.message}</span>}
      <input
        {...register('author', { required: 'Все поля обазательны' })}
        type="text"
        placeholder="Author..."
      />
      {errors.author && <span>{errors.author.message}</span>}
      <input
        {...register('year', {
          required: 'Все поля обазательны',
          pattern: {
            value: /^\d+$/,
            message: 'Год должен содержать только цифры',
          },
          maxLength: {
            value: 4,
            message: 'Год должен быть не более 4 символов',
          },
        })}
        type="text"
        maxLength={4}
        placeholder="Year..."
      />
      {errors.year && <span>{errors.year.message}</span>}

      <input type="submit" value={'Add new book'} />
    </form>
  );
}

export default connect()(BookForm);

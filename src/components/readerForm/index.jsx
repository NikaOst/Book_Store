import { connect } from 'react-redux';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { addReader } from '../../redux/actions';
import styles from './styles.module.css';

function ReaderForm({ dispatch, readers = [] }) {
  const { register, handleSubmit, reset } = useForm({ mode: 'onChange' });
  const [errorMessage, setErrorMessage] = useState('');

  const formSubmit = (data) => {
    const isExistEmail = readers.some((reader) => {
      return reader.email === data.email;
    });

    if (isExistEmail) {
      setErrorMessage('Пользователь с таким email уже существует');
      return;
    }

    const newReader = {
      id: `${new Date().toISOString()}_data.name`,
      name: data.name,
      email: data.email,
      borrowedBooks: [],
    };
    dispatch(addReader(newReader));
    setErrorMessage('');
    reset();
  };
  return (
    <form className={styles.userForm} onSubmit={handleSubmit(formSubmit)}>
      <input
        {...register('name', { required: 'Все поля обазательны' })}
        type="text"
        placeholder="Name..."
      />
      <input
        {...register('email', { required: 'Все поля обазательны' })}
        type="email"
        placeholder="Email..."
      />
      {errorMessage && <span>{errorMessage}</span>}
      <input type="submit" value={'Add new reader'} />
    </form>
  );
}

const mapStateToProps = (state) => {
  return {
    readers: state.readers,
  };
};

export default connect(mapStateToProps)(ReaderForm);

import { connect } from 'react-redux';
import { useForm } from 'react-hook-form';
import { addReader } from '../../redux/actions';

function ReaderForm({ dispatch }) {
  const { register, handleSubmit, reset } = useForm({ mode: 'onChange' });

  const formSubmit = (data) => {
    const newReader = {
      id: `${new Date().toISOString()}_data.name`,
      name: data.name,
      email: data.email,
      borrowedBooks: [],
    };
    dispatch(addReader(newReader));
    reset();
  };
  return (
    <form onSubmit={handleSubmit(formSubmit)}>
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
      <input type="submit" value={'Add new reader'} />
    </form>
  );
}

export default connect()(ReaderForm);

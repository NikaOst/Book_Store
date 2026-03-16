import './App.css';
import BookForm from './components/bookForm';
import BookList from './components/bookList';
import ReaderForm from './components/readerForm';
import ReaderList from './components/readerList';

function App() {
  return (
    <div className="main-container">
      <div>
        <BookForm />
        <BookList />
      </div>
      <div>
        <ReaderForm />
        <ReaderList />
      </div>
    </div>
  );
}

export default App;

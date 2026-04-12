import './App.css';
import BookForm from './components/bookForm';
import BookList from './components/bookList';
import ReaderForm from './components/readerForm';
import ReaderList from './components/readerList';
import StatisticPanel from './components/statisticPanel';

function App() {
  return (
    <div>
      <StatisticPanel />
      <div className="main-container">
        <div className="books-conatiner">
          <h1>Add new book</h1>
          <BookForm />
          <BookList />
        </div>
        <div className="users-conatiner">
          <h1>Add new user</h1>
          <ReaderForm />
          <ReaderList />
        </div>
      </div>
    </div>
  );
}

export default App;

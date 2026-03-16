import { createStore } from 'redux';
import bookReducer from '../redux/reducers/index';
const store = createStore(bookReducer);
export default store;

export const addBook = (data) => {
  return {
    type: 'BOOK_ADD',
    payload: data,
  };
};
export const removeBook = (data) => {
  return {
    type: 'BOOK_REMOVE',
    payload: data,
  };
};
export const updateBook = (data) => {
  return {
    type: 'BOOK_UPDATE_INFO',
    payload: data,
  };
};
export const toggleAvailability = (data) => {
  return {
    type: 'BOOK_TOGGLE_AVAILABILITY',
    payload: data,
  };
};
export const addReader = (data) => {
  return {
    type: 'READER_ADD',
    payload: data,
  };
};
export const removeReader = (data) => {
  return {
    type: 'READER_REMOVE',
    payload: data,
  };
};
export const lendBook = (data) => {
  return {
    type: 'BOOK_LEND_TO_READER',
    payload: data,
  };
};
export const returnBook = (data) => {
  return {
    type: 'BOOK_RETURN_FROM_READER',
    payload: data,
  };
};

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

import { combineReducers } from 'redux';

const initialPostsState = {
  posts: [],
};

const postsReducer = (state = initialPostsState, action) => {
  switch (action.type) {
    case 'SET_POSTS':
      return { ...state, posts: action.payload };
    default:
      return state;
  }
};

const initialUsersState = {
  users: [],
};

const usersReducer = (state = initialUsersState, action) => {
  switch (action.type) {
    case 'SET_USERS':
      return { ...state, users: action.payload };
    default:
      return state;
  }
};

export default combineReducers({
  posts: postsReducer,
  users: usersReducer,
});

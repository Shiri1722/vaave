import * as api from '../api/api';

// Fetch all posts and handle errors
export const fetchPostsAction = () => async (dispatch) => {
  try {
    const posts = await api.fetchPosts();
    dispatch({ type: 'SET_POSTS', payload: posts });
  } catch (error) {
    console.error('Failed to fetch posts:', error);
    // Optionally: dispatch({ type: 'SET_POSTS_ERROR', payload: error });
  }
};

// Fetch all users and handle errors
export const fetchUsersAction = () => async (dispatch) => {
  try {
    const users = await api.fetchUsers();
    dispatch({ type: 'SET_USERS', payload: users });
  } catch (error) {
    console.error('Failed to fetch users:', error);
    // Optionally: dispatch({ type: 'SET_USERS_ERROR', payload: error });
  }
};

import React from 'react';
import { Provider } from 'react-redux';
import store from './store/store';
import AppNavigator from './navigation/AppNavigator';

// Entry point of your React Native application
const App = () => (
  <Provider store={store}>
    <AppNavigator />
  </Provider>
);

export default App;

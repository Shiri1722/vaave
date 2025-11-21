import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PostsListScreen from '../screens/PostsListScreen';
import PostScreen from '../screens/PostScreen';
import UserScreen from '../screens/UserScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="PostsList">
      <Stack.Screen name="PostsList" component={PostsListScreen} options={{ title: 'Posts' }} />
      <Stack.Screen name="Post" component={PostScreen} options={{ title: 'Post Details' }} />
      <Stack.Screen name="User" component={UserScreen} options={{ title: 'User Details' }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;

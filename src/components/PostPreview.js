import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const PostPreview = ({ post, username, onPostPress, onUserPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPostPress}>
      <Text style={styles.title}>{post.title}</Text>
      <TouchableOpacity onPress={onUserPress}>
        <Text style={styles.username}>{username}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  username: {
    color: 'blue',
    marginTop: 5,
  },
});

export default PostPreview;

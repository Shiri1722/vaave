import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CommentItem = ({ comment }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.subject}>{comment.name}</Text>
      <Text>{comment.body}</Text>
      <Text style={styles.email}>{comment.email}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  subject: {
    fontWeight: 'bold',
  },
  email: {
    fontStyle: 'italic',
    color: 'gray',
    marginTop: 4,
  },
});

export default CommentItem;

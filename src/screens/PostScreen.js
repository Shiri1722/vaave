import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { fetchPostById, fetchCommentsByPostId, fetchUserById } from '../api/api';

const PostScreen = ({ route, navigation }) => {
  const { postId } = route.params;
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadData() {
      const postData = await fetchPostById(postId);
      setPost(postData);
      const userData = await fetchUserById(postData.userId);
      setUser(userData);
      const commentData = await fetchCommentsByPostId(postId);
      setComments(commentData);
    }
    loadData();
  }, [postId]);

  if (!post || !user) return <Text>Loading...</Text>;

  const renderComment = ({ item }) => (
    <View style={styles.commentContainer}>
      <Text style={styles.commentSubject}>{item.name}</Text>
      <Text>{item.body}</Text>
      <Text style={styles.commentEmail}>{item.email}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <TouchableOpacity onPress={() => navigation.navigate('User', { userId: user.id })}>
        <Text style={styles.username}>{user.username}</Text>
      </TouchableOpacity>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderComment}
        style={{ marginTop: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: { fontSize: 20, fontWeight: 'bold' },
  username: { color: 'blue', marginVertical: 10 },
  commentContainer: { marginBottom: 15, paddingBottom: 10, borderBottomWidth: 1, borderColor: '#ddd' },
  commentSubject: { fontWeight: 'bold' },
  commentEmail: { fontStyle: 'italic', color: 'gray', marginTop: 4 },
});

export default PostScreen;

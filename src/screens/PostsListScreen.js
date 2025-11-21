import React, { useEffect, useState } from 'react';
import { View, FlatList, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPostsAction, fetchUsersAction } from '../store/actions';

const PostsListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const posts = useSelector(state => state.posts.posts);
  const users = useSelector(state => state.users.users);
  const [search, setSearch] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);

  useEffect(() => {
    dispatch(fetchPostsAction());
    dispatch(fetchUsersAction());
  }, [dispatch]);

  useEffect(() => {
    const loweredSearch = search.toLowerCase();
    const filtered = posts.filter(post => {
      const user = users.find(u => u.id === post.userId);
      const username = user ? user.username.toLowerCase() : '';
      return post.title.toLowerCase().includes(loweredSearch) || username.includes(loweredSearch);
    });
    setFilteredPosts(filtered);
  }, [search, posts, users]);

  const renderPost = ({ item }) => {
    const user = users.find(u => u.id === item.userId);
    return (
      <TouchableOpacity
        style={styles.postContainer}
        onPress={() => navigation.navigate('Post', { postId: item.id })}
      >
        <Text style={styles.title}>{item.title}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('User', { userId: item.userId })}>
          <Text style={styles.username}>{user ? user.username : 'Unknown'}</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search by post title or username"
        value={search}
        onChangeText={setSearch}
        style={styles.searchBox}
      />
      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderPost}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  searchBox: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 5 },
  postContainer: { padding: 10, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontWeight: 'bold', fontSize: 16 },
  username: { color: 'blue', marginTop: 5 },
});

export default PostsListScreen;

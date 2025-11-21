import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { fetchUserById } from '../api/api';

const UserScreen = ({ route }) => {
  const { userId } = route.params;
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadUser() {
      const userData = await fetchUserById(userId);
      setUser(userData);
    }
    loadUser();
  }, [userId]);

  if (!user) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.username}>{user.username}</Text>
      <Text>Full name: {user.name}</Text>
      <Text>Email: {user.email}</Text>
      <Text>Website: {user.website}</Text>
      <Text>Company: {user.company?.name}</Text>
      <Text>Catch Phrase: {user.company?.catchPhrase}</Text>
      <Text>BS: {user.company?.bs}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  username: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});

export default UserScreen;

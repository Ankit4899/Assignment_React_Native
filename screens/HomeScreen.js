import React, { useEffect, useState } from "react";
import { View, FlatList, TextInput, ActivityIndicator } from "react-native";
import UserCard from "../components/UserCard";
import { fetchUsers } from "../services/api";

export default function HomeScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await fetchUsers();
    setUsers(data);
    setFilteredUsers(data);
    setLoading(false);
  };

  const handleSearch = (text) => {
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(text.toLowerCase()) ||
        user.email.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredUsers(filtered);
  };

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View>
      <TextInput
        placeholder="Search user"
        onChangeText={handleSearch}
        style={{ borderWidth: 1, margin: 10, padding: 10 }}
      />

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            onPress={() =>
              navigation.navigate("Details", { user: item })
            }
          />
        )}
      />
    </View>
  );
}
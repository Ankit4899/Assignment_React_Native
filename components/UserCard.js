import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function UserCard({ user, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        padding: 15,
        margin: 10,
        backgroundColor: "#fff",
        borderRadius: 8,
      }}
    >
      <Text>{user.name}</Text>
      <Text>{user.email}</Text>
      <Text>{user.phone}</Text>
      <Text>{user.company.name}</Text>
    </TouchableOpacity>
  );
}
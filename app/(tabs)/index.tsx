import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";

// Import components
import CounterExample from "@/components/CounterExample";
import NameInputExample from "@/components/NameInputExample";
import CounterWithStorage from "@/components/state and stroge/container/CounterWithStorage";
import UserCard from "@/components/UserCard";
import VariableCounter from "@/components/VariableCounter";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {/* User List Section */}
        <UserCard
          name="Jane Doe"
          avatarUrl="https://randomuser.me/api/portraits/women/44.jpg"
        />
        <UserCard
          name="John Smith"
          avatarUrl="https://randomuser.me/api/portraits/men/22.jpg"
        />
        <UserCard
          name="Alice Johnson"
          avatarUrl="https://randomuser.me/api/portraits/women/12.jpg"
        />
        <UserCard
          name="Bob Wilson"
          avatarUrl="https://randomuser.me/api/portraits/men/32.jpg"
        />
        <UserCard
          name="Emma Davis"
          avatarUrl="https://randomuser.me/api/portraits/women/65.jpg"
        />
        <UserCard
          name="Miss da"
          avatarUrl="https://tse2.mm.bing.net/th/id/OIP.APLq6sBOHiSy16LokdNwvwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"
        />

        {/* State Management Examples Section */}
        <View className="flex-1 bg-blue-300 p-4 rounded-xl mt-4">
          <CounterExample />
          <VariableCounter />
          <NameInputExample />
          <CounterWithStorage />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollViewContent: {
    padding: 16,
    paddingBottom: 40, // Increased for better scrolling at bottom
  }
});
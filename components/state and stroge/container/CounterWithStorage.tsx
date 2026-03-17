import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function CounterWithStorage() {
  const [count, setCount] = useState(0);
  const STORAGE_KEY = "@my_counter";

  // Load count from storage when component mounts
  useEffect(() => {
    const loadCount = async () => {
      try {
        const value = await AsyncStorage.getItem(STORAGE_KEY);
        if (value !== null) {
          setCount(parseInt(value));
        }
      } catch (e) {
        console.error("Failed to load count.", e);
      }
    };
    loadCount();
  }, []);

  const increaseCount = async () => {
    // Optimization: Use the functional update to ensure we have the latest state
    const newCount = count + 1;
    setCount(newCount);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, newCount.toString());
    } catch (e) {
      console.error("Failed to save count.", e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Count: {count}</Text>
      <View style={styles.buttonWrapper}>
        <Button title="Increase" onPress={increaseCount} color="#007AFF" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    margin: 10,
    elevation: 3, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  buttonWrapper: {
    width: "100%",
  },
});
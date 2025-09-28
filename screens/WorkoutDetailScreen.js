import React, { useState } from 'react';
import { View, Text, Image, Button, StyleSheet, FlatList } from 'react-native';
import * as FileSystem from 'expo-file-system';

export default function WorkoutDetailScreen({ route }) {
  const { workout } = route.params;
  const [bookmarked, setBookmarked] = useState(false);

  const toggleBookmark = async () => {
    setBookmarked(!bookmarked);
    // Example: Save to local file for offline caching
    if (!bookmarked) {
      await FileSystem.writeAsStringAsync(FileSystem.documentDirectory + `${workout.id}.json`, JSON.stringify(workout));
    } else {
      await FileSystem.deleteAsync(FileSystem.documentDirectory + `${workout.id}.json`);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: workout.image }} style={styles.image} />
      <Text style={styles.title}>{workout.title}</Text>
      <Text>Difficulty: {workout.difficulty}</Text>
      <Text>Duration: {workout.duration}</Text>
      <Button title={bookmarked ? "Remove Bookmark" : "Bookmark"} onPress={toggleBookmark} />
      <Text style={styles.stepsHeader}>Steps:</Text>
      <FlatList
        data={workout.steps}
        keyExtractor={(item, idx) => idx.toString()}
        renderItem={({ item }) => <Text style={styles.step}>{item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  image: { width: '100%', height: 200, borderRadius: 8, marginBottom: 12 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  stepsHeader: { marginTop: 16, fontWeight: 'bold' },
  step: { marginVertical: 4 }
});
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import * as FileSystem from 'expo-file-system';

export default function BookmarksScreen({ navigation }) {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const loadBookmarks = async () => {
      const files = await FileSystem.readDirectoryAsync(FileSystem.documentDirectory);
      const workoutFiles = files.filter(f => f.endsWith('.json'));
      const data = await Promise.all(
        workoutFiles.map(async f => {
          const content = await FileSystem.readAsStringAsync(FileSystem.documentDirectory + f);
          return JSON.parse(content);
        })
      );
      setBookmarks(data);
    };
    loadBookmarks();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Bookmarked Workouts</Text>
      <FlatList
        data={bookmarks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('WorkoutDetail', { workout: item })}>
            <View style={styles.item}>
              <Text style={styles.title}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  item: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 18 }
});
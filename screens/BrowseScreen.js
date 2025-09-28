import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import workouts from '../data/workouts.json';

export default function BrowseScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const filtered = workouts.filter(w =>
    w.title.toLowerCase().includes(query.toLowerCase()) ||
    w.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  );
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search workouts..."
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('WorkoutDetail', { workout: item })}>
            <View style={styles.item}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.tags}>{item.tags.join(', ')}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  search: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginBottom: 12 },
  item: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 18 },
  tags: { color: '#888' }
});
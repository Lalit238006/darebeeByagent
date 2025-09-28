import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import workouts from '../data/workouts.json';

export default function HomeScreen({ navigation }) {
  const featured = workouts.filter(w => w.featured);
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Featured</Text>
      <FlatList
        data={featured}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('WorkoutDetail', { workout: item })}>
            <View style={styles.tile}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={styles.title}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
        horizontal
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  tile: { marginRight: 16, alignItems: 'center' },
  image: { width: 100, height: 100, borderRadius: 8 },
  title: { marginTop: 8, fontSize: 16 }
});
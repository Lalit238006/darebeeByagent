import React from 'react';
import { View, Text, Button, Linking, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profile</Text>
      <Button title="Donate to Darebee" onPress={() => Linking.openURL('https://darebee.com/donate.html')} />
      <Text style={styles.info}>This is a read-only prototype. No login required.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  info: { marginTop: 24, color: '#888', textAlign: 'center' }
});
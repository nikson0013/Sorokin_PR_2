import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Skills() {
  return (
    <View style={styles.skills}>
      <Text style={styles.title}>Навыки</Text>
      <Text style={styles.list}>Figma, Illustrator, Photoshop</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  skills: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  list: {
    fontSize: 16,
    marginTop: 5,
  },
});
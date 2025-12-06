import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Skills from './Skills';

export default function UserCard() {
  return (
    <View style={styles.card}>
      <Image 
        source={require('../assets/avatar.jpg')} 
        style={styles.avatar}
      />
      <Text style={styles.name}>Сорокин Никита</Text>
      <Text style={styles.position}>UX/UI дизайнер</Text>
      <Text style={styles.email}>sorokin.na.2006@gmail.com</Text>

      <Skills />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,

    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  position: {
    fontSize: 16,
    color: '#555',
  },
  email: {
    fontSize: 14,
    color: '#777',
    marginBottom: 20,
  }
});
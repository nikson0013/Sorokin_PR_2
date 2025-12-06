import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Header, UserCard, Skills, Footer } from './components';

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.wrapping}>
        <UserCard />
        <Footer />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cdcffbff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 200,
    paddingBottom: 30,
  },
  wrapping: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});
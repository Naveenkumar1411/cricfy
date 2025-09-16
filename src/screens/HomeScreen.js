import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cricket Tournament Manager</Text>
      
      <TouchableOpacity 
        style={styles.menuButton}
        onPress={() => navigation.navigate('Teams')}
      >
        <Text style={styles.menuButtonText}>Manage Teams</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.menuButton}
        onPress={() => navigation.navigate('Players')}
      >
        <Text style={styles.menuButtonText}>Manage Players</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.menuButton}
        onPress={() => navigation.navigate('Matches')}
      >
        <Text style={styles.menuButtonText}>Manage Matches</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5fcff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },
  menuButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 5,
    marginVertical: 10,
  },
  menuButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
});

export default HomeScreen;
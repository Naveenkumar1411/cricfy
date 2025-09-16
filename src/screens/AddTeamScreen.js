import React, { useState } from 'react';
import { View, StyleSheet, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import database from '../database/database';

const AddTeamScreen = ({ navigation }) => {
  const [teamName, setTeamName] = useState('');

  const saveTeam = () => {
    if (!teamName.trim()) {
      Alert.alert('Error', 'Please enter a team name');
      return;
    }

    database.addTeam(teamName, (error, teamId) => {
      if (error) {
        console.error('Error saving team:', error);
        Alert.alert('Error', 'Failed to save team');
      } else {
        Alert.alert('Success', 'Team added successfully', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Team Name</Text>
      <TextInput
        style={styles.input}
        value={teamName}
        onChangeText={setTeamName}
        placeholder="Enter team name"
      />
      
      <TouchableOpacity style={styles.saveButton} onPress={saveTeam}>
        <Text style={styles.saveButtonText}>Save Team</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 5,
  },
  saveButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
});

export default AddTeamScreen;
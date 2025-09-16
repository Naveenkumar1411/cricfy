import React, { useState } from 'react';
import { View, StyleSheet, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // Updated import
import database from '../database/database';

const AddPlayerScreen = ({ route, navigation }) => {
    console.warn(teamId);
  const { teamId, teamName } = route.params;
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [role, setRole] = useState('Batsman');

  const savePlayer = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter player name');
      return;
    }

    const player = {
      name,
      age: age ? parseInt(age) : null,
      role,
      team_id: teamId
    };

    database.addPlayer(player, (error, playerId) => {
      if (error) {
        console.error('Error saving player:', error);
        Alert.alert('Error', 'Failed to save player');
      } else {
        Alert.alert('Success', 'Player added successfully', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Player Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter player name"
      />
      
      <Text style={styles.label}>Age</Text>
      <TextInput
        style={styles.input}
        value={age}
        onChangeText={setAge}
        placeholder="Enter age"
        keyboardType="numeric"
      />
      
      <Text style={styles.label}>Role</Text>
      <Picker
        selectedValue={role}
        style={styles.picker}
        onValueChange={(itemValue) => setRole(itemValue)}
      >
        <Picker.Item label="Batsman" value="Batsman" />
        <Picker.Item label="Bowler" value="Bowler" />
        <Picker.Item label="All-rounder" value="All-rounder" />
        <Picker.Item label="Wicket-keeper" value="Wicket-keeper" />
      </Picker>
      
      <TouchableOpacity style={styles.saveButton} onPress={savePlayer}>
        <Text style={styles.saveButtonText}>Save Player</Text>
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
  picker: {
    marginBottom: 20,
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

export default AddPlayerScreen;
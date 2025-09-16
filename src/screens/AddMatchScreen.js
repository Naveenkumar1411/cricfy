import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // Updated import
import database from '../database/database';

const AddMatchScreen = ({ navigation }) => {
  const [teams, setTeams] = useState([]);
  const [team1Id, setTeam1Id] = useState('');
  const [team2Id, setTeam2Id] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [status, setStatus] = useState('Scheduled');

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = () => {
    database.getTeams((error, results) => {
      if (error) {
        console.error('Error loading teams:', error);
        Alert.alert('Error', 'Failed to load teams');
      } else {
        setTeams(results);
      }
    });
  };

  const saveMatch = () => {
    if (!team1Id || !team2Id || !date || !venue) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (team1Id === team2Id) {
      Alert.alert('Error', 'Please select different teams');
      return;
    }

    const match = {
      team1_id: team1Id,
      team2_id: team2Id,
      date,
      venue,
      status
    };

    database.addMatch(match, (error, matchId) => {
      if (error) {
        console.error('Error saving match:', error);
        Alert.alert('Error', 'Failed to save match');
      } else {
        Alert.alert('Success', 'Match scheduled successfully', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Team 1</Text>
      <Picker
        selectedValue={team1Id}
        style={styles.picker}
        onValueChange={(itemValue) => setTeam1Id(itemValue)}
      >
        <Picker.Item label="Select Team 1" value="" />
        {teams.map(team => (
          <Picker.Item key={team.id} label={team.name} value={team.id} />
        ))}
      </Picker>
      
      <Text style={styles.label}>Team 2</Text>
      <Picker
        selectedValue={team2Id}
        style={styles.picker}
        onValueChange={(itemValue) => setTeam2Id(itemValue)}
      >
        <Picker.Item label="Select Team 2" value="" />
        {teams.map(team => (
          <Picker.Item key={team.id} label={team.name} value={team.id} />
        ))}
      </Picker>
      
      <Text style={styles.label}>Date</Text>
      <TextInput
        style={styles.input}
        value={date}
        onChangeText={setDate}
        placeholder="Enter match date (e.g., 2023-08-15)"
      />
      
      <Text style={styles.label}>Venue</Text>
      <TextInput
        style={styles.input}
        value={venue}
        onChangeText={setVenue}
        placeholder="Enter venue"
      />
      
      <Text style={styles.label}>Status</Text>
      <Picker
        selectedValue={status}
        style={styles.picker}
        onValueChange={(itemValue) => setStatus(itemValue)}
      >
        <Picker.Item label="Scheduled" value="Scheduled" />
        <Picker.Item label="In Progress" value="In Progress" />
        <Picker.Item label="Completed" value="Completed" />
        <Picker.Item label="Cancelled" value="Cancelled" />
      </Picker>
      
      <TouchableOpacity style={styles.saveButton} onPress={saveMatch}>
        <Text style={styles.saveButtonText}>Save Match</Text>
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

export default AddMatchScreen;
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import database from '../database/database';

const TeamsScreen = ({ navigation }) => {
  const [teams, setTeams] = useState([]);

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

  const deleteTeam = (teamId) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this team?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            database.deleteTeam(teamId, (error, result) => {
              if (error) {
                console.error('Error deleting team:', error);
                Alert.alert('Error', 'Failed to delete team');
              } else {
                loadTeams(); // Reload the teams list
              }
            });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => navigation.navigate('AddTeam')}
      >
        <Text style={styles.addButtonText}>Add New Team</Text>
      </TouchableOpacity>

      <FlatList
        data={teams}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.teamItem}>
            <Text style={styles.teamName}>{item.name}</Text>
            <Text style={styles.teamInfo}>Created: {new Date(item.created_at).toLocaleDateString()}</Text>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => navigation.navigate('Players', { teamId: item.id, teamName: item.name })}
              >
                <Text style={styles.actionButtonText}>View Players</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.deleteButton]}
                onPress={() => deleteTeam(item.id)}
              >
                <Text style={styles.actionButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 5,
    marginBottom: 20,
  },
  addButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
  teamItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    elevation: 2,
  },
  teamName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  teamInfo: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionButton: {
    backgroundColor: '#2196F3',
    padding: 8,
    borderRadius: 5,
    flex: 1,
    marginHorizontal: 5,
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  actionButtonText: {
    color: 'white',
    textAlign: 'center',
  },
});

export default TeamsScreen;
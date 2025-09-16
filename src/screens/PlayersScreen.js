import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import database from '../database/database';

const PlayersScreen = ({ route, navigation }) => {
  const { teamId, teamName } = route.params;
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    navigation.setOptions({ title: `${teamName} - Players` });
    loadPlayers();
  }, []);

  const loadPlayers = () => {
    database.getPlayersByTeam(teamId, (error, results) => {
      if (error) {
        console.error('Error loading players:', error);
        Alert.alert('Error', 'Failed to load players');
      } else {
        setPlayers(results);
      }
    });
  };

  const deletePlayer = (playerId) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this player?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            database.deletePlayer(playerId, (error, result) => {
              if (error) {
                console.error('Error deleting player:', error);
                Alert.alert('Error', 'Failed to delete player');
              } else {
                loadPlayers(); // Reload the players list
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
        onPress={() => navigation.navigate('AddPlayer', { teamId, teamName })}
      >
        <Text style={styles.addButtonText}>Add New Player</Text>
      </TouchableOpacity>

      <FlatList
        data={players}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.playerItem}>
            <Text style={styles.playerName}>{item.name}</Text>
            <Text style={styles.playerInfo}>Age: {item.age || 'N/A'}</Text>
            <Text style={styles.playerInfo}>Role: {item.role || 'N/A'}</Text>
            <TouchableOpacity 
              style={[styles.actionButton, styles.deleteButton]}
              onPress={() => deletePlayer(item.id)}
            >
              <Text style={styles.actionButtonText}>Delete</Text>
            </TouchableOpacity>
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
  playerItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    elevation: 2,
  },
  playerName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  playerInfo: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  actionButton: {
    backgroundColor: '#F44336',
    padding: 8,
    borderRadius: 5,
    marginTop: 10,
  },
  actionButtonText: {
    color: 'white',
    textAlign: 'center',
  },
});

export default PlayersScreen;
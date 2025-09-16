import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import database from '../database/database';

const MatchesScreen = ({ navigation }) => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = () => {
    database.getMatches((error, results) => {
      if (error) {
        console.error('Error loading matches:', error);
        Alert.alert('Error', 'Failed to load matches');
      } else {
        setMatches(results);
      }
    });
  };

  const deleteMatch = (matchId) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this match?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            database.deleteMatch(matchId, (error, result) => {
              if (error) {
                console.error('Error deleting match:', error);
                Alert.alert('Error', 'Failed to delete match');
              } else {
                loadMatches(); // Reload the matches list
              }
            });
          },
        },
      ]
    );
  };

  const getMatchStatusColor = (status) => {
    switch (status) {
      case 'Scheduled': return '#FF9800';
      case 'In Progress': return '#2196F3';
      case 'Completed': return '#4CAF50';
      case 'Cancelled': return '#F44336';
      default: return '#666';
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => navigation.navigate('AddMatch')}
      >
        <Text style={styles.addButtonText}>Schedule New Match</Text>
      </TouchableOpacity>

      <FlatList
        data={matches}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.matchItem}>
            <Text style={styles.matchTitle}>{item.team1_name} vs {item.team2_name}</Text>
            <Text style={styles.matchInfo}>Date: {item.date}</Text>
            <Text style={styles.matchInfo}>Venue: {item.venue}</Text>
            <View style={styles.statusContainer}>
              <Text style={[styles.matchStatus, { color: getMatchStatusColor(item.status) }]}>
                Status: {item.status}
              </Text>
            </View>
            {item.winner_name && (
              <Text style={styles.matchInfo}>Winner: {item.winner_name}</Text>
            )}
            
            <View style={styles.actions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => navigation.navigate('MatchDetail', { matchId: item.id })}
              >
                <Text style={styles.actionButtonText}>View Details</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.deleteButton]}
                onPress={() => deleteMatch(item.id)}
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
  matchItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    elevation: 2,
  },
  matchTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  matchInfo: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  statusContainer: {
    marginTop: 5,
  },
  matchStatus: {
    fontSize: 14,
    fontWeight: 'bold',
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

export default MatchesScreen;
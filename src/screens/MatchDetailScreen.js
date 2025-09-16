import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // Updated import
import database from '../database/database';

const MatchDetailScreen = ({ route, navigation }) => {
  const { matchId } = route.params;
  const [match, setMatch] = useState(null);
  const [teams, setTeams] = useState([]);
  const [editing, setEditing] = useState(false);
  const [team1Score, setTeam1Score] = useState('');
  const [team1Wickets, setTeam1Wickets] = useState('');
  const [team1Overs, setTeam1Overs] = useState('');
  const [team2Score, setTeam2Score] = useState('');
  const [team2Wickets, setTeam2Wickets] = useState('');
  const [team2Overs, setTeam2Overs] = useState('');
  const [winnerId, setWinnerId] = useState('');

  useEffect(() => {
    loadMatch();
    loadTeams();
  }, []);

  const loadMatch = () => {
    database.getMatches((error, results) => {
      if (error) {
        console.error('Error loading match:', error);
        Alert.alert('Error', 'Failed to load match details');
      } else {
        const currentMatch = results.find(m => m.id === matchId);
        if (currentMatch) {
          setMatch(currentMatch);
          setTeam1Score(currentMatch.team1_score.toString());
          setTeam1Wickets(currentMatch.team1_wickets.toString());
          setTeam1Overs(currentMatch.team1_overs.toString());
          setTeam2Score(currentMatch.team2_score.toString());
          setTeam2Wickets(currentMatch.team2_wickets.toString());
          setTeam2Overs(currentMatch.team2_overs.toString());
          setWinnerId(currentMatch.winner_id || '');
        }
      }
    });
  };

  const loadTeams = () => {
    database.getTeams((error, results) => {
      if (error) {
        console.error('Error loading teams:', error);
      } else {
        setTeams(results);
      }
    });
  };

  const updateScores = () => {
    database.updateMatchScore(matchId, 'team1', parseInt(team1Score), parseInt(team1Wickets), parseFloat(team1Overs), (error, result) => {
      if (error) {
        console.error('Error updating team1 score:', error);
        Alert.alert('Error', 'Failed to update scores');
        return;
      }
      
      database.updateMatchScore(matchId, 'team2', parseInt(team2Score), parseInt(team2Wickets), parseFloat(team2Overs), (error, result) => {
        if (error) {
          console.error('Error updating team2 score:', error);
          Alert.alert('Error', 'Failed to update scores');
        } else {
          Alert.alert('Success', 'Scores updated successfully');
          setEditing(false);
          loadMatch();
        }
      });
    });
  };

  const declareWinner = () => {
    if (!winnerId) {
      Alert.alert('Error', 'Please select a winner');
      return;
    }

    database.setMatchWinner(matchId, winnerId, (error, result) => {
      if (error) {
        console.error('Error setting winner:', error);
        Alert.alert('Error', 'Failed to set winner');
      } else {
        Alert.alert('Success', 'Winner declared successfully');
        loadMatch();
      }
    });
  };

  if (!match) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.matchTitle}>{match.team1_name} vs {match.team2_name}</Text>
      <Text style={styles.matchInfo}>Date: {match.date}</Text>
      <Text style={styles.matchInfo}>Venue: {match.venue}</Text>
      <Text style={[styles.matchStatus, { color: match.status === 'Completed' ? '#4CAF50' : '#FF9800' }]}>
        Status: {match.status}
      </Text>

      {match.status === 'Completed' && match.winner_name && (
        <Text style={styles.winnerText}>Winner: {match.winner_name}</Text>
      )}

      <View style={styles.scoreContainer}>
        <Text style={styles.scoreTitle}>Scores</Text>
        
        <View style={styles.teamScore}>
          <Text style={styles.teamName}>{match.team1_name}</Text>
          {editing ? (
            <View>
              <TextInput
                style={styles.scoreInput}
                value={team1Score}
                onChangeText={setTeam1Score}
                placeholder="Runs"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.scoreInput}
                value={team1Wickets}
                onChangeText={setTeam1Wickets}
                placeholder="Wickets"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.scoreInput}
                value={team1Overs}
                onChangeText={setTeam1Overs}
                placeholder="Overs"
                keyboardType="numeric"
              />
            </View>
          ) : (
            <Text style={styles.scoreText}>
              {match.team1_score}/{match.team1_wickets} ({match.team1_overs} overs)
            </Text>
          )}
        </View>

        <View style={styles.teamScore}>
          <Text style={styles.teamName}>{match.team2_name}</Text>
          {editing ? (
            <View>
              <TextInput
                style={styles.scoreInput}
                value={team2Score}
                onChangeText={setTeam2Score}
                placeholder="Runs"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.scoreInput}
                value={team2Wickets}
                onChangeText={setTeam2Wickets}
                placeholder="Wickets"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.scoreInput}
                value={team2Overs}
                onChangeText={setTeam2Overs}
                placeholder="Overs"
                keyboardType="numeric"
              />
            </View>
          ) : (
            <Text style={styles.scoreText}>
              {match.team2_score}/{match.team2_wickets} ({match.team2_overs} overs)
            </Text>
          )}
        </View>
      </View>

      {editing ? (
        <TouchableOpacity style={styles.saveButton} onPress={updateScores}>
          <Text style={styles.saveButtonText}>Save Scores</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.editButton} onPress={() => setEditing(true)}>
          <Text style={styles.editButtonText}>Edit Scores</Text>
        </TouchableOpacity>
      )}

      {match.status !== 'Completed' && (
        <View>
          <Text style={styles.label}>Declare Winner</Text>
          <Picker
            selectedValue={winnerId}
            style={styles.picker}
            onValueChange={(itemValue) => setWinnerId(itemValue)}
          >
            <Picker.Item label="Select Winner" value="" />
            <Picker.Item label={match.team1_name} value={match.team1_id} />
            <Picker.Item label={match.team2_name} value={match.team2_id} />
          </Picker>
          
          <TouchableOpacity style={styles.winnerButton} onPress={declareWinner}>
            <Text style={styles.winnerButtonText}>Declare Winner</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  matchTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  matchInfo: {
    fontSize: 16,
    marginBottom: 5,
  },
  matchStatus: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  winnerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 20,
  },
  scoreContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 5,
    marginBottom: 20,
    elevation: 2,
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  teamScore: {
    marginBottom: 15,
  },
  teamName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  scoreText: {
    fontSize: 16,
  },
  scoreInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 8,
    marginBottom: 5,
    fontSize: 16,
  },
  editButton: {
    backgroundColor: '#FF9800',
    padding: 15,
    borderRadius: 5,
    marginBottom: 20,
  },
  editButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
  saveButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 5,
    marginBottom: 20,
  },
  saveButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  picker: {
    marginBottom: 20,
  },
  winnerButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 5,
  },
  winnerButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
});

export default MatchDetailScreen;
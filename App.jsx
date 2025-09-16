import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import TeamsScreen from './src/screens/TeamsScreen';
import AddTeamScreen from './src/screens/AddTeamScreen';
import PlayersScreen from './src/screens/PlayersScreen';
import AddPlayerScreen from './src/screens/AddPlayerScreen';
import MatchesScreen from './src/screens/MatchesScreen';
import AddMatchScreen from './src/screens/AddMatchScreen';
import MatchDetailScreen from './src/screens/MatchDetailScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Teams" component={TeamsScreen} />
        <Stack.Screen name="AddTeam" component={AddTeamScreen} />
        <Stack.Screen name="Players" component={PlayersScreen} />
        <Stack.Screen name="AddPlayer" component={AddPlayerScreen} />
        <Stack.Screen name="Matches" component={MatchesScreen} />
        <Stack.Screen name="AddMatch" component={AddMatchScreen} />
        <Stack.Screen name="MatchDetail" component={MatchDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
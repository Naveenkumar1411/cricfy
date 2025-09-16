import SQLite from 'react-native-sqlite-storage';

// Open database
const db = SQLite.openDatabase(
  { name: 'cricket_tournament.db', location: 'default' },
  () => {
    console.log('Database opened successfully');
    initializeDatabase();
  },
  error => {
    console.error('Error opening database: ', error);
  }
);

// Initialize database tables
const initializeDatabase = () => {
  db.transaction(tx => {
    // Create teams table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS teams (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      [],
      () => console.log('Teams table created successfully'),
      error => console.error('Error creating teams table: ', error)
    );

    // Create players table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS players (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER,
        role TEXT,
        team_id INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE CASCADE
      )`,
      [],
      () => console.log('Players table created successfully'),
      error => console.error('Error creating players table: ', error)
    );

    // Create matches table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS matches (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        team1_id INTEGER,
        team2_id INTEGER,
        date TEXT,
        venue TEXT,
        status TEXT DEFAULT 'Scheduled',
        team1_score INTEGER DEFAULT 0,
        team1_wickets INTEGER DEFAULT 0,
        team1_overs REAL DEFAULT 0,
        team2_score INTEGER DEFAULT 0,
        team2_wickets INTEGER DEFAULT 0,
        team2_overs REAL DEFAULT 0,
        winner_id INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (team1_id) REFERENCES teams (id),
        FOREIGN KEY (team2_id) REFERENCES teams (id),
        FOREIGN KEY (winner_id) REFERENCES teams (id)
      )`,
      [],
      () => console.log('Matches table created successfully'),
      error => console.error('Error creating matches table: ', error)
    );
  });
};

// Team operations
const addTeam = (name, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO teams (name) VALUES (?)',
      [name],
      (_, result) => callback(null, result.insertId),
      (_, error) => callback(error, null)
    );
  });
};

const getTeams = (callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM teams ORDER BY name',
      [],
      (_, result) => callback(null, result.rows.raw()),
      (_, error) => callback(error, null)
    );
  });
};

const deleteTeam = (id, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM teams WHERE id = ?',
      [id],
      (_, result) => callback(null, result.rowsAffected),
      (_, error) => callback(error, null)
    );
  });
};

// Player operations
const addPlayer = (player, callback) => {
  const { name, age, role, team_id } = player;
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO players (name, age, role, team_id) VALUES (?, ?, ?, ?)',
      [name, age, role, team_id],
      (_, result) => callback(null, result.insertId),
      (_, error) => callback(error, null)
    );
  });
};

const getPlayersByTeam = (teamId, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM players WHERE team_id = ? ORDER BY name',
      [teamId],
      (_, result) => callback(null, result.rows.raw()),
      (_, error) => callback(error, null)
    );
  });
};

const deletePlayer = (id, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM players WHERE id = ?',
      [id],
      (_, result) => callback(null, result.rowsAffected),
      (_, error) => callback(error, null)
    );
  });
};

// Match operations
const addMatch = (match, callback) => {
  const { team1_id, team2_id, date, venue, status } = match;
  db.transaction(tx => {
    tx.executeSql(
      `INSERT INTO matches (team1_id, team2_id, date, venue, status) 
       VALUES (?, ?, ?, ?, ?)`,
      [team1_id, team2_id, date, venue, status],
      (_, result) => callback(null, result.insertId),
      (_, error) => callback(error, null)
    );
  });
};

const getMatches = (callback) => {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT m.*, t1.name as team1_name, t2.name as team2_name, w.name as winner_name
       FROM matches m
       LEFT JOIN teams t1 ON m.team1_id = t1.id
       LEFT JOIN teams t2 ON m.team2_id = t2.id
       LEFT JOIN teams w ON m.winner_id = w.id
       ORDER BY m.date DESC`,
      [],
      (_, result) => callback(null, result.rows.raw()),
      (_, error) => callback(error, null)
    );
  });
};

const updateMatchScore = (matchId, team, score, wickets, overs, callback) => {
  const fieldPrefix = team === 'team1' ? 'team1' : 'team2';
  db.transaction(tx => {
    tx.executeSql(
      `UPDATE matches 
       SET ${fieldPrefix}_score = ?, ${fieldPrefix}_wickets = ?, ${fieldPrefix}_overs = ?
       WHERE id = ?`,
      [score, wickets, overs, matchId],
      (_, result) => callback(null, result.rowsAffected),
      (_, error) => callback(error, null)
    );
  });
};

const setMatchWinner = (matchId, winnerId, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE matches SET winner_id = ?, status = "Completed" WHERE id = ?',
      [winnerId, matchId],
      (_, result) => callback(null, result.rowsAffected),
      (_, error) => callback(error, null)
    );
  });
};

const deleteMatch = (id, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM matches WHERE id = ?',
      [id],
      (_, result) => callback(null, result.rowsAffected),
      (_, error) => callback(error, null)
    );
  });
};

export default {
  addTeam,
  getTeams,
  deleteTeam,
  addPlayer,
  getPlayersByTeam,
  deletePlayer,
  addMatch,
  getMatches,
  updateMatchScore,
  setMatchWinner,
  deleteMatch,
};
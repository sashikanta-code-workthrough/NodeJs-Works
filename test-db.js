import mysql from 'mysql2';

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root123',
    database: 'auth_db'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Successfully connected to MySQL!');
    
    // Test query
    connection.query('SELECT 1 + 1 AS solution', (err, results) => {
        if (err) {
            console.error('Error running query:', err);
            return;
        }
        console.log('Test query result:', results[0].solution);
        connection.end();
    });
});
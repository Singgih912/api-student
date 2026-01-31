const mysql = require('mysql');

let connection;

if (process.env.NODE_ENV === 'test') {
  // MOCK CONNECTION
  connection = {
    query: (sql, params, callback) => {
      callback(null, []);
    }
  };
} else {
  connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'sekolah'
  });
}

module.exports = connection;
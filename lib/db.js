const mysql = require('mysql');

function dbQuery(sqlString, cb) {
  const conn = mysql.createConnection({ host: 'localhost', user: 'root', database: 'app' });
  conn.query(sqlString, (err, rows) => {
    conn.end();
    cb(err, rows);
  });
}

module.exports = { dbQuery };

const db = require('../db');

class Restaurant {
  static getAll(callback) {
    db.query('SELECT * FROM restaurants', callback);
  }

 static search(query, callback) {
  // Search across name, cuisine, venue, and occasion
  const sql = `
    SELECT * FROM restaurants
    WHERE res_name LIKE ? OR cuisine LIKE ? OR venue LIKE ? OR occasion LIKE ?
  `;
  const param = `%${query}%`;
  db.query(sql, [param, param, param, param], callback);
}
}

module.exports = Restaurant;
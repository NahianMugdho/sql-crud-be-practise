const db = 
require('../config/db'); 
const Testing = { 
getAll: cb => db.query("SELECT * FROM testing", cb), 
  create: (data, cb) => {
    // Corrected to only insert into the columns that aren't auto-generated.
    db.query(
      "INSERT INTO testing (username, email, password) VALUES (?, ?, ?)",
      [data.username, data.email, data.password],
      cb
    );
  },

  update: (data, cb) => {
    // Corrected to use the existing table columns (username, email, password).
    // The WHERE clause is also corrected to use the 'id' field.
    db.query(
      "UPDATE testing SET username=?, email=?, password=? WHERE id=?",
      [data.username, data.email, data.password, data.id],
      cb
    );
  },
delete: (id, cb) => 
db.query("DELETE FROM testing WHERE ID=?", [id], cb) 
}; 
module.exports = Testing; 
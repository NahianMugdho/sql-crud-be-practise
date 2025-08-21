const Testing = require('../Model/testingModel');

exports.getAll = (req, res) => {
 Testing.getAll((err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

exports.create = (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "Username, email, and password are required" });
  }

  Testing.create({ username, email, password }, (err, newItem) => {
    if (err) return res.status(500).json(err);
    res.status(201).json(newItem);
  });
};
exports.delete = (req, res) => {
  const { id } = req.params;
  Testing.delete(id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted successfully" });
  });
};

exports.update = (req, res) => {
  const { id } = req.params;
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: "Username, email, and password are required" });
  }

  Testing.update({ id, username, email, password }, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ id: id, username, email, password });
  });
};
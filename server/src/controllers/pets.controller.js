const pool = require('../config/db');

const addPet = async (req, res) => {
  const { name, species, breed, birthdate, sex } = req.body;
  const owner_id = req.user.id;

  if (!name || !species || !sex) {
    return res.status(400).json({ message: 'Name, species, and sex are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO pets (owner_id, name, species, breed, birthdate, sex) VALUES (?, ?, ?, ?, ?, ?)',
      [owner_id, name, species, breed || null, birthdate || null, sex]
    );
    res.status(201).json({ message: 'Pet added successfully', petId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getMyPets = async (req, res) => {
  const owner_id = req.user.id;

  try {
    const [pets] = await pool.query('SELECT * FROM pets WHERE owner_id = ?', [owner_id]);
    res.json(pets);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const deletePet = async (req, res) => {
  const { id } = req.params;
  const owner_id = req.user.id;

  try {
    const [result] = await pool.query(
      'DELETE FROM pets WHERE id = ? AND owner_id = ?',
      [id, owner_id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Pet not found' });
    }
    res.json({ message: 'Pet deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { addPet, getMyPets, deletePet };
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const pool = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Barks & Meows API is running' });
});

pool.getConnection()
  .then(() => console.log('Database connected successfully'))
  .catch(err => console.error('Database connection failed:', err.message));

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);

const petsRoutes = require('./routes/pets.routes');
app.use('/api/pets', petsRoutes);

app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});

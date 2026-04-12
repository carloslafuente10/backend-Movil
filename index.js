const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();


app.use(cors());
app.use(express.json());

// conexión a PostgreSQL 
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'PrograMovil',
  password: 'carlos',
  port: 5432,
});


app.get('/recetas', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM recetas_app.receta');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error en servidor');
  }
});

// servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
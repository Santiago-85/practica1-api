const db = require('../db'); 
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken');

const createUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'El email y la contraseña son requeridos' });
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const queryText = 'INSERT INTO users(email, password) VALUES($1, $2) RETURNING id, email, created_at';
    const values = [email, hashedPassword];

    const { rows } = await db.query(queryText, values);

    res.status(201).json(rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Este correo electronico ya existe' });
  }
};



const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'El email y la contraseña son requeridos' });
  }

  try {
    const queryText = 'SELECT * FROM users WHERE email = $1';
    const { rows } = await db.query(queryText, [email]);

    if (rows.length === 0) {
      return res.status(400).json({ error: 'Credenciales inválidas' });
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: 'Credenciales inválidas' });
    }

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
      (error, token) => {
        if (error) throw error;
        res.json({ token });
      }
    );

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};


const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const queryText = 'SELECT id, email, created_at FROM users WHERE id = $1';
    const { rows } = await db.query(queryText, [userId]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const getMessagesByUser = async (req, res) => {
  const { id } = req.params;

  try {
    const queryText = 'SELECT * FROM messages WHERE user_id = $1 ORDER BY created_at DESC';
    const { rows } = await db.query(queryText, [id]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const followUser = async (req, res) => {
  const followerId = req.user.id; 
  const { id: followingId } = req.params; 

  if (followerId == followingId) {
    return res.status(400).json({ error: 'No puedes seguirte a ti mismo' });
  }

  try {
    const queryText = 'INSERT INTO followers(follower_id, following_id) VALUES($1, $2)';
    await db.query(queryText, [followerId, followingId]);
    res.status(200).json({ message: 'Ahora estás siguiendo a este usuario' });
  } catch (error) {
    if (error.code === '23505') { 
      return res.status(400).json({ error: 'Ya sigues a este usuario' });
    }
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const unfollowUser = async (req, res) => {
  const followerId = req.user.id;
  const { id: followingId } = req.params;

  try {
    const queryText = 'DELETE FROM followers WHERE follower_id = $1 AND following_id = $2';
    const result = await db.query(queryText, [followerId, followingId]);

    if (result.rowCount === 0) {
      return res.status(400).json({ error: 'No estabas siguiendo a este usuario' });
    }

    res.status(200).json({ message: 'Has dejado de seguir a este usuario' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor, no se ha dejado de seguir al usuario' });
  }
};

const deleteUser = async (req, res) => {
  const userId = req.user.id;

  try {
    const queryText = 'DELETE FROM users WHERE id = $1';
    await db.query(queryText, [userId]);

    res.status(200).json({ message: 'Usuario y todos sus datos han sido eliminados correctamente.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor, no se ha podido eliminar el usuario' });
  }
};

module.exports = {
  createUser,
  loginUser,
  getUserProfile,
  getMessagesByUser,
  followUser,  
  unfollowUser,
  deleteUser,
};
const db = require('../db');

const createMessage = async (req, res) => {
  const { content } = req.body;

  const authorId = req.user.id;

  if (!content) {
    return res.status(400).json({ error: 'El contenido del mensaje es requerido' });
  }

  try {
    const queryText = 'INSERT INTO messages(user_id, content) VALUES($1, $2) RETURNING *';
    const values = [authorId, content];

    const { rows } = await db.query(queryText, values);

    res.status(201).json(rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const getLatestMessages = async (req, res) => {
  try {
    const queryText = `
      SELECT 
        messages.id, 
        messages.content, 
        messages.created_at, 
        users.email 
      FROM messages 
      JOIN users ON messages.user_id = users.id 
      ORDER BY messages.created_at DESC 
      LIMIT 10
    `;

    const { rows } = await db.query(queryText);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const getFeedForUser = async (req, res) => {
  const userId = req.user.id;

  try {
    const followingQuery = 'SELECT following_id FROM followers WHERE follower_id = $1';
    const { rows: followingRows } = await db.query(followingQuery, [userId]);

    if (followingRows.length === 0) {
      return res.status(200).json({ 
        message: 'No sigues a ningún usuario. ¡Encuentra a alguien a quien seguir!' 
      });
    }

    const followingIds = followingRows.map(row => row.following_id);

    const messagesQuery = `
      SELECT m.id, m.content, m.created_at, u.email 
      FROM messages m
      JOIN users u ON m.user_id = u.id
      WHERE m.user_id = ANY($1)
      ORDER BY m.created_at DESC
    `;
    const { rows: messages } = await db.query(messagesQuery, [followingIds]);

    if (messages.length === 0) {
      return res.status(200).json({ 
        message: 'Los usuarios que sigues no han publicado nada todavía.' 
      });
    }

    res.json(messages);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const searchMessages = async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Se requiere un término de búsqueda (query param "q")' });
  }

  try {
    const queryText = `
      SELECT m.id, m.content, m.created_at, u.email 
      FROM messages m
      JOIN users u ON m.user_id = u.id
      WHERE m.content ILIKE $1
      ORDER BY m.created_at DESC
    `;
    const values = [`%${q}%`];

    const { rows } = await db.query(queryText, values);

    if (rows.length === 0) {
      return res.status(200).json({ message: 'No se encontraron mensajes que coincidan con tu búsqueda.' });
    }

    res.json(rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = {
  createMessage,
  getLatestMessages,
  getFeedForUser,
  searchMessages,
};
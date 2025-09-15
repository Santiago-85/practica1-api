// src/routes/messageRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { createMessage, getLatestMessages, getFeedForUser, searchMessages } = require('../controllers/messageController');

/**
 * @swagger
 * /messages:
 *   post:
 *     summary: Crea un nuevo mensaje
 *     tags: [Messages]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 description: El texto del mensaje.
 *     responses:
 *       '201':
 *         description: Mensaje creado exitosamente.
 *       '400':
 *         description: El contenido del mensaje es requerido.
 *       '401':
 *         description: Token no válido o no proporcionado.
 */

router.post('/', authMiddleware, createMessage);

/**
 * @swagger
 * /messages/latest:
 *   get:
 *     summary: Obtiene los últimos 10 mensajes de la plataforma
 *     tags: [Messages]
 *     responses:
 *       '200':
 *         description: Una lista de los 10 mensajes más recientes.
 *       '500':
 *         description: Error interno del servidor.
 */


router.get('/latest', getLatestMessages);

/**
 * @swagger
 * /messages/feed:
 *   get:
 *     summary: Obtiene los mensajes de los usuarios que el usuario autenticado sigue
 *     tags: [Messages]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Un array de mensajes o un mensaje contextual si el feed está vacío.
 *       '401':
 *         description: Token no válido o no proporcionado.
 */

router.get('/feed', authMiddleware, getFeedForUser);

/**
 * @swagger
 * /messages/search:
 *   get:
 *     summary: Busca mensajes que contengan un texto específico
 *     tags: [Messages]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         required: true
 *         description: El término de búsqueda para encontrar en el contenido de los mensajes.
 *     responses:
 *       '200':
 *         description: Una lista de mensajes que coinciden con la búsqueda, o un mensaje si no hay resultados.
 *       '400':
 *         description: El término de búsqueda 'q' es requerido.
 */

router.get('/search', searchMessages);

module.exports = router;
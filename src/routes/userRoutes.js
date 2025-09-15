const express = require('express');
const router = express.Router(); 
const { createUser, loginUser, getUserProfile, getMessagesByUser, followUser, unfollowUser, deleteUser} = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');


/**
 * @swagger
 * /users:
 *   post:                                 
 *     summary: Crea un nuevo usuario      
 *     tags: [Users]                     
 *     requestBody:                      
 *       required: true                  
 *       content:                        
 *         application/json:             
 *           schema:                     
 *             type: object              
 *             required:                 
 *               - email
 *               - password
 *             properties:               
 *               email:                  
 *                 type: string          
 *                 description: El correo electrónico del usuario.
 *               password:               
 *                 type: string          
 *                 description: La contraseña del usuario.
 *     responses:                        
 *       '201':                          
 *         description: Usuario creado exitosamente.
 *       '400':                          
 *         description: Faltan el email o la contraseña.
 */

router.post('/', createUser);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Inicia sesión para un usuario
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Login exitoso, devuelve un token.
 *       '400':
 *         description: Credenciales inválidas.
 */

router.post('/login', loginUser);

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Obtiene el perfil del usuario autenticado
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Perfil del usuario obtenido exitosamente.
 *       '401':
 *         description: Token no válido o no proporcionado.
 */

router.get('/me', authMiddleware, getUserProfile);

/**
 * @swagger
 * /users/{id}/messages:
 *   get:
 *     summary: Obtiene todos los mensajes de un usuario específico
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del usuario cuyos mensajes se quieren ver.
 *     responses:
 *       '200':
 *         description: Una lista de los mensajes del usuario.
 *       '500':
 *         description: Error interno del servidor.
 */

router.get('/:id/messages', getMessagesByUser);

/**
 * @swagger
 * /users/{id}/follow:
 *   post:
 *     summary: Permite a un usuario autenticado seguir a otro usuario
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         escription: El ID del usuario a seguir.
 *     responses:
 *       '200':
 *         description: Ahora estás siguiendo a este usuario.
 *       '400':
 *         description: Ya sigues a este usuario o intentas seguirte a ti mismo.
 *       '401':
 *         description: Token no válido o no proporcionado.
 */

router.post('/:id/follow', authMiddleware, followUser);

/**
 * @swagger
 * /users/{id}/follow:
 *   delete:
 *     summary: Permite a un usuario autenticado dejar de seguir a otro usuario
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del usuario a dejar de seguir.
 *     responses:
 *       '200':
 *         description: Has dejado de seguir a este usuario.
 *       '400':
 *         description: No estabas siguiendo a este usuario.
 *       '401':
 *         description: Token no válido o no proporcionado.
 */

router.delete('/:id/follow', authMiddleware, unfollowUser);

/**
 * @swagger
 * /users/me:
 *   delete:
 *     summary: Elimina la cuenta del usuario autenticado
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Usuario y datos eliminados correctamente.
 *       '401':
 *         description: Token no válido o no proporcionado.
 */

router.delete('/me', authMiddleware, deleteUser);

module.exports = router;
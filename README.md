# Práctica #1 - API de Microblogging con Express y PostgreSQL

API RESTful desarrollada como parte de la Práctica #1 del curso. La aplicación gestiona usuarios, mensajes y un sistema de seguimiento, sirviendo como backend para una plataforma de microblogging.

## Características

- Creación y autenticación de usuarios mediante JSON Web Tokens (JWT).
- Creación, visualización y búsqueda de mensajes.
- Sistema para seguir y dejar de seguir a otros usuarios.
- Feed personalizado que muestra mensajes de los usuarios seguidos.
- Eliminación segura de cuentas de usuario y todos sus datos asociados.
- Documentación completa e interactiva de la API con OpenAPI (Swagger).

## Tecnologías Utilizadas 

- **Backend:** Node.js, Express.js
- **Base de Datos:** PostgreSQL
- **Autenticación:** JWT, bcrypt.js
- **Documentación:** Swagger (OpenAPI)

---

## Instalación y Uso Local 

Sigue estos pasos para ejecutar el proyecto en tu máquina.

1.  **Clona el repositorio:**
    ```bash
    git clone [https://github.com/Santiago-85/practica1-api.git](https://github.com/Santiago-85/practica1-api.git)
    ```
    
2.  **Instala las dependencias:**
    Navega a la carpeta del proyecto y ejecuta:
    ```bash
    npm install
    ```

3.  **Configura las variables de entorno:**
    Crea un archivo llamado `.env` en la raíz del proyecto y añade las siguientes variables con tus credenciales:
    ```
    DB_USER=postgres
    DB_HOST=localhost
    DB_DATABASE=practica1_db
    DB_PASSWORD=tu_contraseña_de_postgres
    DB_PORT=5432
    JWT_SECRET=un_secreto_largo_y_seguro_para_jwt
    ```

4.  **Inicia el servidor en modo de desarrollo:**
    ```bash
    npm run dev
    ```
    El servidor estará corriendo en `http://localhost:3000`.

---

## Documentación del API 📖

La documentación completa de todos los endpoints, con la posibilidad de probarlos interactivamente, está disponible una vez que el servidor está corriendo en:

**[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**
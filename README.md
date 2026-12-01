# API REST CRUD de Productos (Node.js, Express, Firebase Firestore y JWT)

API REST desarrollada con Node.js y Express (ES Modules), conectada a Firebase Firestore y protegida con autenticación mediante JSON Web Tokens (JWT). Incluye un archivo `tester.html` para probar todo el flujo desde el navegador web sin necesidad de abrir Postman.

## Arquitectura del proyecto

El código está organizado en capas para separar responsabilidades:

* **Routes (`src/Routes/`):** define los endpoints (`products.routes.js`, `auth.routes.js`) y aplica la validación de token JWT en rutas protegidas.
* **Controllers (`src/Controllers/`):** recibe las peticiones HTTP, valida los datos de entrada y arma las respuestas.
* **Services (`src/Services/`):** capa intermedia entre controladores y modelos (`products.services.js`).
* **Models (`src/Models/`):** interactúa con Firebase Firestore (`actualizarProducto`, consultas y operaciones CRUD).
* **`tester.html`:** interfaz simple en el navegador que funciona como un front-end de prueba rápido para ejecutar login, `POST`, `GET`, `PUT`, `UPDATE` y `DELETE` sin depender de Postman.

## Requisitos previos

* Node.js (con soporte para ES Modules y `node --watch`)
* Proyecto configurado en Firebase Firestore
* Variables de entorno definidas en un archivo `.env` (no incluido en el repositorio)

## Configuración de variables de entorno

Crea un archivo `.env` en la raíz del proyecto con las credenciales de Firebase y la clave secreta de JWT:

```env
PORT=3000
JWT_SECRET=tu_clave_secreta

FIREBASE_API_KEY=tu_api_key
FIREBASE_AUTH_DOMAIN=tu_auth_domain
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_STORAGE_BUCKET=tu_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
FIREBASE_APP_ID=tu_app_id

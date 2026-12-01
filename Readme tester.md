## Probador web (`tester.html`)

Herramienta en HTML/JS para probar autenticación JWT y operaciones CRUD contra la API sin usar Postman.

### Cómo abrirlo
1. Abrí el archivo `tester.html` directamente en tu navegador (doble clic desde el explorador o arrastrándolo a una pestaña).
2. No hace falta tener `npm start` corriendo si vas a apuntar al entorno de producción en Vercel.

### Paso 0: Configurar la URL base de la API
Elegí el entorno desde el selector o escribí la URL base manualmente en el campo correspondiente (sin barra `/` al final):

* **Producción (Vercel):** `https://back-end-proyecto-final-2026-2.vercel.app/api`
* **Local:** `http://127.0.0.1:3000/api` *(requiere tener el servidor levantado con `npm start`)*

### Cómo funciona el flujo de pruebas
1. **Login (`POST /auth/login`):** ingresá email y contraseña y pulsá **Iniciar sesion**. Si las credenciales son válidas, guarda el token JWT en memoria para enviarlo en las rutas protegidas (`Authorization: Bearer <token>`).
2. **Crear producto (`POST /products/create`):** completá `nombre`, `categoria` (se recorta con `.trim()` para evitar espacios accidentales) y `precio` (numérico, sin notación científica `e`/`+`/`-`). Si la respuesta devuelve un `id`, se autocompleta en la sección 3.
3. **Listar, filtrar, buscar o borrar:**
   * **Listar todos (`GET /products`):** trae todos los productos almacenados.
   * **Filtrar:** filtra por categoría (`?category=...`).
   * **Buscar ID (`GET /products/:id`):** consulta un producto puntual por su ID de Firestore.
   * **Borrar ID (`DELETE /products/:id`):** elimina el producto indicado usando el token JWT.
4. **Editar producto (`PUT /products/:id`):** toma el ID cargado en la sección 3 y actualiza solo los campos que completes (`nombre`, `categoria` y/o `precio`).
5. **Consola de respuesta:** en la columna derecha se muestra el código de estado HTTP y el JSON (o texto) devuelto por el servidor.
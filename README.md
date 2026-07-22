# Chat API - Trabajo Final Integrador

API RESTful para clon de chat construida con **Node.js**, **Express** y **MongoDB**.

## Funcionalidades

- Autenticación con JWT (registro y login)
- CRUD de usuarios
- Creación y listado de chats (individuales y grupales)
- Envío y recuperación de mensajes con paginación
- Validación de datos con Zod
- Manejo de errores centralizado
- Variables de entorno con dotenv
- Respuestas estandarizadas (`{ success, data, message }`)

## Tecnologías

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **MongoDB + Mongoose** - Base de datos y ODM
- **JWT** - Autenticación
- **bcryptjs** - Hash de contraseñas
- **Zod** - Validación de esquemas
- **dotenv** - Variables de entorno
- **cors** - Manejo de CORS

## Instalación y ejecución

### Requisitos previos

- Node.js v18+
- MongoDB (local o en la nube, ej: [MongoDB Atlas](https://www.mongodb.com/atlas))

### Pasos

1. **Clonar el repositorio**

```bash
git clone <url-del-repositorio>
cd chat-api
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Configurar variables de entorno**

```bash
cp .env.example .env
```

Editar `.env` con tus datos:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/chat-api
JWT_SECRET=una_clave_secreta_muy_segura
JWT_EXPIRES_IN=24h
```

4. **Ejecutar en modo desarrollo**

```bash
npm run dev
```

5. **Ejecutar en producción**

```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`.

---

## Estructura del proyecto

```
chat-api/
├── .env.example
├── .gitignore
├── package.json
├── server.js
├── src/
│   ├── config/
│   │   └── db.js                  # Conexión a MongoDB
│   ├── controllers/
│   │   ├── authController.js      # Registro y login
│   │   ├── userController.js      # CRUD de usuarios
│   │   ├── chatController.js      # Gestión de chats
│   │   └── messageController.js   # Envío y obtención de mensajes
│   ├── middlewares/
│   │   ├── authMiddleware.js      # Verificación de JWT
│   │   ├── errorHandler.js        # Manejo centralizado de errores
│   │   └── validate.js            # Middleware de validación con Zod
│   ├── models/
│   │   ├── User.js                # Modelo de usuario
│   │   ├── Chat.js                # Modelo de chat
│   │   └── Message.js             # Modelo de mensaje
│   ├── routes/
│   │   ├── authRoutes.js          # Rutas de autenticación
│   │   ├── userRoutes.js          # Rutas de usuarios
│   │   ├── chatRoutes.js          # Rutas de chats
│   │   └── messageRoutes.js       # Rutas de mensajes
│   └── validators/
│       └── schemas.js             # Esquemas de validación Zod
```

---

## Endpoints

### Autenticación (`/api/auth`)

#### POST `/api/auth/register` - Registrar usuario

**Body:**

```json
{
  "username": "juan_perez",
  "email": "juan@email.com",
  "password": "123456"
}
```

**Response 201:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "66a1b2c3d4e5f6g7h8i9j0k1",
      "username": "juan_perez",
      "email": "juan@email.com",
      "avatar": "",
      "status": "offline",
      "createdAt": "2025-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  },
  "message": "Usuario registrado exitosamente"
}
```

#### POST `/api/auth/login` - Iniciar sesión

**Body:**

```json
{
  "email": "juan@email.com",
  "password": "123456"
}
```

**Response 200:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "66a1b2c3d4e5f6g7h8i9j0k1",
      "username": "juan_perez",
      "email": "juan@email.com",
      "avatar": "",
      "status": "online",
      "createdAt": "2025-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  },
  "message": "Login exitoso"
}
```

---

### Usuarios (`/api/users`) - Requiere autenticación

#### GET `/api/users` - Listar todos los usuarios

**Headers:** `Authorization: Bearer <token>`

**Response 200:**

```json
{
  "success": true,
  "data": [
    {
      "id": "66a1b2c3d4e5f6g7h8i9j0k1",
      "username": "juan_perez",
      "email": "juan@email.com",
      "avatar": "",
      "status": "offline",
      "createdAt": "2025-01-15T10:30:00.000Z"
    }
  ],
  "message": "Usuarios obtenidos exitosamente"
}
```

#### GET `/api/users/:id` - Obtener usuario por ID

**Response 200:**

```json
{
  "success": true,
  "data": {
    "id": "66a1b2c3d4e5f6g7h8i9j0k1",
    "username": "juan_perez",
    "email": "juan@email.com",
    "avatar": "",
    "status": "offline",
    "createdAt": "2025-01-15T10:30:00.000Z"
  },
  "message": "Usuario obtenido exitosamente"
}
```

#### DELETE `/api/users/:id` - Eliminar usuario

**Response 200:**

```json
{
  "success": true,
  "data": {
    "_id": "66a1b2c3d4e5f6g7h8i9j0k1",
    "username": "juan_perez",
    "email": "juan@email.com"
  },
  "message": "Usuario eliminado exitosamente"
}
```

---

### Chats (`/api/chats`) - Requiere autenticación

#### GET `/api/chats` - Listar chats del usuario autenticado

**Response 200:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "66b2c3d4e5f6g7h8i9j0k1l2",
      "name": "Chat privado",
      "isGroup": false,
      "participants": [
        { "_id": "...", "username": "juan_perez", "avatar": "", "status": "online" },
        { "_id": "...", "username": "maria_garcia", "avatar": "", "status": "offline" }
      ],
      "createdBy": "...",
      "lastMessage": null,
      "createdAt": "2025-01-15T12:00:00.000Z",
      "updatedAt": "2025-01-15T12:00:00.000Z"
    }
  ],
  "message": "Chats obtenidos exitosamente"
}
```

#### POST `/api/chats` - Crear un nuevo chat

**Body:**

```json
{
  "name": "Chat de proyecto",
  "participantIds": ["66a1b2c3d4e5f6g7h8i9j0k2"],
  "isGroup": false
}
```

**Response 201:**

```json
{
  "success": true,
  "data": {
    "_id": "66b2c3d4e5f6g7h8i9j0k1l2",
    "name": "Chat de proyecto",
    "isGroup": false,
    "participants": [...],
    "createdBy": "...",
    "createdAt": "2025-01-15T12:00:00.000Z"
  },
  "message": "Chat creado exitosamente"
}
```

#### GET `/api/chats/:id` - Obtener chat por ID

**Response 200:** Igual estructura que un chat individual del listado.

---

### Mensajes (`/api/messages`) - Requiere autenticación

#### GET `/api/messages/:chatId` - Obtener mensajes de un chat (con paginación)

**Query params:** `?page=1&limit=50`

**Response 200:**

```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "_id": "66c3d4e5f6g7h8i9j0k1l2m3",
        "chatId": "66b2c3d4e5f6g7h8i9j0k1l2",
        "senderId": {
          "_id": "66a1b2c3d4e5f6g7h8i9j0k1",
          "username": "juan_perez",
          "avatar": ""
        },
        "content": "Hola, como estas?",
        "createdAt": "2025-01-15T12:05:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 1,
      "totalPages": 1
    }
  },
  "message": "Mensajes obtenidos exitosamente"
}
```

#### POST `/api/messages` - Enviar un mensaje

**Body:**

```json
{
  "chatId": "66b2c3d4e5f6g7h8i9j0k1l2",
  "content": "Hola, como estas?"
}
```

**Response 201:**

```json
{
  "success": true,
  "data": {
    "_id": "66c3d4e5f6g7h8i9j0k1l2m3",
    "chatId": "66b2c3d4e5f6g7h8i9j0k1l2",
    "senderId": {
      "_id": "66a1b2c3d4e5f6g7h8i9j0k1",
      "username": "juan_perez",
      "avatar": ""
    },
    "content": "Hola, como estas?",
    "createdAt": "2025-01-15T12:05:00.000Z"
  },
  "message": "Mensaje enviado exitosamente"
}
```

---

### Health Check

#### GET `/api/health` - Verificar estado de la API

**Response 200:**

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "timestamp": "2025-01-15T12:00:00.000Z"
  },
  "message": "API funcionando correctamente"
}
```

---

## Conexión con el frontend (React)

La API está preparada para consumirse desde un frontend en React. Ejemplo de consumo con `fetch`:

```javascript
const API_URL = 'https://tu-api-desplegada.com/api';

// Registrar un nuevo usuario
async function register(username, email, password) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  return response.json();
}

// Obtener chats (con token)
async function getChats(token) {
  const response = await fetch(`${API_URL}/chats`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

// Enviar un mensaje
async function sendMessage(token, chatId, content) {
  const response = await fetch(`${API_URL}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ chatId, content }),
  });
  return response.json();
}

// Obtener mensajes con paginación
async function getMessages(token, chatId, page = 1) {
  const response = await fetch(
    `${API_URL}/messages/${chatId}?page=${page}&limit=50`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.json();
}
```

### Configuración de CORS

La API ya incluye el middleware `cors()` que permite solicitudes desde cualquier origen en desarrollo. Para producción, se puede configurar así:

```javascript
app.use(cors({
  origin: 'https://tu-frontend.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
```

---

## Formato de respuestas

Todas las respuestas siguen el formato estándar:

```json
{
  "success": true/false,
  "data": <datos o null>,
  "message": "Descripción del resultado"
}
```

En caso de error de validación con Zod:

```json
{
  "success": false,
  "data": null,
  "message": "Error de validación",
  "errors": [
    { "field": "email", "message": "Email inválido" }
  ]
}
```

---

## Despliegue

La API puede desplegarse en servicios como [Render](https://render.com), [Railway](https://railway.app) o [Cyclic](https://cyclic.sh).

Pasos para desplegar en **Render**:

1. Subir el código a GitHub
2. Crear una cuenta en [render.com](https://render.com)
3. Seleccionar **New > Web Service**
4. Conectar el repositorio de GitHub
5. Configurar:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Agregar las variables de entorno en la sección **Environment**
7. Hacer clic en **Create Web Service**

---

## Bibliografía

- Brown, E. *Learning Node.js Development*. Addison-Wesley; 2014.
- Cantelon, M.; Harter, B.; Holowaychuk, T. y Rajlich, N. *Node.js in Action*. 2ª ed. Manning; 2017.
- Express. (s.f.). *Installing*. https://expressjs.com/en/starter/installing.html
- Flanagan, D. *JavaScript. The Definitive Guide*. 7ª ed. O'Reilly Media; 2020.
- MDN Web Docs. (s.f.). *Asynchronous JavaScript*. https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS
- MongoDB. (s.f.). *Welcome to the MongoDB Docs*. https://www.mongodb.com/docs/
- Node.js. (s.f). *Node.js Documentation*. https://nodejs.org/en/docs
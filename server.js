require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./chat-api/src/config/db');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./chat-api/src/routes/authRoutes');
const userRoutes = require('./chat-api/src/routes/userRoutes');
const chatRoutes = require('./chat-api/src/routes/chatRoutes');
const messageRoutes = require('./chat-api/src/routes/messageRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/messages', messageRoutes);

app.get('/api/health', (req, res) => {
  res.json({ success: true, data: { status: 'ok', timestamp: new Date().toISOString() }, message: 'API funcionando correctamente' });
});

const errorHandler = require('./chat-api/src/middlewares/errorHandler');
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
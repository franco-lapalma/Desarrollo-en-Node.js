const { Router } = require('express');
const { getChats, getChatById, createChat } = require('../controllers/chatController');
const protect = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { createChatSchema } = require('../validators/schemas');

const router = Router();

router.use(protect);

router.get('/', getChats);
router.get('/:id', getChatById);
router.post('/', validate(createChatSchema), createChat);

module.exports = router;
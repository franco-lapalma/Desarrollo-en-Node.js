const { Router } = require('express');
const { getMessages, sendMessage } = require('../controllers/messageController');
const protect = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { createMessageSchema } = require('../validators/schemas');

const router = Router();

router.use(protect);

router.get('/:chatId', getMessages);
router.post('/', validate(createMessageSchema), sendMessage);

module.exports = router;
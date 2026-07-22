const { Router } = require('express');
const { getUsers, getUserById, deleteUser } = require('../controllers/userController');
const protect = require('../middlewares/authMiddleware');

const router = Router();

router.use(protect);

router.get('/', getUsers);
router.get('/:id', getUserById);
router.delete('/:id', deleteUser);

module.exports = router;
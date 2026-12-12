const cartController = require('../controllers/cartController');
const authMiddleware = require('../middlewares/auth');
const ownUser = require('../middlewares/ownUser');

const express = require('express');
const router = express.Router();

router.post('/cart/:userId', authMiddleware, ownUser, cartController.addToCart);
router.get('/cart/:userId', authMiddleware, ownUser, cartController.getCartByUser);
router.delete('/cart/:userId/:productId', authMiddleware, ownUser, cartController.removeFromCart);
router.get('/cart/:userId/clear', authMiddleware, ownUser, cartController.clearCart);

module.exports = router;

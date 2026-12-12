const express = require("express");
const paymentController = require("../controllers/paymentController");
const authMiddleware = require("../middlewares/auth");
const ownUser = require("../middlewares/ownUser");

const router = express.Router();

router.post(
  "/create-payment-intent/:userId",
  authMiddleware,
  ownUser,
  paymentController.createPaymentIntent
);

module.exports = router;

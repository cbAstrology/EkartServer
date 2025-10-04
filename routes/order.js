import express from "express";
import {
  createTransaction,
  ordersByUserId,
  createOrder,
} from "../controllers/order.js";

const router = express.Router();
router.post('/', createTransaction)
router.get('/:userId', ordersByUserId)
router.post('/', createOrder)

export default router;

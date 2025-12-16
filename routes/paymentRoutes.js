import express from "express";
import authUser from "../middlewares/auth.js";
import { mockPayment } from "../controllers/paymentcontroller.js";

const router = express.Router();

router.post("/mock", authUser, mockPayment);

export default router;

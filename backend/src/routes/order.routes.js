import { Router } from "express";
import { AcessTokenverifyJWT } from "../middleware/auth.middleware.js";
import {
  CancelOrder,
  createOrder,
  getOrderById,
} from "../controller/order.controller.js";

const router = Router();

router.route("/createorder").post(AcessTokenverifyJWT, createOrder);

router.route("/cancelorder/:orderId").delete(AcessTokenverifyJWT, CancelOrder);

router.route(`/getOrder/:orderId`).get(AcessTokenverifyJWT, getOrderById);

export default router;

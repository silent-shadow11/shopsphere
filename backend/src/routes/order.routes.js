import { Router } from "express";
import { AcessTokenverifyJWT } from "../middleware/auth.middleware.js";
import { createOrder, deleteOrder, updateOrderStatus } from "../controller/order.controller.js";

const router = Router();

router.route("/createorder").post(AcessTokenverifyJWT, createOrder);

router.route("/cancelorder/:orderId").delete(AcessTokenverifyJWT, updateOrderStatus);

export default router
import { Router } from "express";
import { upload } from "../middleware/multer.middleware.js";
import {
  AddProductImage,
  DeleteProductImage,
  AdminUpdateOrder,
  getAllProductAdmin,
  getOrderAdmin,
  getOrderAdminbyId,
  getTotalSales,
  productAdd,
  productRemove,
  SetDiscountprice,
  SetPrice,
  updateStock,
} from "../controller/seller_product.controller.js";
import { AcessTokenverifyJWT } from "../middleware/auth.middleware.js";
import { UpdateRating } from "../controller/user.controller.js";
import admin from "../middleware/admin.middleware.js";

export const router = Router();
router
  .route("/Addproduct")
  .post(AcessTokenverifyJWT,admin, upload.array("ProductImage", 5), productAdd);

router
  .route("/Removeproduct/:productId")
  .delete(AcessTokenverifyJWT,admin, productRemove);

router
  .route("/setDiscoutPrice/:productId")
  .post(AcessTokenverifyJWT,admin, SetDiscountprice);

router.route("/setPrice/:productId").post(AcessTokenverifyJWT,admin,SetPrice);

router
  .route("/addproductImage/:productId")
  .post(AcessTokenverifyJWT,admin, AddProductImage);

router
  .route("/deleteproductImage/:productId/:imagepublicId")
  .post(AcessTokenverifyJWT, DeleteProductImage);

router.route("/Updatestock/:productId").post(AcessTokenverifyJWT,admin,updateStock);

router
  .route("/getAllproductAdmin")
  .get(AcessTokenverifyJWT,admin, getAllProductAdmin);

router.route("/getAllorderAdmin").get(AcessTokenverifyJWT,admin, getOrderAdmin);

router.route("/getTotalSales").get(AcessTokenverifyJWT,admin, getTotalSales);

router.route("/getOrderAdmin/:id").get(AcessTokenverifyJWT,admin, getOrderAdminbyId);

router.route("/UpdateOrderAdmin").post(AcessTokenverifyJWT,admin,AdminUpdateOrder)

export default router;

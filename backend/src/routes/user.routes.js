import { Router } from "express";
import {
  auth0Login,
  changeCurrentPassword,
  fogetPassword,
  forgetPasswordOtpVerify,
  getCurrentUser,
  loginUser,
  logoutAlldevice,
  logoutUser,
  refreshAccessToken,
  registerUser,
  resendOtp,
  resetPassword,
  sendOtptoUser,
  verifyOtp,
  verifyUser,
} from "../controller/auth.controller.js";
import { upload } from "../middleware/multer.middleware.js";
import {
  AcessTokenverifyJWT,
  RefreshTokenverifyJWT,
} from "../middleware/auth.middleware.js";
import {
  getCart,
  getCategoryAllProduct,
  getmyOrder,
  searchAll,
  updateAccountDetails,
  UpdateRating,
  updateUserAvatar,
} from "../controller/user.controller.js";
import {
  getAllCategory,
  getAllProduct,
  ProductDetails,
} from "../controller/category.controller.js";
import { isMatched } from "../utils/MatchOtp.js";

const router = Router();

//Auth field ......

router.route("/sendOtptoUser").post(
  upload.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
  ]),
  sendOtptoUser,
);

router.route("/Verifyotp").post(verifyOtp);

router.route("/registerUser").post(registerUser);

router.route("/login").post(upload.none(), loginUser);

router.route("/logout").get(AcessTokenverifyJWT, logoutUser);
router.route("/logoutallDevice").get(AcessTokenverifyJWT, logoutAlldevice);

router.route("/refreshAccessToken").get(refreshAccessToken);
router
  .route("/changeCurrentPassword")
  .patch(AcessTokenverifyJWT, changeCurrentPassword);

router.route("/getCurrentUser").get(AcessTokenverifyJWT, getCurrentUser);

router.route("/verifyUser").get(RefreshTokenverifyJWT, verifyUser);

// user field .....

router
  .route("/UpdateAccountDetails")
  .post(AcessTokenverifyJWT, updateAccountDetails);

router.route("/UpdateAvatar").post(
  upload.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
  ]),
  AcessTokenverifyJWT,
  updateUserAvatar,
);

router
  .route("/UpdateRating/:productId")
  .post(AcessTokenverifyJWT, UpdateRating);

router.route("/getallproduct").get(getAllProduct);

router.route("/getallCategory").get(getAllCategory);

router.route("/getmyorder").get(AcessTokenverifyJWT, getmyOrder);

router.route("/getcart").get(AcessTokenverifyJWT, getCart);

router.route(`/product/search`).get(searchAll);

router.route("/product/:id").get(ProductDetails);

router.route(`/getallCategoryProduct/:id`).get(getCategoryAllProduct);

router.route(`/google`).post(auth0Login);

router.route("/forget-password").post(fogetPassword);

router.route("/resendOtp").post(resendOtp);

router.route("/forgetPassword-otp-verify").post(forgetPasswordOtpVerify);

router.route("/resetPassword").post(resetPassword);


export default router;

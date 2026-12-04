import { Cart } from "../models/cart.model.js";
import { Product } from "../models/product.model.js";
import { Apierror } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const addTocart = asyncHandler(async (req, res) => {
  const { productId } = req?.body;
  let { quantity } = req?.body;

  //vaildity..

  if (!productId) {
    throw new Apierror(400, "Product Id is required..");
  }

  quantity = Number(quantity ?? 1);

  if (!Number.isInteger(quantity) || quantity === 0) {
    throw new Apierror(400, "Invalid quantity");
  }

  // check product//
  const product = await Product.findById(productId);

  //product vaildity//

  if (!product) {
    throw new Apierror(404, "Product not found..");
  }

  if (product.stock <= 0) {
    throw new Apierror(400, "Product is out of stock..");
  }

  if (quantity > product.stock) {
    throw new Apierror(400, "Insufficient stock");
  }

  const price =
    product.discount_price > 0 ? product.discount_price : product.price;

  //find cart..
  let cart = await Cart.updateOne(
    { user: req.user._id },
    {
      $setOnInsert: {
        // if no cart existed insert in cart
        user: req.user._id,
        items: [],
        totalprice: 0,
      },
    },
    { upsert: true, new: true },
  );

  let updatecart;
  if (cart.upsertedCount) {
    // no cart existed so push element in cart//

    if (quantity <= 0) {
      //validity//
      throw new Apierror(400, "Quantity must be positive..");
    }
    updatecart = await Cart.findOneAndUpdate(
      { user: req.user._id },
      {
        $push: {
          items: {
            product: product._id,
            quantity: quantity,
            price,
            images: product.images?.[0]?.url,
          },
        },
        $inc: {
          totalprice: price * quantity,
        },
      },

      { upsert: true, new: true },
    ).populate("items.product");
  } else {
    // cart exist increase/decrease quatity + check quatity less than stock

    //increase
    if (quantity > 0) {
      updatecart = await Cart.findOneAndUpdate(
        {
          user: req.user._id,
          items: {
            $elemMatch: {
              product: productId,
              quantity: {
                $lte: product.stock - quantity,
              },
            },
          },
        },
        {
          $inc: {
            "items.$.quantity": quantity,
            totalprice: price * quantity,
          },
        },
        { new: true, runValidators: true },
      ).populate("items.product");
    }

    //decrease
    if (quantity < 0) {
      //decrease Number//
      const decreaseBy = Math.abs(quantity);

      //decrease value
      //condition 1: prev value greate than decrease value
      updatecart = await Cart.findOneAndUpdate(
        {
          user: req.user._id,
          items: {
            $elemMatch: {
              product: productId,
              quantity: { $gt: decreaseBy },
            },
          },
        },
        {
          $inc: {
            "items.$.quantity": -decreaseBy,
            totalprice: -(price * decreaseBy),
          },
        },
        { new: true },
      ).populate("items.product");

      //condition 2: prev value eqaul to decreasevalue than remove
      if (!updatecart) {
        updatecart = await Cart.findOneAndUpdate(
          {
            user: req.user._id,
            items: {
              $elemMatch: {
                product: productId,
                quantity: decreaseBy,
              },
            },
          },
          {
            $pull: {
              items: { product: productId },
            },
            $inc: {
              totalprice: -(price * decreaseBy),
            },
          },
          { new: true },
        ).populate("items.product");
      }
    }

    // console.log(updatecart?.items[0].quantity);

    if (!updatecart) {
      //product not existed or quatity exceeds..
      if (quantity <= 0) {
        throw new Apierror(400, "quantity must be positive..");
      }
      // if product does not existed..
      updatecart = await Cart.findOneAndUpdate(
        { user: req?.user?._id, "items.product": { $ne: productId } },
        {
          $push: {
            items: {
              product: product._id,
              quantity: quantity,
              price,
              images: product.images?.[0]?.url,
            },
          },
          $inc: {
            totalprice: price * quantity,
          },
        },
        { new: true },
      ).populate("items.product");
      //product excessed
      if (!updatecart) {
        throw new Apierror(400, "Insufficient stock");
      }
    }
  }

  // await updatecart.find().populate("items.product");

  return res
    .status(200)
    .json(
      new ApiResponse(200, updatecart, "Product added to cart successfully..."),
    );
});

const removeTocart = asyncHandler(async (req, res) => {
  const { productId } = req?.params;
  if (!productId) {
    throw new Apierror(404, "Product Id is required..");
  }
  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    throw new Apierror(404, "Cart not found");
  }
  const item = cart.items.find((item) => item.product.toString() === productId);

  if (!item) {
    throw new Apierror(404, "Product not found..");
  }

  const price = item.price;
  const quantity = item.quantity;

  const updatecart = await Cart.findOneAndUpdate(
    {
      user: req.user._id,
      "items.product": productId,
    },
    {
      $pull: {
        items: { product: productId },
      },
      $inc: {
        totalprice: -price * quantity,
      },
    },
    { new: true },
  );

  if (!updatecart) {
    throw new Apierror(404, "Product not found");
  }

  await updatecart.populate("items.product");

  return res
    .status(200)
    .json(new ApiResponse(200, updatecart, "Cart delete sucesfully.."));
});

const getcart = asyncHandler(async (req, res) => {
  const user = req?.user;
  if (!user) {
    throw new Apierror(404, "user not found..");
  }

  const cart = await Cart.findOne({ user: user._id }).populate("items.product");
  console.log(cart);

  return res
    .status(200)
    .json(new ApiResponse(200, cart, "cart fetch sucessfully..."));
});

const clearcart = asyncHandler(async (req, res) => {
  const user = req?.user;

  const cart = await Cart.findOneAndDelete({ user: user._id });
  return res
    .status(200)
    .json(new ApiResponse(200, cart, "All cart delete Sucessfully.."));
});
export { addTocart, removeTocart, getcart, clearcart };

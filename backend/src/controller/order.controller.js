import mongoose from "mongoose";
import { Cart } from "../models/cart.model.js";
import { Order } from "../models/order.model.js";
import { Apierror } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Product } from "../models/product.model.js";

const createOrder = asyncHandler(async (req, res) => {
  const user = req?.user;

  const { name, email, phone, shippingAddress, paymentMethod, paymentStatus } =
    req?.body;

  if (
    [name, email, phone, paymentMethod, shippingAddress, paymentStatus].some(
      (item) => typeof item !== "string" || item.trim() === "",
    )
  ) {
    throw new Apierror(400, "Required fields are missing..");
  }

  const session = await Order.db.startSession();
  const unavailableitems = [];
  let order;

  try {
    session.startTransaction();
    const cart = await Cart.findOne({ user: user._id }).session(session).populate({
      path: "items.product",
      options: { session },
    });
    if (!cart || cart.items.length === 0) {
      throw new Apierror(400, "Cart is empty");
    }

    const availableitems = [];
    for (const item of cart.items) {
      const product = item.product._id;
      const quantity = item.quantity;
      const response = await Product.findOneAndUpdate(
        {
          _id: product,
          stock: { $gt: 0 },
        },
        [
          {
            $set: {
              stock: {
                $max: [0, { $subtract: ["$stock", quantity] }],
              },
            },
          },
        ],
        {
          session,
          returnDocument: "before",
          updatePipeline: true,
        },
      );

      if (!response) {
        unavailableitems.push(item);
        continue;
      } else {
        const orderQuantity = Math.min(response.stock, quantity);
        availableitems.push({
          ...item.toObject(),
          quantity: orderQuantity,
        });

        if (orderQuantity < quantity) {
          unavailableitems.push({
            ...item.toObject(),
            quantity: quantity - orderQuantity,
          });
        }
      }
    }

    // console.log(availableitems);                                                                                                                            

    if (availableitems.length === 0) {
      throw new Apierror(400, "No products available for order");
    }

    const orderItems = availableitems.map((item) => ({
      name: item.product.name,
      product: item.product._id,
      price: item.price,
      quantity: item.quantity,
      image: item.images,
    }));

    // console.log(orderItems);
    const customer = {
      name: name,
      email: email,
      phone: phone,
    };

    const totalAmount = availableitems.reduce((total, item) => {
      return total + item.product.discount_price * item.quantity;
    }, 0);
    [order] = await Order.create(
      [
        {
          user: user._id,
          items: orderItems,
          customer: customer,
          shippingAddress: shippingAddress,
          totalAmount: totalAmount,
          paymentMethod: paymentMethod,
          paymentStatus: paymentStatus,
        },
      ],
      { session },
    );
    console.log(order);
    cart.items = [];
    cart.totalprice = 0;
    await cart.save({ session });
    await session.commitTransaction();
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    throw error;
  } finally {
    await session.endSession();
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { order, unavailableitems },
        "order placed successfully...",
      ),
    );
});

const CancelOrder = asyncHandler(async (req, res) => {
  const user = req?.user;
  const { orderId } = req?.params;

  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    throw new Apierror(400, "Invalid Order ID");
  }

  const order = await Order.findOneAndUpdate(
    {
      _id: orderId,
      orderStatus: { $nin: ["Delivered", "Cancelled"] },
      user: user._id,
    },
    {
      $set: { orderStatus: "Cancelled" },
    },
  );

  console.log(order?.items);

  if (!order) {
    throw new Apierror(404, "Order not found");
  }

  await Promise.all(
    order.items.map(async (item) => {
      const productId = item.product;
      const quantity = item.quantity;

      await Product.updateOne(
        { _id: productId },
        {
          $inc: { stock: quantity },
        },
      );
    }),
  );

  return res
    .status(200)
    .json(new ApiResponse(200, order, "Order deleted successfully."));
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  console.log(1);

  const { orderId } = req.params;
  const { status } = req?.body;
  const user = req?.user;
  console.log(orderId);

  if (!orderId || !status) {
    throw new Apierror(400, "OrderId and status required..");
  }

  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    throw new Apierror(400, "Invalid Order ID");
  }

  const allowedStatus = [
    "Ordered",
    "Packed",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  if (!allowedStatus.includes(status)) {
    throw new Apierror(400, "Invalid order status");
  }

  const order = await Order.findOneAndUpdate(
    {
      _id: orderId,
      user: req.user._id,
    },
    {
      $set: { orderStatus: status },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (status === "Cancelled") {
    await Promise.all(
      order.items.map(async (item) => {
        const productId = item.product;
        const quantity = item.quantity;

        await Product.updateOne(
          { _id: productId },
          {
            $inc: { stock: quantity },
          },
        );
      }),
    );
  }
  return res
    .status(200)
    .json(new ApiResponse(200, order, "Order updated successfully.."));
});

const updateOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.params;
  const user = req?.user;
  const { paymentStatus } = req?.body;

  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    throw new Apierror(400, "Invalid Order ID");
  }

  if (typeof paymentStatus !== "string" || paymentStatus.trim() === "") {
    throw new Apierror(400, "Payment status is required.");
  }

  const allowedStatus = ["Pending", "Paid", "Failed", "Refunded"];

  if (!allowedStatus.includes(paymentStatus)) {
    throw new Apierror(400, "Invalid payment status.");
  }

  if (user.role !== "admin") {
    throw new Apierror(403, "Only admin can update payment status.");
  }

  const order = await Order.findByIdAndUpdate(
    orderId,
    { $set: { paymentStatus } },
    { new: true, runValidators: true },
  );

  if (!order) {
    throw new Apierror(404, "Order not found.");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, order, "Order updated successfully."));
});

const getMyOrders = asyncHandler(async (req, res) => {
  const user = req.user;

  const order = await Order.find({ user: user._id }).populate("Items.product");

  return res
    .status(200)
    .json(new ApiResponse(200, order, "order fetch sucessfully..."));
});

const getOrderById = asyncHandler(async (req, res) => {
  const user = req.user;
  const { orderId } = req.params;
  console.log(1);
  console.log(orderId);
  if (orderId.trim() === "") {
    throw new Apierror(404, "orderId is required...");
  }

  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    throw new Apierror(400, "Invalid Order ID");
  }

  const order = await Order.findOne({
    _id: orderId,
    user: user._id,
  });

  if (!order) {
    throw new Apierror(404, "No order found..");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, order, "order fetch successfully.."));
});

export {
  createOrder,
  CancelOrder,
  updateOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
};

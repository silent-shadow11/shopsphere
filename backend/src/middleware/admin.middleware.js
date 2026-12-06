import { Apierror } from "../utils/ApiError.js";

const admin = async (req, res, next) => {
  const user = req?.user;

  if (!user) {
    throw new Apierror(401, "Unauthorized access");
  }

  if (user.role?.toLowerCase() !== "admin") {
    throw new Apierror(403, "Only Admin Can Access");
  }

  next();
};

export default admin;

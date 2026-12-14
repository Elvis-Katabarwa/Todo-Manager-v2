import "dotenv/config";
import jwt from "jsonwebtoken";

const authenticateUser = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access token is required." });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decodedUser = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = { id: decodedUser.user };
    next();
  } catch (error) {
    res.status(401).json({ message: "You are not logged in." });
  }
};

export default authenticateUser;

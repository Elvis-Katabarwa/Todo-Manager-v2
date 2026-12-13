import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      user: user.id,
      type: "accessToken",
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "10m" },
  );
};
export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      user: user.id,
      type: "refreshToken",
    },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "2h" },
  );
};

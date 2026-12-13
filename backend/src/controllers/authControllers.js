import { generateAccessToken, generateRefreshToken } from "../utils/tokens.js";
import prisma from "../../prisma/prismaClient.js";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
  const { first_name, last_name, email, password } = req.body;

  const existingUser = await prisma.user.findUnique({
    where: { email: email },
  });

  if (existingUser) {
    return res
      .status(409)
      .json({ success: false, message: "User already exists." });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        firstName: first_name,
        lastName: last_name,
        email,
        password: hashedPassword,
      },
    });

    const accessToken = generateAccessToken(user);
    console.log(accessToken);

    res.status(201).json({
      success: true,
      message: "User was successfully registered.",
      accessToken,
      data: {
        user: {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later",
    });
  }
};
export const login = async (req, res) => {};
export const logout = async (req, res) => {};

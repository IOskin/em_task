import * as dotenv from "dotenv";
dotenv.config();

export const config = {
  port: Number(process.env.PORT) || 3000,
  jwt: {
    secret: process.env.JWT_SECRET as string || "fallback-secret",
    expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as string,
  },
  bcryptRounds: 10,
};

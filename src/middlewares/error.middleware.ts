import { NextFunction, Request, Response } from "express";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const knownMessages = [
    "Email already in use",
    "Invalid credentials",
    "Account is blocked",
    "User not found",
  ];

  const status = knownMessages.includes(err.message)
    ? err.message === "User not found"
      ? 404
      : 400
    : 500;

  res.status(status).json({
    message: status === 500 ? "Internal server error" : err.message,
  });
}

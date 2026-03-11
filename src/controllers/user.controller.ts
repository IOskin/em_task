import { NextFunction, Request, Response } from "express";
import { UserService } from "../services/user.service";

export class UserController {
  private readonly service: UserService;

  constructor(service: UserService = new UserService()) {
    this.service = service;
  }

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const requesterId = req.user!.userId;
      const requesterRole = req.user!.role;
      const targetId = req.params.id as string;

      if (requesterRole !== "admin" && requesterId !== targetId) {
        res.status(403).json({ message: "Forbidden" });
        return;
      }

      const user = await this.service.getById(targetId);
      res.json(user);
    } catch (err) {
      next(err);
    }
  };

  getAll = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await this.service.getAll();
      res.json(users);
    } catch (err) {
      next(err);
    }
  };

  block = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const requesterId = req.user!.userId;
      const requesterRole = req.user!.role;
      const targetId = req.params.id as string;

      if (requesterRole !== "admin" && requesterId !== targetId) {
        res.status(403).json({ message: "Forbidden" });
        return;
      }

      const user = await this.service.block(targetId);
      res.json(user);
    } catch (err) {
      next(err);
    }
  };
}

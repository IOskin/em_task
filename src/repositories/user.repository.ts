import { PrismaClient, Role, User } from "@prisma/client";
import { getPrismaClient } from "../config/prisma";
import { RegisterDto } from "../types";

export interface IUserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(data: RegisterDto & { password: string }): Promise<User>;
  setActive(id: string, isActive: boolean): Promise<User>;
}

export class UserRepository implements IUserRepository {
  private readonly db: PrismaClient;

  constructor() {
    this.db = getPrismaClient();
  }

  findById(id: string): Promise<User | null> {
    return this.db.user.findUnique({ where: { id } });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.db.user.findUnique({ where: { email } });
  }

  findAll(): Promise<User[]> {
    return this.db.user.findMany({ orderBy: { createdAt: "desc" } });
  }

  create(data: {
    fullName: string;
    birthDate: string;
    email: string;
    password: string;
    role?: Role;
  }): Promise<User> {
    return this.db.user.create({
      data: {
        fullName: data.fullName,
        birthDate: new Date(data.birthDate),
        email: data.email,
        password: data.password,
        role: data.role ?? "user",
      },
    });
  }

  setActive(id: string, isActive: boolean): Promise<User> {
    return this.db.user.update({ where: { id }, data: { isActive } });
  }
}

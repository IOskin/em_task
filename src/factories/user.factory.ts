import { User } from "@prisma/client";
import { UserResponse } from "../types";

export class UserFactory {
  static toResponse(user: User): UserResponse {
    return {
      id: user.id,
      fullName: user.fullName,
      birthDate: user.birthDate,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  static toResponseList(users: User[]): UserResponse[] {
    return users.map(UserFactory.toResponse);
  }
}

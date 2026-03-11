import { Role } from "@prisma/client";

export interface JwtPayload {
  userId: string;
  role: Role;
}

export interface RegisterDto {
  fullName: string;
  birthDate: string;
  email: string;
  password: string;
  role?: Role;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface UserResponse {
  id: string;
  fullName: string;
  birthDate: Date;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResponse {
  token: string;
  user: UserResponse;
}

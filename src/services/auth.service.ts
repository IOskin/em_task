import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { UserFactory } from "../factories/user.factory";
import { IUserRepository, UserRepository } from "../repositories/user.repository";
import { AuthResponse, JwtPayload, LoginDto, RegisterDto } from "../types";

export class AuthService {
  private readonly repo: IUserRepository;

  constructor(repo: IUserRepository = new UserRepository()) {
    this.repo = repo;
  }

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const existing = await this.repo.findByEmail(dto.email);
    if (existing) {
      throw new Error("Email already in use");
    }

    const hashed = await bcrypt.hash(dto.password, config.bcryptRounds);
    const user = await this.repo.create({ ...dto, password: hashed });

    const token = this.signToken({ userId: user.id, role: user.role });
    return { token, user: UserFactory.toResponse(user) };
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.repo.findByEmail(dto.email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    if (!user.isActive) {
      throw new Error("Account is blocked");
    }

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) {
      throw new Error("Invalid credentials");
    }

    const token = this.signToken({ userId: user.id, role: user.role });
    return { token, user: UserFactory.toResponse(user) };
  }

  verifyToken(token: string): JwtPayload {
    return jwt.verify(token, config.jwt.secret) as JwtPayload;
  }

  private signToken(payload: JwtPayload): string {
    return jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn as jwt.SignOptions["expiresIn"],
    });
  }
}

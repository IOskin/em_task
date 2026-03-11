import { UserFactory } from "../factories/user.factory";
import { IUserRepository, UserRepository } from "../repositories/user.repository";
import { UserResponse } from "../types";

export class UserService {
  private readonly repo: IUserRepository;

  constructor(repo: IUserRepository = new UserRepository()) {
    this.repo = repo;
  }

  async getById(id: string): Promise<UserResponse> {
    const user = await this.repo.findById(id);
    if (!user) {
      throw new Error("User not found");
    }
    return UserFactory.toResponse(user);
  }

  async getAll(): Promise<UserResponse[]> {
    const users = await this.repo.findAll();
    return UserFactory.toResponseList(users);
  }

  async block(id: string): Promise<UserResponse> {
    const user = await this.repo.findById(id);
    if (!user) {
      throw new Error("User not found");
    }
    const updated = await this.repo.setActive(id, false);
    return UserFactory.toResponse(updated);
  }
}

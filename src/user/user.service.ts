import { ConflictException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { Prisma } from "../generated/prisma/client.js";
import { UserPublic } from "./types/user.public.types.js";

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  async createUser(dto: CreateUserDto): Promise<UserPublic> {
    const profile = dto.profile ? { create: dto.profile } : undefined;

    try {
      return await this.prismaService.user.create({
        data: {
          email: dto.email,
          profile,
        },
        include: { profile: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
          throw new ConflictException("Запись с таким email уже существует");
        }
      }
      throw error;
    }
  }
}

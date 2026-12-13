import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateProfileDto } from "./dto/create-profile.dto.js";
import { Prisma } from "../generated/prisma/client.js";

@Injectable()
export class ProfileService {
  constructor(private readonly prismaService: PrismaService) {}

  async createProfile(dto: CreateProfileDto) {
    const { phone, name, age, userId, description } = dto;
    try {
      return await this.prismaService.profile.create({
        data: {
          phone,
          name,
          age,
          description,
          user: {
            connect: {
              id: userId,
            },
          },
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2002":
            throw new ConflictException("Профиль с таким userId уже создан");
          case "P2025":
            throw new NotFoundException("Пользователя с таким id не существует");
        }
      }
      throw error;
    }
  }
}

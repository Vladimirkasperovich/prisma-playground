import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateProfileDto } from "./dto/create-profile.dto.js";
import { Prisma, Profile } from "../generated/prisma/client.js";
import { CreateProfileWithUserDto } from "./dto/create-profile-with-user.dto.js";
import { UpsertProfileDto } from "./dto/upsert-profile.dto.js";

@Injectable()
export class ProfileService {
  constructor(private readonly prismaService: PrismaService) {}

  async createProfile(dto: CreateProfileDto): Promise<Profile> {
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
          case "P2014":
            throw new ConflictException("Профиль с таким userId уже создан");
          case "P2025":
            throw new NotFoundException("Пользователя с таким id не существует");
        }
      }
      throw error;
    }
  }

  async createProfileWithUser(dto: CreateProfileWithUserDto): Promise<Profile> {
    const { email, name, phone, age, description } = dto;

    try {
      return await this.prismaService.profile.create({
        data: {
          name,
          phone,
          age,
          description,
          user: {
            connectOrCreate: {
              where: { email },
              create: {
                email,
              },
            },
          },
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2002":
          case "P2014":
            throw new ConflictException("Профиль с таким userId уже создан");
          case "P2025":
            throw new NotFoundException("Пользователя с таким id не существует");
        }
      }
      throw error;
    }
  }

  async upsertProfile(dto: UpsertProfileDto): Promise<Profile> {
    const { name, phone, age, description, userId } = dto;
    try {
      return await this.prismaService.profile.upsert({
        where: { userId },
        create: { name, phone, age, description, user: { connect: { id: userId } } },
        update: { name, phone, age, description },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2002":
          case "P2014":
            throw new ConflictException("Профиль с таким userId уже создан");
          case "P2025":
            throw new NotFoundException("Пользователя с таким id не существует");
        }
      }
      throw error;
    }
  }
}

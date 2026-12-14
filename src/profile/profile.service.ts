import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateProfileDto } from "./dto/create-profile.dto.js";
import { Prisma, Profile } from "../generated/prisma/client.js";
import { CreateProfileWithUserDto } from "./dto/create-profile-with-user.dto.js";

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
    return this.prismaService.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { email }, include: { profile: true } });
      if (user && !user.profile) {
        return tx.profile.create({
          data: {
            name,
            phone,
            age,
            description,
            user: {
              connect: {
                id: user.id,
              },
            },
          },
        });
      }

      if (!user) {
        const createdUser = await tx.user.create({
          data: {
            email,
            profile: {
              create: {
                name,
                phone,
                age,
                description,
              },
            },
          },
          select: {
            profile: true,
          },
        });

        if (createdUser.profile !== null) {
          return createdUser.profile;
        }

        throw new NotFoundException("");
      }

      throw new ConflictException("Профиль уже существует");
    });
  }
}

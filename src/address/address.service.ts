import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { SaveCustomerAddressDto } from "./dto/save-customer-address.dto.js";
import { Address, Prisma } from "../generated/prisma/client.js";

@Injectable()
export class AddressService {
  constructor(private readonly prismaService: PrismaService) {}

  async saveCustomerAddress(dto: SaveCustomerAddressDto): Promise<Address> {
    const { city, street, house, customerId } = dto;
    try {
      return await this.prismaService.address.upsert({
        where: { customerId },
        create: {
          city,
          house,
          street,
          customer: {
            connect: {
              id: customerId,
            },
          },
        },
        update: {
          city,
          street,
          house,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2002":
          case "P2014":
            throw new ConflictException("Адрес покупателя с таким customerId уже создан");
          case "P2025":
            throw new NotFoundException("Покупателя с таким id не существует");
        }
      }
      throw error;
    }
  }
}

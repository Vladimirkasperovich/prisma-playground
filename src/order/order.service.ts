import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateOrderDto } from "./dto/create-order.dto.js";
import { Order, Prisma } from "../generated/prisma/client.js";

export type OrderPublic = Prisma.OrderGetPayload<{ include: { products: true; customer: true } }>;

@Injectable()
export class OrderService {
  constructor(private readonly prismaService: PrismaService) {}

  async createOrder(dto: CreateOrderDto): Promise<OrderPublic> {
    const { customerId, number, productIds } = dto;

    try {
      return await this.prismaService.order.create({
        data: {
          number,
          status: "PENDING",
          customer: {
            connect: {
              id: customerId,
            },
          },
          products: {
            connect: productIds.map((product) => ({ id: product })),
          },
        },
        include: {
          customer: true,
          products: true,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2002":
            throw new ConflictException("Заказ с таким номером уже существует");

          case "P2018":
          case "P2025":
            throw new NotFoundException("Покупатель или один из товаров не существует");
        }
      }
      throw error;
    }
  }
}

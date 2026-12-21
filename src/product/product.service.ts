import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateProductDto } from "./dto/create-product.dto.js";
import { Prisma, Product } from "../generated/prisma/client.js";
import type { ProductWithCategory } from "./types/product-with-category.types.js";
import { UpdateProductDto } from "./dto/update-product.dto.js";

@Injectable()
export class ProductService {
  constructor(private readonly prismaService: PrismaService) {}

  async createProduct(dto: CreateProductDto): Promise<Product> {
    const { title, price, description, quantity, sku, categoryId } = dto;
    try {
      return await this.prismaService.product.create({
        data: {
          title,
          price,
          description,
          quantity,
          sku,
          category: {
            connect: {
              id: categoryId,
            },
          },
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2000":
            throw new BadRequestException("Title не должен превышать 150 символов");
          case "P2002":
            throw new ConflictException("Запись с таким sku уже существует");
          case "P2003":
          case "P2025":
            throw new NotFoundException("Категория с указанным ID не найдена");
        }
      }
      throw error;
    }
  }

  async findAllProducts(): Promise<ProductWithCategory[]> {
    return this.prismaService.product.findMany({
      where: { isActive: true },
      include: { category: true },
    });
  }

  async updateProduct(productId: string, dto: UpdateProductDto): Promise<ProductWithCategory> {
    try {
      return await this.prismaService.product.update({
        where: { id: productId },
        data: dto,
        include: {
          category: true,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2000":
            throw new BadRequestException("Превышена допустимая длина поля");
          case "P2002":
            throw new ConflictException("Запись с таким уникальным значением уже существует");
          case "P2003":
            throw new NotFoundException("Категория с указанным ID не найдена");
          case "P2025":
            throw new NotFoundException("Продукт с указанным ID не найден");
        }
      }
      throw error;
    }
  }

  async deleteProduct(productId: string): Promise<void> {
    try {
      await this.prismaService.product.delete({ where: { id: productId } });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2025":
            throw new NotFoundException("Продукт с указанным ID не найден");
          case "P2003":
            throw new ConflictException(
              "Невозможно удалить продукт, он используется в других записях",
            );
        }
      }
      throw error;
    }
  }

  async deleteProductsByCategory(categoryId: string): Promise<number> {
    const result = await this.prismaService.product.deleteMany({ where: { categoryId } });
    return result.count;
  }

  async deleteOutOfStockProducts(): Promise<number> {
    const result = await this.prismaService.product.deleteMany({
      where: { quantity: { equals: 0 } },
    });

    return result.count;
  }

  async deactivateProduct(productId: string): Promise<void> {
    try {
      await this.prismaService.product.update({
        where: { id: productId, isActive: true },
        data: { isActive: false },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2025") {
          throw new NotFoundException("Продукт не найден или уже неактивен");
        }
      }
      throw error;
    }
  }

  async activateProduct(productId: string): Promise<void> {
    try {
      await this.prismaService.product.update({
        where: { id: productId, isActive: false },
        data: { isActive: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2025") {
          throw new NotFoundException("Продукт не найден или уже активен");
        }
      }
      throw error;
    }
  }

  async activateInStockProducts(): Promise<number> {
    const result = await this.prismaService.product.updateMany({
      where: { isActive: false, quantity: { gt: 0 } },
      data: { isActive: true },
    });

    return result.count;
  }

  async searchProducts(search: string): Promise<ProductWithCategory[]> {
    const trimmedSearch = search.trim();

    if (trimmedSearch === "") return [];

    return this.prismaService.product.findMany({
      where: {
        isActive: true,
        title: {
          contains: trimmedSearch,
          mode: "insensitive",
        },
      },
      include: {
        category: true,
      },
    });
  }

  async findProductsByPriceRange(
    minPrice: number,
    maxPrice: number,
  ): Promise<ProductWithCategory[]> {
    if (minPrice > maxPrice) {
      throw new BadRequestException("Минимальная цена не может превышать максимальную");
    }
    return this.prismaService.product.findMany({
      where: {
        isActive: true,
        price: {
          gte: minPrice,
          lte: maxPrice,
        },
      },
      include: {
        category: true,
      },
    });
  }
}

import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from "@nestjs/common";
import { ProductService } from "./product.service.js";
import { Product } from "../generated/prisma/client.js";
import { CreateProductDto } from "./dto/create-product.dto.js";
import type { ProductWithCategory } from "./types/product-with-category.types.js";
import { UpdateProductDto } from "./dto/update-product.dto.js";

@Controller("products")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async createProduct(@Body() body: CreateProductDto): Promise<Product> {
    return this.productService.createProduct(body);
  }

  @Get()
  async getAllProducts(): Promise<ProductWithCategory[]> {
    return this.productService.findAllProducts();
  }

  @Patch(":id")
  async updateProduct(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() body: UpdateProductDto,
  ): Promise<ProductWithCategory> {
    return this.productService.updateProduct(id, body);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteProduct(@Param("id", ParseUUIDPipe) id: string): Promise<void> {
    return this.productService.deleteProduct(id);
  }
}

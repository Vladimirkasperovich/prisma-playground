import { Body, Controller, Get, Post } from "@nestjs/common";
import { ProductService } from "./product.service.js";
import { Product } from "../generated/prisma/client.js";
import { CreateProductDto } from "./dto/create-product.dto.js";
import type { ProductWithCategory } from "./types/product-with-category.types.js";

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
}

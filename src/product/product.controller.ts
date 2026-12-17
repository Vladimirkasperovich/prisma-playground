import { Body, Controller, Post } from "@nestjs/common";
import { ProductService } from "./product.service.js";
import { Product } from "../generated/prisma/client.js";
import { CreateProductDto } from "./dto/create-product.dto.js";

@Controller("products")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async createProduct(@Body() body: CreateProductDto): Promise<Product> {
    return this.productService.createProduct(body);
  }
}

import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
} from "@nestjs/common";
import { OrderService } from "./order.service.js";
import { CreateOrderDto } from "./dto/create-order.dto.js";
import type { OrderPublic } from "./types/order-public.types.js";

@Controller("order")
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createOrder(@Body() body: CreateOrderDto): Promise<OrderPublic> {
    return this.orderService.createOrder(body);
  }

  @Get("customer/:customerId")
  @HttpCode(HttpStatus.OK)
  async getCustomerOrders(
    @Param("customerId", ParseUUIDPipe) customerId: string,
  ): Promise<OrderPublic[]> {
    return this.orderService.getCustomerOrders(customerId);
  }
}

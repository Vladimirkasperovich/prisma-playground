import { Module } from "@nestjs/common";
import { AddressService } from "./address.service.js";
import { AddressController } from "./address.controller.js";
import { PrismaModule } from "../prisma/prisma.module.js";

@Module({
  imports: [PrismaModule],
  controllers: [AddressController],
  providers: [AddressService],
})
export class AddressModule {}

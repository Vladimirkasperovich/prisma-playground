import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module.js";
import { UserModule } from "./user/user.module.js";
import { ProfileModule } from "./profile/profile.module.js";
import { ConfigModule } from "@nestjs/config";
import { CustomerModule } from './customer/customer.module.js';
import { AddressModule } from './address/address.module.js';
import { OrderModule } from './order/order.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, UserModule, ProfileModule, CustomerModule, AddressModule, OrderModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

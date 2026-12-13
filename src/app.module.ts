import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module.js";
import { UserModule } from "./user/user.module.js";
import { ProfileModule } from "./profile/profile.module.js";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, UserModule, ProfileModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

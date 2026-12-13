import { Module } from "@nestjs/common";
import { PrismaModule } from './prisma/prisma.module.js';
import { UserModule } from './user/user.module.js';
import { ProfileModule } from './profile/profile.module.js';

@Module({
  imports: [PrismaModule, UserModule, ProfileModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

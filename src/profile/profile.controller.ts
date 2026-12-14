import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { ProfileService } from "./profile.service.js";
import { CreateProfileDto } from "./dto/create-profile.dto.js";
import { Profile } from "../generated/prisma/client.js";
import { CreateProfileWithUserDto } from "./dto/create-profile-with-user.dto.js";

@Controller("profiles")
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post("create")
  @HttpCode(HttpStatus.CREATED)
  async createProfile(@Body() body: CreateProfileDto): Promise<Profile> {
    return this.profileService.createProfile(body);
  }

  @Post("create-with-user")
  @HttpCode(HttpStatus.CREATED)
  async createProfileWithUser(@Body() body: CreateProfileWithUserDto): Promise<Profile> {
    return this.profileService.createProfileWithUser(body);
  }
}

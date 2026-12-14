import { CreateProfileDto } from "./create-profile.dto.js";
import { IntersectionType, OmitType, PickType } from "@nestjs/mapped-types";
import { CreateUserDto } from "../../user/dto/create-user.dto.js";

export class CreateProfileWithUserDto extends IntersectionType(
  OmitType(CreateProfileDto, ["userId"] as const),
  PickType(CreateUserDto, ["email"] as const),
) {}

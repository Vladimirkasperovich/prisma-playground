import { IsEmail, IsObject, IsOptional, IsString, ValidateNested } from "class-validator";
import { Transform, Type } from "class-transformer";
import { OmitType } from "@nestjs/mapped-types";
import { CreateProfileDto } from "../../profile/dto/create-profile.dto.js";

export class CreateNestedProfileDto extends OmitType(CreateProfileDto, ["userId"] as const) {}

export class CreateUserDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim().toLowerCase() : value))
  @IsString({ message: "Email должен быть строкой" })
  @IsEmail({}, { message: "Некорректный формат email" })
  email: string;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => CreateNestedProfileDto)
  profile?: CreateNestedProfileDto | null;
}

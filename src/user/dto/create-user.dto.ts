import { IsEmail, IsString } from "class-validator";
import { Transform } from "class-transformer";
import { CreateProfileDto } from "../../profile/dto/create-profile.dto.js";

export class CreateUserDto extends CreateProfileDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim().toLowerCase() : value))
  @IsString({ message: "Email должен быть строкой" })
  @IsEmail({}, { message: "Некорректный формат email" })
  email: string;
}

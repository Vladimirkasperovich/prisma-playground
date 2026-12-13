import { Transform, Type } from "class-transformer";
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";

export class CreateProfileDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString({ message: "Имя должно быть строкой" })
  @IsNotEmpty({ message: "Имя обязательно для заполнения" })
  @MinLength(2, { message: "Имя должно содержать минимум 2 символа" })
  @MaxLength(50, { message: "Имя не должно превышать 50 символов" })
  name: string;

  @Type(() => Number)
  @IsInt({ message: "Возраст должен быть целым числом" })
  age: number;

  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsPhoneNumber(undefined, {
    message:
      "Некорректный номер телефона (используйте международный формат, например +375291234567)",
  })
  phone: string;

  @Transform(({ value }) => {
    if (typeof value !== "string") return value;
    const trimmed = value.trim();
    return trimmed === "" ? null : trimmed;
  })
  @IsOptional()
  @IsString({ message: "Описание должно быть строкой" })
  @MaxLength(500, { message: "Описание не должно превышать 500 символов" })
  description: string | null;

  @IsUUID("4", { message: "userId должен быть валидным UUID" })
  userId: string;
}

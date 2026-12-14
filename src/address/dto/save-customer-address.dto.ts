import { IsNotEmpty, IsString, IsUUID, MaxLength } from "class-validator";
import { Transform } from "class-transformer";

export class SaveCustomerAddressDto {
  @IsUUID("4", {
    message: "Некорректный идентификатор покупателя",
  })
  customerId: string;

  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString({ message: "Город должен быть строкой" })
  @IsNotEmpty({ message: "Укажите город" })
  @MaxLength(100, { message: "Название города не должно превышать 100 символов" })
  city: string;

  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString({ message: "Улица должна быть строкой" })
  @IsNotEmpty({ message: "Укажите улицу" })
  @MaxLength(150, { message: "Название улицы не должно превышать 150 символов" })
  street: string;

  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString({ message: "Номер дома должен быть строкой" })
  @IsNotEmpty({ message: "Укажите номер дома" })
  @MaxLength(20, { message: "Номер дома не должен превышать 20 символов" })
  house: string;
}

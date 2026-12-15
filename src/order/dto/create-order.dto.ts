import {
  IsString,
  IsNotEmpty,
  IsUUID,
  IsArray,
  ArrayNotEmpty,
  ArrayUnique,
  MaxLength,
} from "class-validator";
import { Transform } from "class-transformer";

export class CreateOrderDto {
  @IsUUID("4", {
    message: "Некорректный идентификатор покупателя",
  })
  customerId: string;

  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString({ message: "Номер заказа должен быть строкой" })
  @IsNotEmpty({ message: "Укажите номер заказа" })
  @MaxLength(50, { message: "Номер заказа не должен превышать 50 символов" })
  number: string;

  @IsArray({ message: "Товары должны быть переданы массивом" })
  @ArrayNotEmpty({ message: "Заказ должен содержать хотя бы один товар" })
  @ArrayUnique({ message: "Идентификаторы товаров не должны повторяться" })
  @IsUUID("4", {
    each: true,
    message: "Некорректный идентификатор товара",
  })
  productIds: string[];
}

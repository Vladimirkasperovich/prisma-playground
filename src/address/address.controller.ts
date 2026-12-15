import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { AddressService } from "./address.service.js";
import { Address } from "../generated/prisma/client.js";
import { SaveCustomerAddressDto } from "./dto/save-customer-address.dto.js";

@Controller("address")
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Post("save")
  @HttpCode(HttpStatus.OK)
  async saveCustomerAddress(@Body() body: SaveCustomerAddressDto): Promise<Address> {
    return this.addressService.saveCustomerAddress(body);
  }
}

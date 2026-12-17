export class CreateProductDto {
  title: string;
  description?: string;
  price: number;
  quantity?: number;
  sku: string;
  categoryId: string;
}

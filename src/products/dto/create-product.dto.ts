import { IsBoolean, IsInt, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsInt()
  @IsPositive()
  price: number;

  @IsBoolean()
  inStock: boolean;
}
